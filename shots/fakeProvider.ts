// fakeProvider.ts — un faux fournisseur de LLM, sur la machine, pour photographier une vraie réponse.
//
// Les tâches de LLM ne se montrent qu'avec une réponse : la comparaison, les pastilles, « Relancer ».
// Aucune requête ne doit pour autant sortir de la machine ni coûter quoi que ce soit. Le faux serveur
// parle le format d'OpenAI (celui qu'Ollama publie), répond par une table de traductions écrite ici,
// et LSDE le joint par l'adresse réglable de la carte Ollama, dans le profil de tournage seulement.
//
// La garde `assertFakeProviderAnswers` passe avant chaque lancement : si LSDE confiait la tâche au
// LLM par défaut (la fenêtre web d'un service de chat), le texte sortirait de la machine.

import http from 'node:http';
import type { Lsde } from './lsde.ts';
import { loadLayout } from './stage.ts';

const PORT = 5391;
const ENDPOINT = `http://127.0.0.1:${PORT}/v1`;
const MODEL = 'local-translator';
const SPEECH_MODEL = 'local-voice';
const TEXT_PROVIDER_SELECT = `[...document.querySelectorAll('select')].find((s) => [...s.options].some((o) => o.value === 'ollama') && [...s.options].some((o) => o.value === 'openai'))`;

/** Une réponse par couple « langue d'arrivée | texte source » ; une relance qui demande plus court lit `shorter`. */
export interface FakeReplies {
  readonly translations: Readonly<Record<string, string>>;
  readonly shorter?: Readonly<Record<string, string>>;
  /** L'attente avant chaque réponse : de quoi photographier une tâche « en cours ». */
  readonly delayMs?: number;
  /** La réponse à une conversation (l'Assistance), quand la demande n'est pas une directive de tâche. */
  readonly chat?: string;
}

export interface FakeProvider {
  /** Le nombre de demandes de texte reçues. */
  readonly completions: () => number;
  /** Le nombre de voix synthétisées. */
  readonly speeches: () => number;
  close(): Promise<void>;
}

function replyTo(body: string, replies: FakeReplies): string {
  const parsed = JSON.parse(body || '{}') as { messages?: { role: string; content: string }[] };
  const user = (parsed.messages ?? []).filter((message) => message.role === 'user').map((message) => message.content).join(' ');
  let directive: { outputLocale?: string; text?: string } = {};
  try {
    directive = JSON.parse(user.slice(user.indexOf('{'), user.lastIndexOf('}') + 1)) as typeof directive;
  } catch {
    // une conversation, pas une directive de tâche
  }
  if (directive.text === undefined && replies.chat !== undefined) return replies.chat;
  const key = `${String(directive.outputLocale ?? '').split('-')[0]}|${String(directive.text ?? '')}`;
  const wantsShorter = /shorter|plus court/i.test(user);
  return (wantsShorter ? replies.shorter?.[key] : undefined) ?? replies.translations[key] ?? String(directive.text ?? '');
}

/** Les voix que le faux serveur publie, à la façon de Kokoro-FastAPI (`/audio/voices`). */
export const FAKE_VOICES = [
  { voice_id: 'forge', name: 'Forge — deep' },
  { voice_id: 'hearth', name: 'Hearth — warm' },
  { voice_id: 'reed', name: 'Reed — light' },
] as const;

/** Un générateur pseudo-aléatoire reproductible : la même réplique donne la même onde. */
function seededRandom(seed: string): () => number {
  let state = 2166136261;
  for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619) >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/**
 * Un WAV qui ressemble à une voix sur une onde : des syllabes (des bouffées d'harmoniques autour de
 * 140 Hz) et des silences entre les mots. Il ne dit rien ; il sert à montrer une prise et son onde.
 */
