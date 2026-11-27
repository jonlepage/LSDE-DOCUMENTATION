// stage.ts — LES GESTES DE MISE EN SCÈNE communs à plusieurs pages : une disposition officielle, une
// cellule resserrée pour que la capture reste lisible une fois réduite dans la colonne du site.

import type { Lsde } from './lsde.ts';

/** Charge une disposition d'usine par sa pastille (WRITE, BLUEPRINT, VOICE, SETTINGS). */
export async function loadLayout(lsde: Lsde, name: 'WRITE' | 'BLUEPRINT' | 'VOICE' | 'SETTINGS'): Promise<void> {
  await lsde.click({ selector: `.layoutQuickItem[title="${name}"]` });
  await lsde.settle(500);
}

/**
 * RESSERRE LA CELLULE qui contient `panelSelector` à `width` pixels, en tirant son séparateur de
 * droite comme le ferait quelqu'un. Le séparateur ne se saisit que sur son bord gauche (le panneau
 * voisin recouvre le reste) : on le prend à 0,3 pixel de ce bord.
 */
export async function narrowCell(lsde: Lsde, panelSelector: string, width: number): Promise<void> {
  const splitter = await lsde.evaluate<{ x: number; y: number; width: number } | null>(`(() => {
    const cell = document.querySelector(${JSON.stringify(panelSelector)}).closest('.dockCell').getBoundingClientRect();
    const found = [...document.querySelectorAll('.dockSplitter')].map((s) => s.getBoundingClientRect())
      .find((r) => r.height > r.width && Math.abs(r.left - cell.right) < 6);
    return found ? { x: found.left + 0.3, y: found.top + found.height / 2, width: cell.width } : null;
  })()`);
  if (splitter !== null && splitter.width > width + 20) {
    await lsde.dragPoint(splitter.x, splitter.y, width - splitter.width, 0);
    await lsde.settle(500);
  }
}

/**
 * RESSERRE PAR LA GAUCHE la cellule qui contient `panelSelector` : pour la cellule la plus à droite
 * de la fenêtre, qui n'a pas de séparateur à sa droite. On tire celui de son bord gauche vers la
 * droite, ce qui élargit la voisine.
 */
export async function narrowCellFromLeft(lsde: Lsde, panelSelector: string, width: number): Promise<void> {
  const splitter = await lsde.evaluate<{ x: number; y: number; width: number } | null>(`(() => {
    const cell = document.querySelector(${JSON.stringify(panelSelector)}).closest('.dockCell').getBoundingClientRect();
    const found = [...document.querySelectorAll('.dockSplitter')].map((s) => s.getBoundingClientRect())
      .find((r) => r.height > r.width && Math.abs(r.right - cell.left) < 6);
    return found ? { x: found.left + 0.3, y: found.top + found.height / 2, width: cell.width } : null;
  })()`);
  if (splitter !== null && splitter.width > width + 20) {
    await lsde.dragPoint(splitter.x, splitter.y, splitter.width - width, 0);
    await lsde.settle(500);
  }
}
