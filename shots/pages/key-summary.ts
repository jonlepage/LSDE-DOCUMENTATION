// key-summary.ts — les captures de la page « Les résumés » (docs-v2/fr/writing/key-summary.md).
//
// Aucun LLM n'est appelé : le résumé montré est écrit à la main par la démo, ce que LSDE permet aussi.

import type { Shot } from '../capture.ts';
import { loadLayout, narrowCell } from '../stage.ts';

const VISIBLE = '.virtualListSlot:not(.isDetached)';

export const KEY_SUMMARY_SHOTS: readonly Shot[] = [
  {
    id: 'editor',
    region: { selector: `${VISIBLE} .dialogEditorBlock` },
    margin: 6,
    keepPointer: true,
    prepare: async (lsde) => {
      await loadLayout(lsde, 'WRITE');
      await narrowCell(lsde, '.dialogEditor', 620);
      await lsde.mcp('lsde_select_key', { path: 'dialogue.village.innkeeper.rumour' });
      await lsde.settle(500);
      await lsde.hover({ selector: `${VISIBLE} .dialogEditorBlockPath` });
    },
    zones: [
      { target: { selector: `${VISIBLE} .dialogEditorBlockSummarize` }, label: '1' },
      { target: { selector: `${VISIBLE} .dialogEditorSummary` }, label: '2' },
    ],
  },
  {
    id: 'folder',
    region: { selector: '.propertiesSummaryRun', closest: '.propertiesRow' },
    margin: 6,
    keepPointer: true,
    prepare: async (lsde) => {
      await loadLayout(lsde, 'WRITE');
      await lsde.mcp('lsde_select_key', { path: 'dialogue.village.blacksmith' });
      await lsde.settle(500);
      await lsde.hover({ selector: '.propertiesCardHead', nth: 0 });
      await lsde.click({ selector: '.propertiesCardToggle', nth: 0 });
      await lsde.waitFor({ selector: '.propertiesCard.isEditing' });
      // Le champ Résumé est en bas de la carte : on l'amène en haut de la vue.
      await lsde.evaluate("document.querySelector('.propertiesCard.isEditing .propertiesSummaryRun').scrollIntoView({ block: 'start' })");
      await lsde.settle(300);
    },
    cleanup: (lsde) => lsde.click({ selector: '.propertiesCardToggle', nth: 0 }),
    zones: [
      { target: { selector: '.propertiesSummaryRun' }, label: '1' },
      { target: { selector: '.propertiesSummaryActions .propertiesIconButton', nth: 1 }, label: '2' },
    ],
  },
];
