// suggestions.ts — les captures de la page « Les suggestions pendant la frappe » (docs-v2/fr/writing/suggestions.md).

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCell, narrowCellFromLeft } from '../stage.ts';

/** La liste ouverte par `$` au bout d'une réplique, filtrée, avec son bloc de détail. */
async function openKeyList(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'WRITE');
  await narrowCell(lsde, '.dialogEditor', 900);
  await lsde.mcp('lsde_select_key', { path: 'ui.menu.pause.save' });
  await lsde.settle(500);
  await lsde.click({ selector: '.dialogEditorLocaleRow .textBlockDisplay', nth: 0 });
  await lsde.settle(300);
  await lsde.press('Control+End');
  await lsde.press(' ');
  await lsde.press('$');
  await lsde.waitFor({ selector: '.uiComboPopup' });
  await lsde.type('hud');
  await lsde.settle(500);
}

/** Referme la liste et retire le « $ » tapé : la démo reste identique pour les pages suivantes. */
async function closeKeyList(lsde: Lsde): Promise<void> {
  await lsde.press('Escape');
  await lsde.settle(200);
  await lsde.press('Backspace');
  await lsde.press('Backspace');
  await lsde.press('Escape');
  await lsde.settle(400);
}

async function openSuggestionSettings(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: 'Project settings' });
  await lsde.settle(400);
  await narrowCellFromLeft(lsde, '.settingsNav', 900);
  await lsde.click({ selector: '.settingsNavItem', text: 'Suggestions' });
  await lsde.settle(400);
  const isOpen = await lsde.evaluate<boolean>("document.querySelector('.suggestCard .collapsibleBody').getBoundingClientRect().height > 0");
  if (!isOpen) await lsde.click({ selector: '.suggestCard .collapsibleChevron', nth: 0 });
  await lsde.settle(400);
  // La poignée et la corbeille d'une carte n'apparaissent qu'au survol de son en-tête.
  await lsde.hover({ selector: '.suggestCard .suggestHeadFill', nth: 0 });
}

export const SUGGESTIONS_SHOTS: readonly Shot[] = [
  {
    id: 'list',
    region: [{ selector: '.dialogEditorLocaleRow', nth: 0 }, { selector: '.uiComboPopup' }, { selector: '.uiComboDetail' }],
    // La rangée court jusqu'au crochet d'approbation, loin à droite : on coupe le vide après le détail.
    margin: [6, -180, 6, 6],
    keepPointer: true,
    prepare: openKeyList,
    cleanup: closeKeyList,
    zones: [
      { target: { selector: '.uiComboSearch' }, label: '1' },
      { target: { selector: '.uiComboRow', nth: 0 }, label: '2' },
      { target: { selector: '.uiComboDetail' }, label: '3' },
    ],
  },
  {
    id: 'settings',
    region: { selector: '.settingsSection.isActive .settingsBlock' },
    margin: 6,
    keepPointer: true,
    prepare: openSuggestionSettings,
    zones: [
      { target: { selector: '.suggestCard .collapsibleActions .uiField', nth: 0 }, label: '1' },
      { target: { selector: '.suggestCard .collapsibleActions .uiInput', nth: 0 }, label: '2' },
      { target: { selector: '.suggestCard:first-child .suggestKeystroke > *', all: true }, label: '3' },
      { target: { selector: '.suggestCard:first-child .suggestWrap > *', all: true }, label: '4' },
      { target: { selector: '.suggestSources .uiTagSelect', nth: 0 }, label: '5' },
      { target: { selector: '.suggestCard:first-child .suggestLocales > *', all: true }, label: '6' },
      { target: { selector: '.suggestCard .cardTools', nth: 0 }, label: '7' },
      { target: { selector: '.projectSettingsAddWide' }, label: '8' },
    ],
  },
];
