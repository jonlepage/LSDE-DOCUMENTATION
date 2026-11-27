// settings-overview.ts — les vues d'ensemble des deux écrans de réglages.
//
// Une capture par écran : la liste de ses sections et la recherche. Le détail de chaque section
// vit dans la page de son système ; ces deux pages servent d'index.

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCellFromLeft } from '../stage.ts';

async function openScreen(lsde: Lsde, tab: string, section: string): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: tab });
  await lsde.click({ selector: '.settingsNavItem', text: section });
  await narrowCellFromLeft(lsde, '.settingsNav', 1100);
  await lsde.settle(500);
}

export const PROJECT_SETTINGS_SHOTS: readonly Shot[] = [
  {
    id: 'screen',
    region: { selector: '.projectSettings' },
    maxHeight: 520,
    prepare: (lsde) => openScreen(lsde, 'Project settings', 'Variables'),
    zones: [
      { target: { selector: '.projectSettings input[placeholder^="Search"]' }, label: '1' },
      { target: { selector: '.settingsNav' }, label: '2' },
    ],
  },
];

export const APP_SETTINGS_SHOTS: readonly Shot[] = [
  {
    id: 'screen',
    region: { selector: '.settingsNav', closest: '.dockBody' },
    maxHeight: 520,
    prepare: (lsde) => openScreen(lsde, 'App settings', 'General'),
    zones: [
      { target: { selector: '.settingsNav' }, label: '1' },
    ],
  },
];
