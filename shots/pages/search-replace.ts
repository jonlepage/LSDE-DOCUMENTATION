// search-replace.ts — les captures de la page « Chercher et remplacer » (docs-v2/fr/writing/search-replace.md).
//
// GARDE-FOU : en 2.9.1, Ctrl+F ouvre la boîte sans lui donner le focus ; la frappe suivante part dans la
// réplique. Rien ne se tape donc ici sans avoir vérifié que le focus est DANS la boîte.

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCell } from '../stage.ts';

const VISIBLE = '.virtualListSlot:not(.isDetached)';

const isHudOpen = (lsde: Lsde): Promise<boolean> =>
  lsde.evaluate<boolean>("(() => { const h = document.querySelector('.searchHud'); return !!h && h.getBoundingClientRect().height > 0; })()");

async function typeInHud(lsde: Lsde, selector: string, text: string): Promise<void> {
  await lsde.click({ selector });
  if (!(await lsde.evaluate<boolean>("!!document.activeElement?.closest('.searchHud')"))) throw new Error('Le focus n’est pas dans la boîte de recherche : rien n’est tapé.');
  await lsde.press('Control+a');
  await lsde.type(text);
  await lsde.settle(400);
}

/** La boîte ouverte sur le dossier `dialogue.village`, recherche et remplacement remplis. */
async function openSearch(lsde: Lsde, query: string, replacement: string): Promise<void> {
  await loadLayout(lsde, 'WRITE');
  await narrowCell(lsde, '.dialogEditor', 760);
  await lsde.mcp('lsde_select_key', { path: 'dialogue.village' });
  await lsde.settle(500);
  for (let attempt = 0; attempt < 3 && !(await isHudOpen(lsde)); attempt++) {
    await lsde.click({ selector: `${VISIBLE} .dialogEditorLocaleRow .textBlockDisplay`, nth: 0 });
    await lsde.settle(400);
    await lsde.press('Control+f');
    await lsde.settle(400);
  }
  if (!(await isHudOpen(lsde))) throw new Error('La boîte de recherche ne s’est pas ouverte.');
  await typeInHud(lsde, '.searchHud input', query);
  const replaceShown = await lsde.evaluate<boolean>("(() => { const r = document.querySelector('.searchHudReplaceRow'); return !!r && r.getBoundingClientRect().height > 0; })()");
  if (!replaceShown) await lsde.click({ selector: '.searchHud [title^="Show replace"]' });
  await typeInHud(lsde, '.searchHudReplaceRow input', replacement);
}

async function closeSearch(lsde: Lsde): Promise<void> {
  // Une proposition laissée en place verrouillerait sa clé pour les pages suivantes.
  for (let i = 0; i < 20; i++) {
    const pending = await lsde.evaluate<boolean>("[...document.querySelectorAll('.uiButton')].some((b) => b.textContent.trim() === 'Refuse' && b.getBoundingClientRect().height > 0)");
    if (!pending) break;
    await lsde.click({ selector: '.uiButton', text: 'Refuse' });
    await lsde.settle(300);
  }
  if (await isHudOpen(lsde)) {
    await lsde.click({ selector: '.searchHud input' });
    await lsde.press('Escape');
    await lsde.settle(300);
  }
}

export const SEARCH_REPLACE_SHOTS: readonly Shot[] = [
  {
    id: 'hud',
    // Le bloc se vise par son chemin : dans l'ordre du DOM, les emplacements recyclés de la liste ne
    // suivent pas l'ordre de l'écran.
    region: [{ selector: '.searchHud' }, { selector: `${VISIBLE} .dialogEditorBlock`, text: 'dialogue.village.blacksmith.greeting', closest: '.dialogEditorBlock' }],
    margin: 6,
    prepare: (lsde) => openSearch(lsde, 'forge', 'smithy'),
    cleanup: closeSearch,
    zones: [
      { target: { selector: '.searchHud .searchHudRow:not(.searchHudReplaceRow) input' }, label: '1' },
      { target: { selector: '.searchHudCount' }, label: '2' },
      { target: { selector: '.searchHudOptions' }, label: '3' },
      { target: { selector: '.searchHudNav' }, label: '4' },
      { target: { selector: '.searchHud [title^="Show replace"]' }, label: '5' },
      { target: { selector: '.searchHudReplaceRow input' }, label: '6' },
      { target: { selector: '.searchHudReplaceRow [title^="Propose replacing"]', all: true }, label: '7' },
    ],
  },
  {
    id: 'proposal',
    region: { selector: `${VISIBLE} .dialogEditorBlock`, text: 'dialogue.village.blacksmith.farewell', closest: '.dialogEditorBlock' },
    margin: 6,
    prepare: async (lsde) => {
      await openSearch(lsde, 'sparks', 'embers');
      await lsde.click({ selector: '.searchHudReplaceRow [title^="Propose replacing every match"]' });
      await lsde.settle(800);
      await lsde.click({ selector: '.searchHud input' });
      await lsde.press('Escape');
      await lsde.settle(400);
    },
    cleanup: closeSearch,
    zones: [
      { target: { selector: '.compareHead', nth: 0, closest: '.dialogEditorSourcePane' }, label: '1' },
      { target: { text: 'Proposed replacement', closest: 'div' }, label: '2' },
      { target: { selector: '.uiButton', text: 'Refuse', closest: '.uiButton' }, label: '3' },
      { target: { selector: '.uiButton', text: 'Accept', closest: '.uiButton' }, label: '4' },
    ],
  },
];
