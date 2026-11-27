// localization.ts — les captures de la page « Importer et exporter les fichiers du jeu ».
//
// Les langues et l'export ont déjà leurs captures (page getting-started/first-project) : cette page
// les réutilise et n'ajoute que le haut du panneau, où l'on choisit la technologie et où l'on importe.

import type { Shot } from '../capture.ts';
import { loadLayout, narrowCell } from '../stage.ts';

export const LOCALIZATION_SHOTS: readonly Shot[] = [
  {
    id: 'hero',
    region: [{ selector: '.localizationHero' }, { selector: '.localization', text: 'Advanced options', closest: 'label' }],
    margin: 6,
    prepare: async (lsde) => {
      await loadLayout(lsde, 'WRITE');
      await lsde.click({ selector: '.panelQuickItem[title="Localization"]' });
      await lsde.waitFor({ selector: '.localizationLocales' });
      await narrowCell(lsde, '.localization', 620);
    },
    zones: [
      { target: { selector: '.localizationTechnoField' }, label: '1' },
      { target: { selector: '.localizationTechnoBar select' }, label: '2' },
      { target: { selector: '.localizationHero .uiButton', text: 'Documentation', closest: '.uiButton' }, label: '3' },
      { target: { selector: '.localizationPickButton' }, label: '4' },
      { target: { selector: '.localization', text: 'Advanced options', closest: 'label' }, label: '5' },
    ],
  },
];