function speechLikeWav(text: string, voice: string): Buffer {
  const sampleRate = 22050;
  const seconds = Math.min(8, Math.max(1.2, text.length * 0.06));
  const count = Math.floor(sampleRate * seconds);
  const random = seededRandom(`${voice}|${text}`);
  const pitch = voice === 'forge' ? 105 : voice === 'reed' ? 210 : 150;
  const samples = new Int16Array(count);
  let syllableStart = 0;
  let syllableLength = 0;
  let syllableGain = 0;
  for (let index = 0; index < count; index += 1) {
    if (index >= syllableStart + syllableLength) {
      syllableStart = index + (random() < 0.22 ? Math.floor(sampleRate * (0.12 + random() * 0.18)) : Math.floor(sampleRate * 0.02));
      syllableLength = Math.floor(sampleRate * (0.12 + random() * 0.16));
      syllableGain = 0.35 + random() * 0.6;
    }
    const time = index / sampleRate;
    const inSyllable = index >= syllableStart && index < syllableStart + syllableLength;
    const phase = inSyllable ? (index - syllableStart) / syllableLength : 0;
    const envelope = inSyllable ? Math.sin(Math.PI * phase) ** 1.4 * syllableGain : 0;
    const f0 = pitch * (1 + 0.04 * Math.sin(2 * Math.PI * 5 * time));
    let value = 0;
    for (let harmonic = 1; harmonic <= 6; harmonic += 1) value += Math.sin(2 * Math.PI * f0 * harmonic * time) / harmonic;
    value = value * envelope * 0.45 + (random() - 0.5) * 0.02;
    samples[index] = Math.max(-32767, Math.min(32767, Math.round(value * 32767)));
  }
  const data = Buffer.from(samples.buffer);
  const header = Buffer.alloc(44);
  header.write('RIFF', 0, 'ascii');
  header.writeUInt32LE(36 + data.length, 4);
  header.write('WAVE', 8, 'ascii');
  header.write('fmt ', 12, 'ascii');
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36, 'ascii');
  header.writeUInt32LE(data.length, 40);
  return Buffer.concat([header, data]);
}

export async function startFakeProvider(replies: FakeReplies): Promise<FakeProvider> {
  let completions = 0;
  let speeches = 0;
  const server = http.createServer((request, response) => {
    let body = '';
    request.on('data', (chunk: Buffer) => { body += chunk.toString('utf8'); });
    request.on('end', () => {
      response.setHeader('Content-Type', 'application/json');
      const url = request.url ?? '';
      if (url.endsWith('/audio/voices')) {
        response.end(JSON.stringify({ voices: FAKE_VOICES }));
        return;
      }
      if (url.endsWith('/audio/speech')) {
        speeches += 1;
        const speech = JSON.parse(body || '{}') as { input?: string; voice?: string | { id?: string } };
        const voice = typeof speech.voice === 'string' ? speech.voice : String(speech.voice?.id ?? '');
        const audio = speechLikeWav(String(speech.input ?? ''), voice);
        setTimeout(() => {
          response.setHeader('Content-Type', 'audio/wav');
          response.end(audio);
        }, 600);
        return;
      }
      if (url.endsWith('/models')) {
        response.end(JSON.stringify({ object: 'list', data: [{ id: MODEL, object: 'model' }, { id: SPEECH_MODEL, object: 'model' }] }));
        return;
      }
      if (url.endsWith('/chat/completions')) {
        completions += 1;
        const content = replyTo(body, replies);
        setTimeout(() => response.end(JSON.stringify({
          object: 'chat.completion',
          choices: [{ index: 0, message: { role: 'assistant', content }, finish_reason: 'stop' }],
          usage: { prompt_tokens: 412, completion_tokens: 24, total_tokens: 436 },
        })), replies.delayMs ?? 1200);
        return;
      }
      response.statusCode = 404;
      response.end('{}');
    });
  });
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(PORT, '127.0.0.1', () => resolve());
  });
  return {
    completions: () => completions,
    speeches: () => speeches,
    close: () => new Promise<void>((resolve) => server.close(() => resolve())),
  };
}

const cardOf = (title: string): string =>
  `[...document.querySelectorAll('.collapsible')].find((card) => card.querySelector('.collapsibleHeader')?.textContent.trim().startsWith('${title}'))`;
const OLLAMA = cardOf('Ollama');
const COMPATIBLE_SPEECH = cardOf('OpenAI-compatible');

async function openProviderCard(lsde: Lsde, card: string): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: 'App settings' });
  await lsde.click({ selector: '.settingsNavItem', text: 'AI providers' });
  await lsde.settle(400);
  const open = await lsde.evaluate<boolean>(`${card}.classList.contains('isOpen')`);
  if (!open) await lsde.evaluate(`${card}.querySelector('.collapsibleHeader').click()`);
  await lsde.settle(300);
}

