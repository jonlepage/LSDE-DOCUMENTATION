// lsde.ts — LA PORTE DES CAPTURES VERS LSDE : l'instance que l'atelier LSDE-Showcase garde vivante.
//
// Les captures ne lancent jamais LSDE elles-mêmes. `npm run serve -- --locale en-US` (dans
// ../LSDE-Showcase) le fait déjà dans un profil à part, sur ses propres ports, et sait le refermer
// sans abîmer le LSDE de la personne. On se branche dessus, on pilote, on mesure, on photographie.
//
// Le protocole de débogage, le pont MCP et les touches viennent de l'atelier : une seule façon de
// parler à LSDE dans les dépôts de Jonathan. Les cibles, elles, sont celles de `target.ts`, pour que
// ce qu'on clique et ce qu'on encadre se désignent de la même manière.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { attachToLsdeInstance, type LsdeInstance } from '../../LSDE-Showcase/src/launch/lsdeInstance.ts';
import { callMcpTool } from '../../LSDE-Showcase/src/launch/mcpBridgeClient.ts';
import { measure, type Target } from './target.ts';

/**
 * UNE TOUCHE COMME LA FRAPPE UN VRAI CLAVIER : `Control+a`, `F2`, `Shift+ArrowDown`. L'atelier
 * envoyait la chaîne entière comme nom de touche (`event.key === "Control+a"`), donc les raccourcis
 * de LSDE, qui lisent `event.key === "a"`, ne partaient pas ; et il ne connaît pas F2.
 */
const MODIFIER_BITS: Record<string, number> = { Alt: 1, Control: 2, Meta: 4, Shift: 8 };
const SPECIAL_KEYS: Record<string, { code: string; keyCode: number }> = {
  Enter: { code: 'Enter', keyCode: 13 }, Escape: { code: 'Escape', keyCode: 27 }, Backspace: { code: 'Backspace', keyCode: 8 },
  Delete: { code: 'Delete', keyCode: 46 }, Tab: { code: 'Tab', keyCode: 9 }, Space: { code: 'Space', keyCode: 32 },
  ArrowUp: { code: 'ArrowUp', keyCode: 38 }, ArrowDown: { code: 'ArrowDown', keyCode: 40 },
  ArrowLeft: { code: 'ArrowLeft', keyCode: 37 }, ArrowRight: { code: 'ArrowRight', keyCode: 39 },
  Home: { code: 'Home', keyCode: 36 }, End: { code: 'End', keyCode: 35 }, PageUp: { code: 'PageUp', keyCode: 33 }, PageDown: { code: 'PageDown', keyCode: 34 },
  ...Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`F${i + 1}`, { code: `F${i + 1}`, keyCode: 112 + i }])),
};

const PUNCTUATION_KEYS: Record<string, { code: string; keyCode: number }> = {
  '!': { code: 'Digit1', keyCode: 49 }, '@': { code: 'Digit2', keyCode: 50 }, '#': { code: 'Digit3', keyCode: 51 },
  '$': { code: 'Digit4', keyCode: 52 }, '%': { code: 'Digit5', keyCode: 53 }, '&': { code: 'Digit7', keyCode: 55 },
  '*': { code: 'Digit8', keyCode: 56 }, '(': { code: 'Digit9', keyCode: 57 }, ')': { code: 'Digit0', keyCode: 48 },
  ' ': { code: 'Space', keyCode: 32 }, '-': { code: 'Minus', keyCode: 189 }, '_': { code: 'Minus', keyCode: 189 },
  '=': { code: 'Equal', keyCode: 187 }, '+': { code: 'Equal', keyCode: 187 }, '[': { code: 'BracketLeft', keyCode: 219 },
  '{': { code: 'BracketLeft', keyCode: 219 }, ']': { code: 'BracketRight', keyCode: 221 }, '}': { code: 'BracketRight', keyCode: 221 },
  '\\': { code: 'Backslash', keyCode: 220 }, '|': { code: 'Backslash', keyCode: 220 }, ';': { code: 'Semicolon', keyCode: 186 },
  ':': { code: 'Semicolon', keyCode: 186 }, "'": { code: 'Quote', keyCode: 222 }, '"': { code: 'Quote', keyCode: 222 },
  ',': { code: 'Comma', keyCode: 188 }, '<': { code: 'Comma', keyCode: 188 }, '.': { code: 'Period', keyCode: 190 },
  '>': { code: 'Period', keyCode: 190 }, '/': { code: 'Slash', keyCode: 191 }, '?': { code: 'Slash', keyCode: 191 },
};

