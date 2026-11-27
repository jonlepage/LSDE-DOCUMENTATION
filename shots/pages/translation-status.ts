// translation-status.ts — les captures de la page « Approuver une traduction ».
//
// La capture fabrique les deux états (une langue validée, des traductions périmées) en réécrivant
// la référence d'une clé, puis RECONSTRUIT la démo : c'est le seul moyen sûr d'effacer les empreintes
// et les dates que l'essai a posées.

import { ensureDemo, ensureNoProject } from '../demo.ts';
import type { Shot } from '../capture.ts';
import { loadLayout, narrowCell } from '../stage.ts';

const KEY = 'ui.hud.health';
const V = '.virtualListSlot:not(.isDetached)';

export const TRANSLATION_STATUS_SHOTS: readonly Shot[] = [
  {
    id: 'row',
    region: { selector: `${V} .dialogEditorBlock`, text: KEY, closest: '.dialogEditorBlock' },
    margin: 6,
    prepare: async (lsde) => {
      await loadLayout(lsde, 'WRITE');
      await narrowCell(lsde, '.dialogEditor', 620);
      await lsde.mcp('lsde_select_key', { path: KEY });
      await lsde.settle(500);
      await lsde.mcp('lsde_write_translation_approvals', { approvals: [{ path: KEY, locales: ['fr'] }] });
      await lsde.click({ selector: `${V} .dialogEditorLocaleRow .textBlockDisplay`, nth: 0 });
      await lsde.settle(300);
      // GARDE-FOU : la frappe ne part que dans la rangée anglaise.
      const row = await lsde.evaluate<string>("document.activeElement?.closest('.dialogEditorLocaleRow')?.querySelector('.dialogEditorLocaleTag')?.textContent?.trim() ?? ''");
      if (row !== 'en') throw new Error(`Caret dans la rangée « ${row} » : rien n'est tapé.`);
      await lsde.press('Control+a');
      await lsde.type('Health points');
      await lsde.click({ selector: `${V} .dialogEditorBlockPath` });
      await lsde.settle(600);
    },
    cleanup: async (lsde) => {
      await ensureNoProject(lsde);
      await ensureDemo(lsde);
    },
    zones: [
      { target: { selector: `${V} .dialogEditorApprove`, nth: 1 }, label: '1' },
      { target: { selector: `${V} .dialogEditorLocaleOutdated`, nth: 2 }, label: '2' },
      { target: { selector: `${V} .dialogEditorLocaleTag`, nth: 0 }, label: '3' },
    ],
  },
];
