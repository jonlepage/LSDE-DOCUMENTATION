// shotFocus.ts — LA ZONE QU'ON REGARDE, partagée entre une capture et sa légende.
//
// Survoler la ligne 3 d'une légende allume la zone 3 de la capture, et survoler la zone 3 allume la
// ligne 3. Les deux composants ne se connaissent pas : ils lisent et écrivent ici, sous l'identifiant
// de la capture (`keys-tree/overview`).

import { reactive } from 'vue';

export const shotFocus = reactive<{ shot: string | null; label: string | null }>({ shot: null, label: null });

export function focusZone(shot: string, label: string | null): void {
  shotFocus.shot = label === null ? null : shot;
  shotFocus.label = label;
}

export const isFocused = (shot: string, label: string | undefined): boolean =>
  label !== undefined && shotFocus.shot === shot && shotFocus.label === label;
