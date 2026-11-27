// properties.ts — les captures de la page « Les propriétés d'une clé » (docs-v2/fr/writing/properties.md).

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout } from '../stage.ts';

const PANEL = { selector: '.propertiesList', closest: '.dockCell' } as const;

async function stage(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'WRITE');
  await lsde.mcp('lsde_select_key', { path: 'dialogue.village.blacksmith.greeting' });
  await lsde.settle(500);
}

export const PROPERTIES_SHOTS: readonly Shot[] = [
  {
    id: 'lineage',
    region: PANEL,
    maxHeight: 305,
    keepPointer: true,
    prepare: async (lsde) => {
      await stage(lsde);
      // L'entête (limite de remontée) et le bouton d'édition n'apparaissent qu'au survol.
      await lsde.hover({ selector: '.propertiesCardHead', nth: 0 });
    },
    zones: [
      { target: { selector: '.propertiesLimitLabel, .propertiesLimitInput', all: true }, label: '1' },
      { target: { selector: '.propertiesCard', nth: 0 }, label: '2', pad: 1 },
      { target: { selector: '.propertiesCardToggle', nth: 0 }, label: '3' },
      { target: { selector: '.propertiesCard', nth: 1 }, label: '4', pad: 1 },
      { target: { selector: '.propertiesNone', nth: 0 }, label: '5' },
    ],
  },
  {
    id: 'edit-mode',
    region: { selector: '.propertiesCard', nth: 0 },
    margin: 4,
    keepPointer: true,
    prepare: async (lsde) => {
      await stage(lsde);
      await lsde.hover({ selector: '.propertiesCardHead', nth: 0 });
      await lsde.click({ selector: '.propertiesCardToggle', nth: 0 });
      await lsde.waitFor({ selector: '.propertiesCard.isEditing' });
      // Les outils d'un champ long (Tâches IA, versions) n'apparaissent qu'au survol de sa rangée.
      await lsde.hover({ selector: '.propertiesCard.isEditing .propertiesRow', nth: 0 });
    },
    cleanup: (lsde) => lsde.click({ selector: '.propertiesCardToggle', nth: 0 }),
    zones: [
      { target: { selector: '.propertiesCardToggle', nth: 0 }, label: '1' },
      { target: { selector: '.propertiesCard.isEditing .uiButton[title="AI tasks"]', nth: 0 }, label: '2' },
      { target: { selector: '.propertiesIconPick', all: true }, label: '3' },
      { target: { selector: '.galleryImport' }, label: '4' },
      { target: { selector: '.propertiesSummaryRun' }, label: '5' },
      { target: { selector: '.propertiesNewField' }, label: '6' },
    ],
  },
];
