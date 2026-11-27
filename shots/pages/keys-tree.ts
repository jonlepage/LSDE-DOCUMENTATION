// keys-tree.ts — les captures de la page « L'arbre des clés » (docs-v2/fr/writing/keys-tree.md).
//
// Les numéros des zones sont ceux des légendes de la page : en changer un ici, c'est le changer là-bas.

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import type { Target } from '../target.ts';

/** Le panneau entier : onglet, barre d'outils, recherche et lignes. */
const PANEL: Target = { selector: '.keysTree', closest: '.dockCell' };
const SEARCH_FIELD: Target = { selector: '.keysTreeHeader input.uiInput' };
const FILTER_BUTTON: Target = { selector: '.keysTreeFilterMenu' };
const FLAT_BUTTON: Target = { selector: '.keysTreeTool[title^="Show full paths"]' };
const SELECTED_KEY = 'dialogue.village.blacksmith.greeting';

/** La ligne de l'arbre qui porte ce nom (la `nth`-ième s'il y en a plusieurs). */
const row = (name: string, nth = 0): Target => ({ selector: '.keysTreeRowName', text: name, nth, closest: '.keysTreeRow' });

/** Une hauteur où tout l'arbre de la démo tient sans défiler. */
const PANEL_HEIGHT = 700;

/**
 * L'ÉCRAN DE DÉPART DE CHAQUE CAPTURE : l'arbre assez haut pour la démo entière (on tire son
 * séparateur, comme le ferait quelqu'un), et une seule clé sélectionnée.
 */
async function stage(lsde: Lsde): Promise<void> {
  const height = await lsde.evaluate<number>('document.querySelector(".keysTree").getBoundingClientRect().height');
  if (height < PANEL_HEIGHT - 20) {
    await lsde.drag({ selector: '.dockSplitter', nth: 0 }, 0, PANEL_HEIGHT - height);
    await lsde.settle(400);
  }
  await lsde.mcp('lsde_select_key', { path: SELECTED_KEY });
  await lsde.settle(300);
}

/** La barre d'outils de l'arbre ne paraît qu'au survol du panneau : la souris se pose dans la recherche. */
const showToolbar = (lsde: Lsde): Promise<void> => lsde.hover(SEARCH_FIELD);

