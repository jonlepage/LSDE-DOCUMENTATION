// cross-language-checks.ts — les captures de la page « Les incohérences entre langues ».
//
// La surveillance est un réglage de la PERSONNE, éteint par défaut. Les captures l'allument, font
// perdre un jeton à une traduction, puis l'éteignent et reconstruisent la démo.

import { ensureDemo, ensureNoProject } from '../demo.ts';
import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCell, narrowCellFromLeft } from '../stage.ts';

const KEY = 'items.potion.description';
const V = '.virtualListSlot:not(.isDetached)';
const LABEL = 'Flag tokens lost in translation';

async function setWatch(lsde: Lsde, on: boolean): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: 'App settings' });
  await lsde.click({ selector: '.settingsNavItem', text: 'General' });
  await lsde.settle(300);
  await lsde.evaluate(`(() => { const leaf = [...document.querySelectorAll('.settingsLabel')].find((n) => n.textContent.trim() === ${JSON.stringify(LABEL)}); const box = leaf.nextElementSibling.querySelector('input'); if (box.checked !== ${on}) box.click(); })()`);
  await lsde.settle(300);
}

async function makeDivergence(lsde: Lsde): Promise<void> {
  await setWatch(lsde, true);
  await lsde.mcp('lsde_propose_translations', { translations: [{ path: KEY, locale: 'fr', text: 'Rend des points de santé.', sourceLocale: 'en' }] });
  await lsde.mcp('lsde_accept_text_changes', { changes: [{ path: KEY, locale: 'fr' }] });
  await loadLayout(lsde, 'WRITE');
  await narrowCell(lsde, '.dialogEditor', 620);
  await lsde.mcp('lsde_select_key', { path: KEY });
  await lsde.settle(700);
}

export const CROSS_LANGUAGE_CHECKS_SHOTS: readonly Shot[] = [
  {
    id: 'setting',
    region: { selector: '.settingsLabel', text: LABEL, closest: '.collapsible' },
    margin: 6,
    prepare: async (lsde) => {
      await setWatch(lsde, true);
      await narrowCellFromLeft(lsde, '.settingsNav', 900);
      await lsde.settle(300);
    },
    zones: [
      { target: { selector: '.settingsLabel', text: LABEL }, label: '1' },
      { target: { selector: '.settingsLabel', text: 'Distinguish letter case' }, label: '2' },
    ],
  },
  {
    id: 'editor',
    region: { selector: `${V} .dialogEditorBlock`, text: KEY, closest: '.dialogEditorBlock' },
    margin: 6,
    prepare: makeDivergence,
    zones: [
      { target: { selector: `${V} .dialogEditorBlockPath` }, label: '1' },
      { target: { selector: `${V} .dialogEditorLocaleDivergence`, nth: 0 }, label: '2' },
      { target: { selector: `${V} .dialogEditorLocaleRow .textTok`, nth: 0 }, label: '3' },
    ],
  },
  {
    id: 'tree',
    region: [{ selector: '.keysTreeRow', text: 'items', closest: '.keysTreeRow' }, { selector: '.keysTreeRow.isSelected' }],
    margin: 6,
    prepare: async (lsde) => { await lsde.settle(200); },
    cleanup: async (lsde) => {
      await setWatch(lsde, false);
      await ensureNoProject(lsde);
      await ensureDemo(lsde);
    },
    zones: [
      { target: { selector: '.keysTreeRow.isSelected .keysTreeRowDivergence' }, label: '1' },
    ],
  },
];