function keyEvent(combo: string): { key: string; code: string; windowsVirtualKeyCode: number; modifiers: number; text?: string } {
  const parts = combo.split('+');
  const name = parts.pop()!;
  const modifiers = parts.reduce((bits, part) => bits | (MODIFIER_BITS[part] ?? 0), 0);
  const special = SPECIAL_KEYS[name];
  if (special) return { key: name === 'Space' ? ' ' : name, code: special.code, windowsVirtualKeyCode: special.keyCode, modifiers };
  if (name.length !== 1) throw new Error(`Touche inconnue : ${combo}`);
  const upper = name.toUpperCase();
  const isLetter = /[A-Z]/.test(upper);
  const key = modifiers & MODIFIER_BITS.Shift! ? upper : name;
  // UNE PONCTUATION N'A PAS SON CODE ASCII POUR CODE DE TOUCHE : `$` vaut 36, qui est « Origine »
  // sous Windows — le caret partait en début de ligne au lieu d'écrire `$`. Les touches physiques
  // d'un clavier US, et 0 pour le reste.
  const punctuation = PUNCTUATION_KEYS[name];
  const code = isLetter ? `Key${upper}` : /\d/.test(name) ? `Digit${name}` : punctuation?.code ?? '';
  const keyCode = isLetter || /\d/.test(name) ? upper.charCodeAt(0) : punctuation?.keyCode ?? 0;
  // Une lettre tapée sans Ctrl/Alt/Meta produit du texte ; un raccourci, non.
  const producesText = (modifiers & ~MODIFIER_BITS.Shift!) === 0;
  return { key, code, windowsVirtualKeyCode: keyCode, modifiers, ...(producesText ? { text: key } : {}) };
}

/** Ce qu'un scénario de capture a le droit de faire à LSDE. */
export interface Lsde {
  readonly instance: LsdeInstance;
  /** Appelle un outil du pont MCP ; une réponse d'erreur de LSDE lève avec son message. */
  mcp<Result = unknown>(tool: string, params?: object): Promise<Result>;
  click(target: Target, clickCount?: number): Promise<void>;
  rightClick(target: Target): Promise<void>;
  /** Pose la souris sur la cible : un survol, une infobulle, une barre d'outils qui n'apparaît qu'au survol. */
  hover(target: Target, offset?: { x?: number; y?: number }): Promise<void>;
  /** Saisit la cible et la tire de (dx, dy) pixels : un séparateur, une ligne de l'arbre. */
  drag(target: Target, dx: number, dy: number): Promise<void>;
  /** Saisit le point (x, y) de la page et le tire de (dx, dy) : quand le centre de la cible est recouvert. */
  dragPoint(x: number, y: number, dx: number, dy: number): Promise<void>;
  press(key: string): Promise<void>;
  type(text: string): Promise<void>;
  waitFor(target: Target): Promise<void>;
  evaluate<Result>(expression: string): Promise<Result>;
  /** Laisse l'interface finir de se dessiner. */
  settle(milliseconds?: number): Promise<void>;
}

