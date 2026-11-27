// pending-changes.ts — les captures de la page « Accepter ou refuser les changements ».
//
// Deux propositions sont posées par le pont MCP (aucun LLM n'est appelé), photographiées, puis
// refusées ; la démo est reconstruite pour repartir sans trace.

import { ensureDemo, ensureNoProject } from '../demo.ts';
import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCell } from '../stage.ts';

const V = '.virtualListSlot:not(.isDetached)';

async function propose(lsde: Lsde): Promise<void> {
  await ensureNoProject(lsde);
  await ensureDemo(lsde);
  await loadLayout(lsde, 'WRITE');
  await narrowCell(lsde, '.dialogEditor', 760);
  await lsde.mcp('lsde_propose_translations', { translations: [
    { path: 'ui.menu.pause.resume', locale: 'ja', text: '再開', sourceLocale: 'en' },
    { path: 'ui.menu.pause.save', locale: 'ja', text: 'セーブ', sourceLocale: 'en' },
  ] });
  await lsde.mcp('lsde_select_key', { path: 'ui.menu.pause.resume' });
  await lsde.settle(700);
}

export const PENDING_CHANGES_SHOTS: readonly Shot[] = [
  {
    id: 'footer',
    region: { selector: '.statusTasks' },
    margin: [6, 12, 6, 12],
    prepare: propose,
    zones: [
      { target: { selector: '.statusTaskAction.isAccept' }, label: '1' },
      { target: { selector: '.statusTaskAction.isRefuse' }, label: '2' },
      { target: { selector: '.statusTaskCount' }, label: '3' },
    ],
  },
  {
    id: 'row',
    region: { selector: `${V} .dialogEditorBlock`, text: 'ui.menu.pause.resume', closest: '.dialogEditorBlock' },
    margin: 6,
    prepare: async (lsde) => { await lsde.settle(200); },
    cleanup: async (lsde) => {
      await lsde.click({ selector: '.statusTaskAction.isRefuse' });
      await lsde.settle(300);
      await lsde.click({ selector: '.modalFrame .uiButton', text: 'Refuse' });
      await lsde.settle(400);
      await ensureNoProject(lsde);
      await ensureDemo(lsde);
    },
    zones: [
      { target: { selector: `${V} .uiButton`, text: 'Refuse', closest: '.uiButton' }, label: '1' },
      { target: { selector: `${V} .uiButton`, text: 'Accept', closest: '.uiButton' }, label: '2' },
    ],
  },
];
