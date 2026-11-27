// llm-providers.ts — les captures de la page « Brancher un LLM ».
//
// L'écran des fournisseurs du profil de tournage : aucune clé n'y est enregistrée, donc aucune
// empreinte de clé n'apparaît. Rien n'est envoyé : on ouvre, on photographie, on referme.

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCellFromLeft } from '../stage.ts';

/** Chaque carte de fournisseur prend l'état voulu : seule OpenAI ouverte quand `openAiOpen`. */
async function arrangeCards(lsde: Lsde, openAiOpen: boolean): Promise<void> {
  await lsde.evaluate(`(() => {
    for (const card of document.querySelectorAll('.llmProvider')) {
      const isOpenAi = card.querySelector('.llmName')?.textContent.trim() === 'OpenAI';
      const wanted = ${openAiOpen} && isOpenAi;
      if (card.classList.contains('isOpen') !== wanted) card.querySelector('.collapsibleHeader').click();
    }
  })()`);
  await lsde.settle(400);
}

async function openProviders(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: 'App settings' });
  await lsde.click({ selector: '.settingsNavItem', text: 'AI providers' });
  await narrowCellFromLeft(lsde, '.settingsNav', 1100);
  await lsde.settle(400);
}

export const LLM_PROVIDERS_SHOTS: readonly Shot[] = [
  {
    id: 'providers',
    region: [{ selector: '.llmVault' }, { selector: '.llmActive' }],
    margin: 6,
    prepare: async (lsde) => {
      await openProviders(lsde);
      await arrangeCards(lsde, false);
    },
    zones: [
      { target: { selector: '.llmGroup', nth: 0 }, label: '1' },
      { target: { selector: '.llmGroup', nth: 1 }, label: '2' },
      { target: { selector: '.llmActive .settingsControl', nth: 0 }, label: '3' },
      { target: { selector: '.llmActive .settingsControl', nth: 1 }, label: '4' },
    ],
  },
  {
    id: 'card',
    region: { selector: '.llmName', text: 'OpenAI', closest: '.llmProvider' },
    margin: 4,
    prepare: (lsde) => arrangeCards(lsde, true),
    cleanup: (lsde) => arrangeCards(lsde, false),
    zones: [
      { target: { selector: '.llmProvider.isOpen .uiSecret' }, label: '1' },
      { target: { selector: '.llmProvider.isOpen .uiFieldSet' }, label: '2' },
      { target: { selector: '.llmProvider.isOpen .llmModelRow' }, label: '3' },
      { target: { selector: '.llmProvider.isOpen .llmFoot' }, label: '4' },
    ],
  },
  {
    id: 'fallback',
    region: { selector: '.llmFallbackGroup' },
    margin: 4,
    maxHeight: 420,
    prepare: async (lsde) => {
      const open = await lsde.evaluate<boolean>("document.querySelector('.llmFallbackGroup')?.classList.contains('isOpen') ?? false");
      if (!open) await lsde.click({ selector: '.llmFallbackGroup > .collapsibleHeader' });
      await lsde.evaluate("document.querySelector('.llmFallbackGroup').scrollIntoView({ block: 'start' })");
      await lsde.settle(400);
    },
    zones: [
      { target: { selector: '.llmFallbackBody .settingsLabel', text: 'Service' }, label: '1' },
      { target: { selector: '.llmFallbackBody .settingsLabel', text: 'Window' }, label: '2' },
      { target: { selector: '.llmFallbackBody .uiButton', text: 'Open' }, label: '3' },
      { target: { selector: '.llmFallbackBody .uiButton', text: 'Test the fallback' }, label: '4' },
    ],
  },
  {
    id: 'footer',
    region: [{ selector: `[title^="OpenAI — "]` }, { selector: `[title^="OpenAI-compatible — "]` }],
    margin: [6, 10, 6, 10],
    prepare: async (lsde) => { await lsde.settle(200); },
    zones: [
      { target: { selector: `[title^="OpenAI — "]` }, label: '1' },
      { target: { selector: `[title^="ElevenLabs — "]` }, label: '2' },
    ],
  },
];

