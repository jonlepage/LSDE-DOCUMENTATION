// first-project.ts — les captures du guide « Votre premier projet » (docs-v2/fr/getting-started/first-project.md).
//
// La première capture a besoin de l'écran d'accueil (page `project: 'none'`) ; les suivantes rouvrent la
// démo elles-mêmes, dans leur préparation.

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { ensureDemo } from '../demo.ts';
import { loadLayout, narrowCell } from '../stage.ts';

/** Largeur du panneau Localisations sur les captures : assez étroit pour rester lisible une fois réduit. */
const LOCALIZATION_WIDTH = 620;

/** Le panneau Localisations, ouvert depuis son raccourci dans la disposition WRITE, puis resserré. */
async function openLocalization(lsde: Lsde): Promise<void> {
  await ensureDemo(lsde);
  await loadLayout(lsde, 'WRITE');
  await lsde.click({ selector: '.panelQuickItem[title="Localization"]' });
  await lsde.waitFor({ selector: '.localizationLocales' });
  await narrowCell(lsde, '.localization', LOCALIZATION_WIDTH);
}

export const FIRST_PROJECT_SHOTS: readonly Shot[] = [
  {
    id: 'new-project',
    region: { selector: '.modalFrame' },
    prepare: async (lsde) => {
      await lsde.click({ selector: '.welcomeCard', nth: 1 });
      await lsde.waitFor({ selector: '.newProjectInput' });
      await lsde.click({ selector: '.newProjectInput' });
      await lsde.press('Control+a');
      await lsde.type('My game');
      await lsde.click({ selector: '.newProjectRowName', text: 'i18next' });
      await lsde.click({ selector: '.newProjectRowName', text: 'Game' });
    },
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [
      { target: { selector: '.newProjectInput' }, label: '1' },
      { target: { selector: '.newProjectPopular' }, label: '2' },
      { target: { selector: '.newProjectCol', nth: 0 }, label: '3' },
      { target: { selector: '.newProjectCol', nth: 1 }, label: '4' },
      { target: { selector: '.newProjectCard' }, label: '5' },
      { target: { selector: '.newProjectActions .uiButtonPrimary' }, label: '6' },
    ],
  },
  {
    id: 'languages',
    region: { selector: '.localizationLocales' },
    margin: 6,
    prepare: openLocalization,
    zones: [
      { target: { selector: '.localizationLocaleHeader select' }, label: '1' },
      { target: { selector: '.localizationLocaleHeader .uiButton' }, label: '2' },
      { target: { selector: '.localizationLocales .uiChipList', nth: 0 }, label: '3' },
    ],
  },
  {
    id: 'export',
    region: [{ selector: '.localizationPackage', nth: 0 }, { selector: '.localizationExport' }],
    margin: 6,
    prepare: openLocalization,
    zones: [
      { target: { selector: '.localizationPackageHeader', nth: 0 }, label: '1' },
      { target: { selector: '.localizationFileList', nth: 0 }, label: '2' },
      { target: { selector: '.localizationExport .uiButtonPrimary' }, label: '3' },
    ],
  },
];
