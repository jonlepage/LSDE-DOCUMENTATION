// notes.ts — les captures de la page « Les notes » (docs-v2/fr/writing/notes.md).
//
// LE PANNEAU NOTES N'A PAS DE PLACE DANS LES DISPOSITIONS D'USINE : la première fois, il s'ouvre dans
// sa propre fenêtre. Il a été ramené une fois dans le dock (« Bring the view back »), et LSDE l'y
// rouvre depuis : la capture le trouve donc dans la fenêtre principale, où sa largeur se règle.

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCell } from '../stage.ts';

const VISIBLE_BLOCK = { selector: '.virtualListSlot:not(.isDetached) .dialogEditorBlock' } as const;
const VISIBLE_ENTRY = '.notesEntry:not(.isDetached)';

async function showGreeting(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'WRITE');
  await narrowCell(lsde, '.dialogEditor', 620);
  await lsde.mcp('lsde_select_key', { path: 'dialogue.village.blacksmith.greeting' });
  await lsde.settle(500);
}

export const NOTES_SHOTS: readonly Shot[] = [
  {
    id: 'editor',
    region: VISIBLE_BLOCK,
    margin: 6,
    prepare: showGreeting,
    zones: [
      { target: { selector: '.virtualListSlot:not(.isDetached) .dialogEditorBlockNotes' }, label: '1' },
      { target: { selector: '.virtualListSlot:not(.isDetached) .dialogEditorPermanentNote' }, label: '2' },
      { target: { selector: '.virtualListSlot:not(.isDetached) .dialogEditorTransientNote' }, label: '3' },
    ],
  },
  {
    id: 'panel',
    region: [{ selector: '.notesHeader' }, { selector: VISIBLE_ENTRY }],
    margin: [0, 6, 6, 6],
    keepPointer: true,
    prepare: async (lsde) => {
      await showGreeting(lsde);
      await lsde.click({ selector: '.dialogEditorTransientNote' });
      await lsde.waitFor({ selector: VISIBLE_ENTRY });
      // Le panneau qu'on vient de montrer clignote d'un cadre rose : on attend qu'il s'éteigne.
      await lsde.settle(2000);
      await narrowCell(lsde, '.notes', 640);
      // La corbeille d'une note n'apparaît qu'au survol de sa fiche.
      await lsde.hover({ selector: `${VISIBLE_ENTRY} .notesQuote` });
    },
    zones: [
      { target: { selector: '.notesCount' }, label: '1' },
      { target: { selector: '.notesHeader .uiField' }, label: '2' },
      { target: { selector: `${VISIBLE_ENTRY} .notesPath` }, label: '3' },
      { target: { selector: `${VISIBLE_ENTRY} .notesMeta` }, label: '4' },
      { target: { selector: `${VISIBLE_ENTRY} .notesQuote` }, label: '5' },
      { target: { selector: `${VISIBLE_ENTRY} .notesBody` }, label: '6' },
      { target: { selector: `${VISIBLE_ENTRY} .notesEntryFoot .uiField` }, label: '7' },
      { target: { selector: `${VISIBLE_ENTRY} .notesRemove` }, label: '8' },
    ],
  },
];