async function setEndpoint(lsde: Lsde, card: string, address: string): Promise<void> {
  await lsde.evaluate(`${card}.querySelector('input.uiInput').focus()`);
  await lsde.press('Control+A');
  if (address === '') await lsde.press('Backspace');
  else await lsde.type(address);
  await lsde.press('Enter');
  await lsde.evaluate(`${card}.querySelector('input.uiInput').blur()`);
  await lsde.settle(1500);
}

async function pickModel(lsde: Lsde, card: string, model: string): Promise<void> {
  await lsde.evaluate(`${card}.querySelector('button.uiCombo').click()`);
  await lsde.click({ selector: '.uiComboRowName', text: model, closest: '.uiComboRow' });
  await lsde.settle(500);
}

/** Pose la valeur d'une liste native et prévient l'écran, comme un choix à la souris. */
async function chooseIn(lsde: Lsde, select: string, value: string): Promise<void> {
  await lsde.evaluate(`(() => { const node = ${select}; node.value = '${value}'; node.dispatchEvent(new Event('change', { bubbles: true })); })()`);
  await lsde.settle(500);
}

const SPEECH_PROVIDER_SELECT = `[...document.querySelectorAll('select')].find((s) => [...s.options].some((o) => o.value === 'openaiCompatibleSpeech') && [...s.options].some((o) => o.value === 'elevenlabs'))`;

/** Les tâches de texte partent vers le faux serveur : carte Ollama à son adresse, et Ollama retenu. */
export async function routeTasksToFakeProvider(lsde: Lsde): Promise<void> {
  await openProviderCard(lsde, OLLAMA);
  await setEndpoint(lsde, OLLAMA, ENDPOINT);
  await pickModel(lsde, OLLAMA, MODEL);
  await chooseIn(lsde, TEXT_PROVIDER_SELECT, 'ollama');
  await assertFakeProviderAnswers(lsde);
}

/** Le profil de tournage revient à son état livré : OpenAI retenu, Ollama sans adresse ni modèle. */
export async function restoreTaskProvider(lsde: Lsde): Promise<void> {
  await openProviderCard(lsde, OLLAMA);
  await chooseIn(lsde, TEXT_PROVIDER_SELECT, 'openai');
  await pickModel(lsde, OLLAMA, 'None');
  await setEndpoint(lsde, OLLAMA, '');
}

/** Les voix partent vers le faux serveur : carte « OpenAI-compatible » à son adresse, en WAV, et retenue. */
export async function routeSpeechToFakeProvider(lsde: Lsde): Promise<void> {
  await openProviderCard(lsde, COMPATIBLE_SPEECH);
  await setEndpoint(lsde, COMPATIBLE_SPEECH, ENDPOINT);
  await pickModel(lsde, COMPATIBLE_SPEECH, SPEECH_MODEL);
  await chooseIn(lsde, `${COMPATIBLE_SPEECH}.querySelector('select')`, 'wav');
  await chooseIn(lsde, SPEECH_PROVIDER_SELECT, 'openaiCompatibleSpeech');
}

/** Le profil de tournage revient à son état livré : ElevenLabs retenu, le serveur compatible vide. */
export async function restoreSpeechProvider(lsde: Lsde): Promise<void> {
  await openProviderCard(lsde, COMPATIBLE_SPEECH);
  await chooseIn(lsde, SPEECH_PROVIDER_SELECT, 'elevenlabs');
  await chooseIn(lsde, `${COMPATIBLE_SPEECH}.querySelector('select')`, 'mp3');
  await pickModel(lsde, COMPATIBLE_SPEECH, 'None');
  await setEndpoint(lsde, COMPATIBLE_SPEECH, '');
}

/** Refuse de continuer si une tâche lancée maintenant partait ailleurs que vers le faux serveur. */
export async function assertFakeProviderAnswers(lsde: Lsde): Promise<void> {
  const active = await lsde.evaluate<boolean>(`[...document.querySelectorAll('[title]')].some((node) => node.getAttribute('title').startsWith('Ollama — active for tasks'))`);
  if (!active) throw new Error('Le faux fournisseur ne répond pas aux tâches : aucun lancement, rien ne doit sortir de la machine.');
}
