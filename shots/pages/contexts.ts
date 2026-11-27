// contexts.ts — les captures de la page « Pluriels, genres et variantes » (docs-v2/fr/writing/contexts.md).

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCell, narrowCellFromLeft } from '../stage.ts';

async function openContexts(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: 'Project settings' });
  await lsde.settle(300);
  await narrowCellFromLeft(lsde, '.settingsNav', 780);
  await lsde.click({ selector: '.settingsNavItem', text: 'Contexts' });
  await lsde.settle(400);
}

/** Le bloc visible de l'éditeur : la liste virtuelle garde des emplacements détachés, de hauteur nulle. */
const VISIBLE_BLOCK = { selector: '.virtualListSlot:not(.isDetached) .dialogEditorBlock' } as const;

export const CONTEXTS_SHOTS: readonly Shot[] = [
  {
    id: 'settings',
    region: [{ selector: '.ctxPreview' }, { selector: '.ctxListToolbar' }, { selector: '.ctxCard', all: true }],
    margin: 6,
    keepPointer: true,
    prepare: async (lsde) => {
      await openContexts(lsde);
      // Les outils d'un groupe et le « + » de la liste n'apparaissent qu'au survol.
      await lsde.hover({ selector: '.ctxCard .ctxStatus', nth: 0 });
    },
    zones: [
      { target: { selector: '.ctxPreview' }, label: '1' },
      { target: { selector: '.ctxListToolbar .ctxIconButton' }, label: '2' },
      { target: { selector: '.ctxCardHead .uiField', nth: 0 }, label: '3' },
      { target: { selector: '.ctxCard:first-child .ctxCardHead > input', all: true }, label: '4' },
      { target: { selector: '.ctxCardHead .uiField', nth: 1 }, label: '5' },
      { target: { selector: '.ctxCard:first-child .ctxCardHead .ctxIconButton', all: true }, label: '6' },
      { target: { selector: '.ctxValues', nth: 0 }, label: '7' },
      { target: { selector: '.ctxStatus', nth: 0 }, label: '8' },
      { target: { selector: '.ctxLlm', nth: 0 }, label: '9' },
      { target: { selector: '.ctxAdvancedBlock', nth: 0 }, label: '10' },
    ],
  },
  {
    id: 'advanced',
    region: { selector: '.ctxCard', nth: 2 },
    margin: 6,
    prepare: async (lsde) => {
      await openContexts(lsde);
      await lsde.click({ selector: '.ctxAdvancedBlock .collapsibleHeader', nth: 2 });
      await lsde.settle(400);
    },
    cleanup: (lsde) => lsde.click({ selector: '.ctxAdvancedBlock .collapsibleHeader', nth: 2 }),
    zones: [
      { target: { selector: '.ctxCard:nth-child(3) .ctxValues' }, label: '1' },
      { target: { selector: '.ctxCard:nth-child(3) .ctxAdvancedBlock .uiSelect' }, label: '2' },
      { target: { selector: '.ctxCard:nth-child(3) .ctxAdvancedBlock input.uiInput' }, label: '3' },
      { target: { selector: '.ctxCard:nth-child(3) .ctxAdvancedBlock .uiField' }, label: '4' },
    ],
  },
  {
    id: 'modal',
    region: { selector: '.modalFrame' },
    margin: 6,
    prepare: async (lsde) => {
      await loadLayout(lsde, 'WRITE');
      await lsde.rightClick({ selector: '.keysTreeRow', text: 'health' });
      await lsde.click({ text: 'Create contexts…' });
      await lsde.waitFor({ selector: '.ctxVarModal' });
      await lsde.settle(400);
    },
    cleanup: (lsde) => lsde.click({ selector: '.ctxVarActions .uiButton', text: 'Cancel' }),
    zones: [
      { target: { selector: '.ctxVarColumnHead', nth: 0 }, label: '1' },
      { target: { selector: '.ctxVarAbsent', nth: 0 }, label: '2' },
      { target: { selector: '.ctxVarPreview' }, label: '3' },
      { target: { selector: '.ctxVarActions .uiButtonPrimary' }, label: '4' },
    ],
  },
  {
    id: 'tree',
    region: [{ selector: '.keysTreeRow', text: 'hud', closest: '.keysTreeRow' }, { selector: '.keysTreeRow', text: 'welcome', closest: '.keysTreeRow' }],
    margin: 6,
    prepare: async (lsde) => {
      await loadLayout(lsde, 'WRITE');
      await lsde.mcp('lsde_select_key', { path: 'ui.hud.gold' });
      await lsde.settle(400);
      await lsde.click({ selector: '.keysTreeRow.isSelected .keysTreeContextBadge' });
      await lsde.settle(400);
    },
    cleanup: (lsde) => lsde.click({ selector: '.keysTreeRow.isSelected .keysTreeContextBadge' }),
    zones: [
      { target: { selector: '.keysTreeRow.isSelected .keysTreeRowContexts' }, label: '1' },
      { target: { selector: '.keysTreeRow', text: 'gold_', closest: '.keysTreeRow', all: true }, label: '2' },
      { target: { selector: '.keysTreeRow', text: 'welcome', closest: '.keysTreeRow' }, label: '3' },
    ],
  },
  {
    id: 'editor',
    region: [{ selector: '.dialogEditorVariantFilter' }, VISIBLE_BLOCK],
    margin: 6,
    prepare: async (lsde) => {
      await loadLayout(lsde, 'WRITE');
      await narrowCell(lsde, '.dialogEditor', 760);
      await lsde.mcp('lsde_select_key', { path: 'ui.hud.gold' });
      await lsde.settle(400);
      await lsde.click({ selector: '.dialogEditorVariantFilter .dialogEditorFilterChip', text: 'P' });
      await lsde.settle(500);
    },
    cleanup: (lsde) => lsde.click({ selector: '.dialogEditorVariantFilter .dialogEditorFilterChip', text: 'P' }),
    zones: [
      { target: { selector: '.dialogEditorVariantFilter' }, label: '1' },
      { target: { selector: '.virtualListSlot:not(.isDetached) .dialogEditorBlockContexts' }, label: '2' },
      { target: { selector: '.virtualListSlot:not(.isDetached) .dialogEditorRowTokens', all: true }, label: '3' },
    ],
  },
];