export const sleep = (milliseconds: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

const BRIDGE_HANDSHAKE = path.join(homedir(), '.lsde', 'mcp-bridge.json');
const BRIDGE_WAIT_MS = 30_000;

/**
 * LE PONT MCP S'OUVRE QUELQUES SECONDES APRÈS LA PAGE (mesuré : 4 s). Un appel qui part avant échoue,
 * et la démo restait à moitié construite. On attend donc son fichier de connexion avant le premier appel.
 */
async function waitForBridge(): Promise<void> {
  const deadline = Date.now() + BRIDGE_WAIT_MS;
  while (!fs.existsSync(BRIDGE_HANDSHAKE)) {
    if (Date.now() > deadline) throw new Error(`Le pont MCP de l'instance ne s'est pas ouvert en ${BRIDGE_WAIT_MS / 1000} s (${BRIDGE_HANDSHAKE} absent).`);
    await sleep(500);
  }
}

/** Le port de débogage de l'instance de l'atelier : c'est lui qui désigne NOTRE LSDE. */
const ISOLATED_DEBUG_PORT = 9444;

/** Le processus qui écoute sur ce port de la boucle locale, d'après `netstat` ; `null` si personne. */
function listeningProcessOf(port: number): string | null {
  const table = execFileSync('netstat', ['-ano', '-p', 'tcp'], { encoding: 'utf8' });
  for (const line of table.split(String.fromCharCode(10))) {
    const columns = line.trim().split(/\s+/);
    if (columns[0] === 'TCP' && columns[1] === `127.0.0.1:${String(port)}` && columns[3] === 'LISTENING') return columns[4] ?? null;
  }
  return null;
}

/**
 * LE FICHIER DU PONT EST PARTAGÉ PAR TOUS LES LSDE DU POSTE (`~/.lsde/mcp-bridge.json`). Si le LSDE
 * installé de Jonathan l'a écrit en dernier, un appel MCP piloterait SON projet : la démo fermerait
 * son travail. Le port du pont doit donc appartenir au même processus que l'instance de l'atelier.
 */
function assertBridgeIsTheIsolatedInstance(): void {
  const { port } = JSON.parse(fs.readFileSync(BRIDGE_HANDSHAKE, 'utf8')) as { port: number };
  const bridgeOwner = listeningProcessOf(port);
  const isolatedOwner = listeningProcessOf(ISOLATED_DEBUG_PORT);
  if (bridgeOwner === null || bridgeOwner !== isolatedOwner) {
    throw new Error(`Le pont MCP (port ${String(port)}, processus ${bridgeOwner ?? 'aucun'}) n'est pas celui de l'instance isolée (processus ${isolatedOwner ?? 'aucun'}) : aucun appel.`);
  }
}

export async function connectToLsde(): Promise<Lsde> {
  const instance = await attachToLsdeInstance();
  const { session } = instance;

  const center = async (target: Target): Promise<{ x: number; y: number }> => {
    const rect = await measure(instance, target);
    return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
  };
  const mouse = (type: string, x: number, y: number, extra: object = {}): Promise<unknown> =>
    session.send('Input.dispatchMouseEvent', { type, x, y, ...extra });
  const press = async (x: number, y: number, button: 'left' | 'right', clickCount: number): Promise<void> => {
    await mouse('mouseMoved', x, y);
    for (let count = 1; count <= clickCount; count++) {
      await mouse('mousePressed', x, y, { button, clickCount: count });
      await mouse('mouseReleased', x, y, { button, clickCount: count });
    }
  };

  const dragFrom = async (x: number, y: number, dx: number, dy: number): Promise<void> => {
    await mouse('mouseMoved', x, y);
    await mouse('mousePressed', x, y, { button: 'left', clickCount: 1 });
    const steps = 12;
    for (let step = 1; step <= steps; step++) {
      await mouse('mouseMoved', x + (dx * step) / steps, y + (dy * step) / steps, { button: 'left', buttons: 1 });
      await sleep(16);
    }
    await mouse('mouseReleased', x + dx, y + dy, { button: 'left', clickCount: 1 });
  };

  return {
    instance,
    async mcp<Result>(tool: string, params: object = {}): Promise<Result> {
      await waitForBridge();
      assertBridgeIsTheIsolatedInstance();
      const outcome = await callMcpTool(tool, params);
      // Deux façons de refuser : une panne du pont (`succeeded` faux) et un refus de l'outil lui-même,
      // qui arrive en réponse normale marquée `isError`. Les deux arrêtent la séance.
      const answer = outcome.result as { isError?: boolean; content?: unknown } | undefined;
      if (!outcome.succeeded || answer?.isError === true) {
        throw new Error(`${tool} refusé par LSDE : ${JSON.stringify(answer?.content ?? outcome.result).slice(0, 600)}`);
      }
      return (answer?.content ?? answer) as Result;
    },
    async click(target, clickCount = 1) {
      const { x, y } = await center(target);
      await press(x, y, 'left', clickCount);
    },
    async rightClick(target) {
      const { x, y } = await center(target);
      await press(x, y, 'right', 1);
    },
    async hover(target, offset = {}) {
      const { x, y } = await center(target);
      await mouse('mouseMoved', x + (offset.x ?? 0), y + (offset.y ?? 0));
    },
    async drag(target, dx, dy) {
      const { x, y } = await center(target);
      await dragFrom(x, y, dx, dy);
    },
    dragPoint: (x, y, dx, dy) => dragFrom(x, y, dx, dy),
    async press(combo) {
      const event = keyEvent(combo);
      await session.send('Input.dispatchKeyEvent', { type: event.text === undefined ? 'rawKeyDown' : 'keyDown', ...event });
      await session.send('Input.dispatchKeyEvent', { type: 'keyUp', ...event, text: undefined });
      await sleep(200);
    },
    async type(text) {
      await session.send('Input.insertText', { text });
    },
    async waitFor(target) {
      await measure(instance, target);
    },
    evaluate: (expression) => session.evaluate(expression),
    settle: (milliseconds = 350) => sleep(milliseconds),
  };
}
