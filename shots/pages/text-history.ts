// text-history.ts — les captures de la page « L'historique des textes » (docs-v2/fr/writing/text-history.md).
//
// La capture fabrique UNE version (« Health » → « Health bar »), l'ouvre, puis la restaure et vide
// l'historique : la démo repart sans trace.

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCell, narrowCellFromLeft } from '../stage.ts';

const VISIBLE = '.virtualListSlot:not(.isDetached)';

async function forgetHistory(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: 'Project settings' });
  await lsde.click({ selector: '.settingsNavItem', text: 'History' });
  await lsde.settle(300);
  await lsde.click({ selector: '.uiButton', text: 'Forget everything' });
  await lsde.settle(300);
}

export const TEXT_HISTORY_SHOTS: readonly Shot[] = [
  {
    id: 'compare',
    region: { selector: `${VISIBLE} .dialogEditorBlock`, text: 'ui.hud.health', closest: '.dialogEditorBlock' },
    margin: 6,
    prepare: async (lsde) => {
      await loadLayout(lsde, 'WRITE');
      await narrowCell(lsde, '.dialogEditor', 620);
      await lsde.mcp('lsde_select_key', { path: 'ui.hud.health' });
      await lsde.settle(500);
      await lsde.click({ selector: `${VISIBLE} .dialogEditorLocaleRow .textBlockDisplay`, nth: 0 });
      await lsde.settle(300);
      // GARDE-FOU : on ne tape que si le caret est bien dans la rangée anglaise de cette clé.
      const row = await lsde.evaluate<string>("document.activeElement?.closest('.dialogEditorLocaleRow')?.querySelector('.dialogEditorLocaleTag')?.textContent?.trim() ?? ''");
      if (row !== 'en') throw new Error(`Caret dans la rangée « ${row} » : rien n'est tapé.`);
      await lsde.press('End');
      await lsde.type(' bar');
      await lsde.click({ selector: `${VISIBLE} .dialogEditorBlockPath` });
      await lsde.settle(500);
      await lsde.click({ selector: `${VISIBLE} .textHistoryBadge` });
      await lsde.settle(500);
    },
    cleanup: async (lsde) => {
      await lsde.click({ selector: `${VISIBLE} .dialogEditorBlock .uiButton`, text: 'Restore' });
      await lsde.settle(400);
      await lsde.click({ selector: `${VISIBLE} .dialogEditorBlock .uiButton`, text: 'Close' });
      await lsde.settle(300);
      await forgetHistory(lsde);
    },
    zones: [
      { target: { selector: `${VISIBLE} .textHistoryBadge` }, label: '1' },
      { target: { selector: `${VISIBLE} .dialogEditorBlock .uiButton`, text: 'Close', closest: '.uiButton' }, label: '2' },
      { target: { selector: `${VISIBLE} .dialogEditorBlock .uiButton`, text: 'Restore', closest: '.uiButton' }, label: '3' },
    ],
  },
  {
    id: 'settings',
    region: { selector: '.projectSettingsSection.isActive' },
    margin: 6,
    prepare: async (lsde) => {
      await loadLayout(lsde, 'SETTINGS');
      await lsde.click({ selector: '.dockTab', text: 'Project settings' });
      await lsde.settle(300);
      await narrowCellFromLeft(lsde, '.settingsNav', 900);
      await lsde.click({ selector: '.settingsNavItem', text: 'History' });
      await lsde.settle(400);
    },
    zones: [
      { target: { selector: '.projectSettingsSection.isActive', text: 'Keep text history', closest: 'label' }, label: '1' },
      { target: { selector: '.projectSettingsSection.isActive .uiSliderRange', closest: '.settingsControl' }, label: '2' },
      { target: { selector: '.projectSettingsSection.isActive .historyWeightRow' }, label: '3' },
    ],
  },
];
