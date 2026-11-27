// blueprints.ts — les captures de la page « Le canevas des scènes » (docs-v2/fr/scenes/blueprints.md).
//
// Le canevas est dessiné en WebGL : ses cartes ne sont pas des éléments de la page, donc aucune zone ne
// peut les viser. Les zones désignent ce qui est posé PAR-DESSUS (outils, compteurs, menus) ; les
// cartes se décrivent dans le texte.

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCell } from '../stage.ts';

/** Un point du vide du canevas, en bas au centre : aucune carte de la démo n'y est posée. */
async function emptyCanvasPoint(lsde: Lsde): Promise<{ x: number; y: number }> {
  return lsde.evaluate<{ x: number; y: number }>("(() => { const r = document.querySelector('.blueprints canvas').getBoundingClientRect(); return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.85 }; })()");
}

async function mouse(lsde: Lsde, button: 'left' | 'right', point: { x: number; y: number }): Promise<void> {
  await lsde.instance.session.send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point });
  await lsde.instance.session.send('Input.dispatchMouseEvent', { type: 'mousePressed', ...point, button, clickCount: 1 });
  await lsde.instance.session.send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...point, button, clickCount: 1 });
  await lsde.settle(300);
}

async function showScene(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'BLUEPRINT');
  await lsde.settle(600);
  await lsde.click({ selector: '.scenesTree', text: 'DIALOG-001' });
  await lsde.settle(500);
}

export const BLUEPRINTS_SHOTS: readonly Shot[] = [
  {
    id: 'window',
    region: 'window',
    scale: 1,
    prepare: showScene,
    zones: [
      { target: { selector: '.scenesTree', closest: '.dockCell' }, label: '1' },
      { target: { selector: '.bpActions' }, label: '2' },
      { target: { selector: '.bpTally' }, label: '3' },
      { target: { selector: '.bpHints' }, label: '4' },
      { target: { selector: '.bpSettingsToggle' }, label: '5' },
      { target: { selector: '.bpToolsToggle' }, label: '6' },
      { target: { selector: '.properties', closest: '.dockCell' }, label: '7' },
    ],
  },
  {
    id: 'menu',
    region: { selector: '.contextMenu', all: true },
    margin: 6,
    keepPointer: true,
    prepare: async (lsde) => {
      await showScene(lsde);
      await mouse(lsde, 'right', await emptyCanvasPoint(lsde));
      await lsde.hover({ selector: '.contextMenuItem', text: 'New' });
      await lsde.settle(400);
    },
    cleanup: async (lsde) => {
      await lsde.press('Escape');
      await lsde.press('Escape');
    },
    zones: [
      { target: { selector: '.contextMenuItem', text: 'New', closest: '.contextMenuItem' }, label: '1' },
      { target: { selector: '.contextMenu', nth: 1 }, label: '2' },
    ],
  },
  {
    id: 'layouts',
    region: { selector: '.bpTools' },
    margin: 6,
    keepPointer: true,
    prepare: async (lsde) => {
      await showScene(lsde);
      await lsde.click({ selector: '.bpToolsToggle' });
      await lsde.settle(400);
    },
    cleanup: (lsde) => lsde.click({ selector: '.bpToolsToggle' }),
  },
  {
    id: 'scene',
    // Le panneau et non sa toile : la toile WebGL déborde de sa cellule, sous les panneaux voisins.
    region: { selector: '.blueprints' },
    maxHeight: 720,
    prepare: async (lsde) => {
      await showScene(lsde);
      await narrowCell(lsde, '.blueprints', 1000);
      await mouse(lsde, 'left', await emptyCanvasPoint(lsde));
      await lsde.press('h');
      await lsde.press('f');
      await lsde.settle(800);
    },
    cleanup: (lsde) => lsde.press('h'),
  },
];
