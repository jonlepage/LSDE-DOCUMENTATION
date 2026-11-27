// event-log.ts — les captures de la page « Le journal d'événements ».
//
// Le journal s'ouvre dans sa propre fenêtre depuis les compteurs du pied. Les lignes viennent de la
// séance : la construction de la démo par le pont MCP en laisse plusieurs.

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { evaluateInWindow, isWindowOpen } from '../windows.ts';

const WINDOW = 'Event log';

/** Le compteur BASCULE la fenêtre : on ne clique que si elle n'est pas déjà ouverte. */
async function openLog(lsde: Lsde): Promise<void> {
  if (!(await isWindowOpen(WINDOW))) {
    await lsde.click({ selector: '[title^="Warnings"]' });
    await lsde.settle(1200);
  }
  // Les trois natures affichées : l'information est éteinte quand on arrive par les avertissements.
  await evaluateInWindow(WINDOW, "document.querySelectorAll('.eventLogFilter:not(.isOn)').forEach((filter) => filter.click())");
  await lsde.settle(500);
}

export const EVENT_LOG_SHOTS: readonly Shot[] = [
  {
    id: 'log',
    window: WINDOW,
    region: { selector: '.eventLog' },
    maxHeight: 300,
    prepare: openLog,
    zones: [
      { target: { selector: '.eventLogFilters' }, label: '1' },
      { target: { selector: '.eventLogSearch' }, label: '2' },
      { target: { selector: '.eventLogAction', all: true }, label: '3' },
      { target: { selector: '.eventLogRow .eventLogCode' }, label: '4' },
    ],
  },
  {
    id: 'footer',
    region: [{ selector: '[title^="Warnings"]' }, { selector: '[title^="Errors"]' }],
    margin: [6, 10, 6, 10],
    prepare: async (lsde) => { await lsde.settle(200); },
    zones: [
      { target: { selector: '[title^="Warnings"]' }, label: '1' },
      { target: { selector: '[title^="Errors"]' }, label: '2' },
    ],
  },
];
