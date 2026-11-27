// blueprint-reader.ts — les captures de la page « Rejouer une scène » (docs-v2/fr/scenes/blueprint-reader.md).
//
// LE LECTEUR S'OUVRE DANS SA PROPRE FENÊTRE (« Blueprint Reader ») : on le pilote par la session de
// cette fenêtre, et la capture la photographie (option `window`).

import { CdpSession, listTargets } from '../../../LSDE-Showcase/src/cdp/cdpSession.ts';
import { PORTS } from '../../../LSDE-Showcase/src/config.ts';
import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout } from '../stage.ts';

const READER = 'Blueprint Reader';
const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

async function readerWindow(): Promise<CdpSession> {
  for (let i = 0; i < 50; i++) {
    const page = (await listTargets(PORTS.remoteDebugging)).find((target) => target.title === READER);
    if (page !== undefined) return CdpSession.connect(page.webSocketDebuggerUrl);
    await sleep(200);
  }
  throw new Error('La fenêtre du lecteur ne s’est pas ouverte.');
}

async function clickIn(session: CdpSession, point: { x: number; y: number }): Promise<void> {
  await session.send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point });
  await session.send('Input.dispatchMouseEvent', { type: 'mousePressed', ...point, button: 'left', clickCount: 1 });
  await session.send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...point, button: 'left', clickCount: 1 });
}

async function centerOf(session: CdpSession, expression: string): Promise<{ x: number; y: number }> {
  const point = await session.evaluate<{ x: number; y: number } | null>(`(() => { const e = ${expression}; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
  if (point === null) throw new Error(`Élément introuvable dans le lecteur : ${expression}`);
  return point;
}

/** Ouvre le lecteur sur la scène de la démo et lance la lecture depuis le début. */
async function playFromStart(lsde: Lsde): Promise<CdpSession> {
  await loadLayout(lsde, 'BLUEPRINT');
  await lsde.settle(500);
  await lsde.click({ selector: '.bpActions [title="Open the reader"]' });
  const reader = await readerWindow();
  await sleep(600);
  const stop = await reader.evaluate<boolean>("!![...document.querySelectorAll('button[title]')].find((b) => b.getAttribute('title') === 'Stop')");
  if (stop) await clickIn(reader, await centerOf(reader, "[...document.querySelectorAll('button[title]')].find((b) => b.getAttribute('title') === 'Stop')"));
  await sleep(400);
  // Le bouton lire est le premier de la barre : même place que l'arrêt, qui le remplace pendant la lecture.
  await clickIn(reader, await centerOf(reader, "document.querySelector('.uiButtonCompact.uiButtonBare')"));
  await sleep(2200);
  return reader;
}

export const BLUEPRINT_READER_SHOTS: readonly Shot[] = [
  {
    id: 'line',
    window: READER,
    region: 'window',
    scale: 1,
    prepare: async (lsde) => { (await playFromStart(lsde)).close(); },
    zones: [
      { target: { selector: '.uiButtonCompact.uiButtonBare', nth: 0 }, label: '1' },
      { target: { selector: '[title="Back to the previous line"]' }, label: '2' },
      { target: { selector: '.bpReaderMusicPick' }, label: '3' },
      { target: { text: 'Auto-advance', closest: 'label' }, label: '4' },
      { target: { text: 'Native props', closest: 'label' }, label: '5' },
      { target: { selector: '.bpReaderSpeed' }, label: '6' },
      { target: { selector: '.bpReaderLocale' }, label: '7' },
      { target: { selector: '.bpReaderVarsButton' }, label: '8' },
      { target: { text: 'Back again? Need something sharpened?', nth: 0 }, label: '9' },
      { target: { text: 'DIALOG-001', closest: 'div' }, label: '10' },
    ],
  },
  {
    id: 'choice',
    window: READER,
    region: 'window',
    scale: 1,
    prepare: async (lsde) => {
      const reader = await playFromStart(lsde);
      for (let i = 0; i < 2; i++) {
        await clickIn(reader, { x: 550, y: 300 });
        await sleep(900);
      }
      reader.close();
    },
    cleanup: async () => {
      const reader = await readerWindow();
      await clickIn(reader, await centerOf(reader, "[...document.querySelectorAll('button[title]')].find((b) => b.getAttribute('title') === 'Stop')"));
      await sleep(300);
      await clickIn(reader, await centerOf(reader, "document.querySelector('.detachedViewButtonClose')"));
      reader.close();
    },
    zones: [
      { target: { text: 'Show me your blades.', nth: 0 }, label: '1' },
      { target: { text: 'Just passing by.', nth: 0 }, label: '2' },
      { target: { text: 'CHOICE-001', closest: 'div' }, label: '3' },
    ],
  },
];
