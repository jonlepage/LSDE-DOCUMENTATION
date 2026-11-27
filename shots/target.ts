// target.ts — DÉSIGNER UN ÉLÉMENT DE LSDE, de la même façon pour le cliquer et pour l'encadrer.
//
// Un seul langage de cible pour les gestes et pour les zones : une cible qui se clique se met en
// évidence, et inversement. Un sélecteur, un texte affiché, ou un texte cherché SOUS un sélecteur
// (« la ligne de l'arbre qui s'appelle greeting ») ; puis, si besoin, l'ancêtre qui compte.

import type { LsdeInstance } from '../../LSDE-Showcase/src/launch/lsdeInstance.ts';

export interface Target {
  readonly selector?: string;
  /** Texte affiché par l'élément (sans casse ni accent, exact d'abord). Cherché sous `selector` s'il est donné. */
  readonly text?: string;
  /** Parmi plusieurs réponses, laquelle (0 = la première dans l'ordre du document). */
  readonly nth?: number;
  /** Remonte jusqu'à l'ancêtre qui répond à ce sélecteur : la ligne entière plutôt que son libellé. */
  readonly closest?: string;
  /** Réunit TOUTES les réponses en un seul rectangle (une colonne de marques, une rangée de boutons). */
  readonly all?: boolean;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** S'exécute DANS la page : rend le rectangle de `target`, ou null. Ne peut rien importer. */
export function rectInPage(target: Target): Rect | null {
  const normalize = (value: string): string =>
    value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  const isVisible = (element: Element): boolean => {
    const r = element.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const style = getComputedStyle(element);
    return style.visibility !== 'hidden' && style.display !== 'none';
  };
  let found: Element[] = [];
  if (target.text !== undefined) {
    const scopes = target.selector === undefined ? [document.body] : [...document.querySelectorAll(target.selector)];
    const wanted = normalize(target.text);
    const exact: Element[] = [];
    const partial: Element[] = [];
    for (const scope of scopes) {
      for (const element of [scope, ...scope.querySelectorAll('*')]) {
        if (element.children.length > 0 || !isVisible(element)) continue;
        const shown = normalize(element.textContent ?? '');
        if (shown === wanted) exact.push(element);
        else if (shown !== '' && shown.includes(wanted)) partial.push(element);
      }
    }
    found = exact.length > 0 ? exact : partial;
  } else if (target.selector !== undefined) {
    found = [...document.querySelectorAll(target.selector)].filter(isVisible);
  }
  if (target.closest !== undefined) {
    const ancestor = target.closest;
    found = found.map((element) => element.closest(ancestor)).filter((element): element is Element => element !== null);
  }
  const picked = target.all === true ? found : found.slice(target.nth ?? 0, (target.nth ?? 0) + 1);
  if (picked.length === 0) return null;
  const rects = picked.map((element) => element.getBoundingClientRect());
  const left = Math.min(...rects.map((r) => r.left));
  const top = Math.min(...rects.map((r) => r.top));
  const right = Math.max(...rects.map((r) => r.right));
  const bottom = Math.max(...rects.map((r) => r.bottom));
  return { x: left, y: top, width: right - left, height: bottom - top };
}

const WAIT_TIMEOUT_MS = 10_000;

/** Le rectangle de `target`, attendu jusqu'à dix secondes (un menu qui s'ouvre, un arbre qui se déplie). */
export async function measure(instance: LsdeInstance, target: Target, what = 'Cible'): Promise<Rect> {
  const deadline = Date.now() + WAIT_TIMEOUT_MS;
  for (;;) {
    const rect = await instance.session.callInPage(rectInPage, target);
    if (rect !== null) return rect;
    if (Date.now() > deadline) throw new Error(`${what} introuvable à l'écran : ${JSON.stringify(target)}`);
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
}
