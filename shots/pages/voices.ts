// voices.ts — les captures de la page « Les voix et le doublage ».
//
// Une prise demande un fournisseur de voix. Le faux serveur local (fakeProvider.ts) tient le rôle
// d'un serveur compatible OpenAI : il publie trois voix et rend un son synthétique, sans qu'aucune
// requête sorte de la machine. La démo reçoit une voix pour un personnage, une réplique assignée et
// une prise ; tout est défait à la fin (fournisseur d'usine, démo reconstruite). La page de la
// synchronisation labiale reprend les mêmes étapes pour avoir une prise à analyser.

import { ensureDemo, ensureNoProject } from '../demo.ts';
import type { Shot } from '../capture.ts';
import { restoreSpeechProvider, routeSpeechToFakeProvider, startFakeProvider, type FakeProvider } from '../fakeProvider.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCellFromLeft } from '../stage.ts';

const KEY = 'dialogue.village.blacksmith.greeting';
const ACTOR = 'Orla';
const VOICE = 'Forge — deep';
const ORLA_ROW = `[...document.querySelectorAll('.avdActor')].find((row) => row.querySelector('.avdName')?.textContent.trim() === '${ACTOR}')`;

let provider: FakeProvider | null = null;

async function openCharacterVoices(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: 'Project settings' });
  await lsde.click({ selector: '.settingsNavItem', text: 'Voices' });
  await narrowCellFromLeft(lsde, '.projectSettings', 1100);
  await lsde.settle(500);
  const open = await lsde.evaluate<boolean>(`${ORLA_ROW}.classList.contains('isOpen')`);
  if (!open) await lsde.click({ selector: '.avdActor .avdName', text: ACTOR, closest: '.collapsibleHeader' });
  await lsde.settle(400);
}

/** Le fournisseur de voix devient le faux serveur, et le personnage reçoit une de ses voix. */
export async function giveCharacterAVoice(lsde: Lsde): Promise<void> {
  provider = await startFakeProvider({ translations: {} });
  await routeSpeechToFakeProvider(lsde);
  await openCharacterVoices(lsde);
  await lsde.evaluate(`${ORLA_ROW}.querySelector('button.uiCombo').click()`);
  await lsde.click({ selector: '.uiComboRowName', text: VOICE, closest: '.uiComboRow' });
  await lsde.settle(600);
}

export async function recordATake(lsde: Lsde): Promise<void> {
  const cards = await lsde.mcp<{ cards: { id: string; label: string }[] }>('lsde_list_variable_cards', {});
  const orla = cards.cards.find((card) => card.label === ACTOR);
  if (orla === undefined) throw new Error(`Fiche ${ACTOR} introuvable dans la démo`);
  await lsde.mcp('lsde_update_key_cast', { changes: [{ paths: [KEY], add: [orla.id] }] });
  await loadLayout(lsde, 'VOICE');
  await narrowCellFromLeft(lsde, '.voices', 900);
  await lsde.mcp('lsde_select_key', { path: KEY });
  await lsde.settle(800);
  const open = await lsde.evaluate<boolean>("document.querySelector('.voiceSpeaker')?.classList.contains('isOpen') ?? false");
  if (!open) await lsde.click({ selector: '.voiceSpeaker .voicePreview' });
  await lsde.settle(400);
  if (await lsde.evaluate<boolean>("document.querySelector('.voiceTake') !== null")) throw new Error('La réplique a déjà une prise : la démo devait repartir propre.');
  await lsde.click({ selector: '.voiceGenerate' });
  await lsde.waitFor({ selector: '.voiceTake.isAccepted' });
  await lsde.settle(800);
  if (provider?.speeches() !== 1) throw new Error(`Le faux serveur a synthétisé ${String(provider?.speeches() ?? 0)} voix, une seule était attendue.`);
}

export async function unplugAndRebuild(lsde: Lsde): Promise<void> {
  await restoreSpeechProvider(lsde);
  await provider?.close();
  provider = null;
  await ensureNoProject(lsde);
  await ensureDemo(lsde);
}

export const VOICES_SHOTS: readonly Shot[] = [
  {
    id: 'character-voice',
    region: { selector: '.avdGroup' },
    margin: 4,
    prepare: giveCharacterAVoice,
    zones: [
      { target: { selector: '.avdActor.isOpen .collapsibleHeader .uiBadge' }, label: '1' },
      { target: { selector: '.avdActor.isOpen .voiceFieldLabel', text: 'Voices' }, label: '2' },
      { target: { selector: '.avdActor.isOpen .voiceFieldLabel', text: 'Speed' }, label: '3' },
      { target: { selector: '.avdActor.isOpen *', text: 'Instructions' }, label: '4' },
    ],
  },
  {
    id: 'panel',
    region: [{ selector: '.voicesHeader' }, { selector: '.voicesLocaleSection.isOpen' }],
    margin: 4,
    prepare: recordATake,
    zones: [
      { target: { selector: '.voicesCast' }, label: '1' },
      { target: { selector: '.voicesLocaleSection.isOpen > .collapsibleHeader' }, label: '2' },
      { target: { selector: '.voiceSpeaker > .collapsibleHeader' }, label: '3' },
      { target: { selector: '.voiceSection > .collapsibleHeader', nth: 0 }, label: '4' },
      { target: { selector: '.voiceSection > .collapsibleHeader', nth: 1 }, label: '5' },
    ],
  },
  {
    id: 'take',
    region: [{ selector: '.voiceParts' }, { selector: '.voiceTakes' }],
    margin: 4,
    prepare: async (lsde) => {
      await lsde.hover({ selector: '.voiceTake.isAccepted' });
      await lsde.settle(300);
    },
    keepPointer: true,
    cleanup: unplugAndRebuild,
    zones: [
      { target: { selector: '.voiceGenerate' }, label: '1' },
      { target: { selector: '.voiceImprove' }, label: '2' },
      { target: { selector: '.voiceImport' }, label: '3' },
      { target: { selector: '.voiceTake.isAccepted .voiceTakeHead' }, label: '4' },
      { target: { selector: '.voiceTake.isAccepted .voiceTakePlay' }, label: '5' },
    ],
  },
];
