// variables.ts — les captures de la page « Les fiches » (docs-v2/fr/writing/variables.md).

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCell, narrowCellFromLeft } from '../stage.ts';

/** Paramètres du projet › Variables, resserré, la ligne `rowText` sélectionnée. */
async function openVariables(lsde: Lsde, rowText: string): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: 'Project settings' });
  await lsde.settle(300);
  await narrowCellFromLeft(lsde, '.settingsNav', 1000);
  await lsde.click({ selector: '.settingsNavItem', text: 'Variables' });
  await lsde.settle(300);
  await lsde.click({ selector: '.vfRow', text: rowText });
  await lsde.settle(400);
}

const CONTROL = (nth: number) => ({ selector: '.vfForm > .vfControl', nth });

export const VARIABLES_SHOTS: readonly Shot[] = [
  {
    id: 'list',
    region: [{ selector: '.vfSideTools' }, { selector: '.vfRow', all: true }],
    margin: 6,
    prepare: (lsde) => openVariables(lsde, 'Orla'),
    zones: [
      { target: { selector: '.vfSideTools .uiButton', text: 'Category', closest: '.uiButton' }, label: '1' },
      { target: { selector: '.vfSideTools .uiButton', text: 'Card', closest: '.uiButton' }, label: '2' },
      { target: { selector: '.vfRow.isGroup', nth: 0 }, label: '3' },
      { target: { selector: '.vfRow.isSelected' }, label: '4' },
    ],
  },
  {
    id: 'card',
    region: [{ selector: '.vfHead' }, { selector: '.vfForm' }],
    margin: 6,
    prepare: (lsde) => openVariables(lsde, 'Orla'),
    zones: [
      { target: { selector: '.vfHead .uiField' }, label: '1' },
      { target: CONTROL(1), label: '2' },
      { target: CONTROL(2), label: '3' },
      { target: CONTROL(3), label: '4' },
      { target: CONTROL(4), label: '5' },
      { target: { selector: '.vfControlRow', all: true }, label: '6' },
      { target: CONTROL(5), label: '7' },
      { target: CONTROL(6), label: '8' },
    ],
  },
  {
    id: 'card-texts',
    region: [{ selector: '.vfFields' }, { selector: '.vfFieldsLink' }, { selector: '.vfNote' }, { selector: '.vfDirective' }],
    // En haut : le titre « Properties », qui dit de quoi parlent les champs.
    margin: [22, 6, 6, 6],
    prepare: (lsde) => openVariables(lsde, 'Orla'),
    zones: [
      { target: { selector: '.vfFields' }, label: '1' },
      { target: { selector: '.vfFieldsLink .uiButton' }, label: '2' },
      { target: { selector: '.vfNote' }, label: '3' },
      { target: { selector: '.vfDirective' }, label: '4' },
    ],
  },
  {
    id: 'category',
    region: [{ selector: '.vfHead' }, { selector: '.vfForm' }, { selector: '.vfeEditor' }, { selector: '.vfExportNames' }],
    margin: 6,
    keepPointer: true,
    prepare: async (lsde) => {
      await openVariables(lsde, 'Characters');
      // Les outils d'une propriété (monter, descendre, supprimer) n'apparaissent qu'au survol de sa ligne.
      await lsde.hover({ selector: '.vfeRow .uiBadge', nth: 0 });
    },
    zones: [
      { target: { selector: '.vfForm .uiButton', nth: 0 }, label: '1' },
      { target: { selector: '.vfeRow .uiField', nth: 0 }, label: '2' },
      { target: { selector: '.vfeRow .uiSelect', nth: 0 }, label: '3' },
      { target: { selector: '.vfeRow .uiBadge', nth: 0 }, label: '4' },
      { target: { selector: '.vfeRow .cardTools', nth: 0 }, label: '5' },
      { target: { selector: '.vfeTools .uiButton' }, label: '6' },
      { target: { selector: '.vfExportNames .cenRow', all: true }, label: '7' },
    ],
  },
  {
    id: 'hover',
    region: [{ selector: '.dialogEditorLocaleRow', nth: 0 }, { selector: '#overlayRoot .variableCard' }],
    // La rangée court jusqu'au crochet d'approbation : on coupe le vide à droite de la carte.
    margin: [6, -290, 6, 6],
    keepPointer: true,
    prepare: async (lsde) => {
      await loadLayout(lsde, 'WRITE');
      await narrowCell(lsde, '.dialogEditor', 700);
      await lsde.mcp('lsde_select_key', { path: 'dialogue.village.innkeeper.directions' });
      await lsde.settle(500);
      await lsde.hover({ selector: '.dialogEditorLocaleRow .textTokWidget', nth: 0 });
      await lsde.waitFor({ selector: '#overlayRoot .variableCard' });
      await lsde.settle(300);
    },
    zones: [
      { target: { selector: '.dialogEditorLocaleRow .textTokWidget', nth: 0 }, label: '1' },
      { target: { selector: '#overlayRoot .variableCardTags' }, label: '2' },
      { target: { selector: '#overlayRoot .variableCardFields' }, label: '3' },
      { target: { selector: '#overlayRoot .variableCardNote' }, label: '4' },
      { target: { selector: '#overlayRoot .variableCardUsage' }, label: '5' },
    ],
  },
];