export const KEYS_TREE_SHOTS: readonly Shot[] = [
  {
    id: 'overview',
    region: PANEL,
    keepPointer: true,
    prepare: async (lsde) => {
      await stage(lsde);
      await showToolbar(lsde);
    },
    zones: [
      { target: FILTER_BUTTON, label: '1' },
      { target: FLAT_BUTTON, label: '2' },
      { target: { selector: '.keysTreeCreateKey' }, label: '3' },
      { target: { selector: '.keysTreeCreateFolder' }, label: '4' },
      { target: { selector: '.keysTreeTool[title^="Collapse"]' }, label: '5' },
      { target: SEARCH_FIELD, label: '6' },
      // Les trois réglages de la recherche sont aux deux bouts du champ : un rectangle commun
      // couvrirait tout le champ. Celui de gauche et ceux de droite ont donc chacun leur zone.
      { target: { selector: '.keysTreeSearchMode', nth: 0 }, label: '7' },
      { target: { selector: '.keysTreeSearchMode[title="Match case"], .keysTreeSearchMode[title="Regular expression"]', all: true }, label: '8' },
      { target: { selector: '.keysTreeRow.isRootFolder .keysTreeRowIcon' }, label: '9' },
      { target: { selector: '.keysTreeRowApproval.isComplete', all: true }, label: '10' },
      { target: { selector: '.keysTreeRow.isSelected' }, label: '11', pad: 1 },
    ],
  },
  {
    id: 'create-key',
    region: { selector: '.modalFrame' },
    prepare: async (lsde) => {
      await stage(lsde);
      await lsde.click({ selector: '.keysTreeCreateKey' });
      await lsde.waitFor({ selector: '.modalFrame .newKeyFieldPath input' });
      await lsde.click({ selector: '.modalFrame .newKeyFieldPath input' });
      await lsde.press('Control+a');
      await lsde.type('village.blacksmith.haggle');
    },
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [
      { target: { selector: '.newKeyKinds' }, label: '1' },
      { target: { selector: '.newKeyFieldDomain' }, label: '2' },
      { target: { selector: '.newKeyFieldPath' }, label: '3' },
      { target: { selector: '.newKeyKeep' }, label: '4' },
      { target: { selector: '.modalFrame .uiButtonPrimary' }, label: '5' },
    ],
  },
  {
    id: 'create-template',
    region: { selector: '.modalFrame' },
    prepare: async (lsde) => {
      await stage(lsde);
      await lsde.click({ selector: '.keysTreeCreateKey' });
      await lsde.waitFor({ selector: '.modalFrame .newKeyFieldPath input' });
      await lsde.click({ selector: '.modalFrame .newKeyFieldPath input' });
      await lsde.press('Control+a');
      await lsde.type('scene.${chapter}.${npc}.hello');
      await lsde.click({ selector: '.newKeyTemplate input', nth: 0 });
      await lsde.type('1,2');
      await lsde.click({ selector: '.newKeyTemplate input', nth: 1 });
      await lsde.type('bob,alice');
    },
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [
      { target: { selector: '.newKeyFieldPath' }, label: '1' },
      { target: { selector: '.newKeyTemplate input', all: true }, label: '2' },
      { target: { selector: '.newKeyTemplateItem', all: true }, label: '3' },
    ],
  },
  {
    id: 'filters',
    region: [{ selector: '.keysTreeToolbar' }, { selector: '.uiComboPopup' }],
    margin: [4, 4, 8, 0],
    keepPointer: true,
    prepare: async (lsde) => {
      await stage(lsde);
      await lsde.click(FILTER_BUTTON);
      await lsde.waitFor({ selector: '.uiComboPopup' });
    },
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [{ target: FILTER_BUTTON, label: '1' }],
  },
  {
    id: 'missing-translations',
    region: PANEL,
    maxHeight: 400,
    keepPointer: true,
    prepare: async (lsde) => {
      await stage(lsde);
      await lsde.click(FILTER_BUTTON);
      await lsde.click({ selector: '.uiComboRowName', text: 'Missing translation' });
      await lsde.press('Escape');
      await showToolbar(lsde);
    },
    // Le clic droit sur l'entonnoir éteint tous les filtres d'un geste.
    cleanup: (lsde) => lsde.rightClick(FILTER_BUTTON),
    zones: [
      { target: FILTER_BUTTON, label: '1' },
      { target: { selector: '.keysTreeRowMissingLocales', all: true }, label: '2' },
    ],
  },
  {
    id: 'search',
    region: PANEL,
    maxHeight: 250,
    keepPointer: true,
    prepare: async (lsde) => {
      await stage(lsde);
      await lsde.click(SEARCH_FIELD);
      await lsde.type('greeting');
    },
    cleanup: async (lsde) => {
      await lsde.click(SEARCH_FIELD);
      await lsde.press('Control+a');
      await lsde.press('Backspace');
    },
    zones: [
      { target: { selector: '.keysTreeRowName', text: 'greeting', all: true, closest: '.keysTreeRow' }, label: '1', pad: 1 },
    ],
  },
  {
    id: 'flat',
    region: PANEL,
    maxHeight: 330,
    keepPointer: true,
    prepare: async (lsde) => {
      await stage(lsde);
      await lsde.click(FLAT_BUTTON);
      await showToolbar(lsde);
    },
    cleanup: (lsde) => lsde.click(FLAT_BUTTON),
    zones: [{ target: FLAT_BUTTON, label: '1' }],
  },
  {
    id: 'context-menu',
    region: [row('greeting'), { selector: '.contextMenu' }],
    margin: [8, 10, 8, 0],
    keepPointer: true,
    prepare: async (lsde) => {
      await stage(lsde);
      await lsde.rightClick(row('greeting'));
      await lsde.waitFor({ selector: '.contextMenu' });
    },
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [
      { target: { selector: '.contextMenu .contextMenuLabel', text: 'Rename' }, label: '1' },
      { target: { selector: '.contextMenu .contextMenuLabel', text: 'Create contexts…' }, label: '2' },
      { target: { selector: '.contextMenu .contextMenuLabel', text: 'Copy key' }, label: '3' },
      { target: { selector: '.contextMenu .contextMenuLabel', text: 'Batch tasks' }, label: '4' },
      { target: { selector: '.contextMenu .contextMenuLabel', text: 'Delete' }, label: '5' },
    ],
  },
  // LA FENÊTRE ENTIÈRE, EN DERNIER : elle charge une disposition d'usine, ce qui changerait l'écran
  // des captures qui la suivraient. Une vue d'ensemble montre toujours une disposition officielle
  // (WRITE, BLUEPRINT, VOICE, SETTINGS), jamais l'empilement de départ : personne ne travaille avec
  // tous les panneaux ouverts. L'arbre des clés n'a pas de raccourci dans la barre du haut ; une page
  // dont le panneau en a un l'éclaire aussi.
  {
    id: 'in-window',
    region: 'window',
    scale: 1,
    prepare: async (lsde) => {
      await lsde.click({ selector: '.layoutQuickItem[title="WRITE"]' });
      await lsde.settle(600);
      await lsde.mcp('lsde_select_key', { path: SELECTED_KEY });
      await lsde.settle(400);
    },
    zones: [{ target: PANEL, pad: 0 }],
  },
];
