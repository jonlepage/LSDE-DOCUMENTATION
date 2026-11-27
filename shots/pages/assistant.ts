// assistant.ts — les captures de la page « L'Assistance ».
//
// L'Assistance s'ouvre dans sa propre fenêtre (Aide › Assistant). La conversation photographiée
// reçoit sa réponse du faux fournisseur local (fakeProvider.ts) : une seule demande, qui ne quitte
// pas la machine. Le fournisseur d'usine est remis à la fin.

import type { Shot } from '../capture.ts';
import { assertFakeProviderAnswers, restoreTaskProvider, routeTasksToFakeProvider, startFakeProvider, type FakeProvider } from '../fakeProvider.ts';
import type { Lsde } from '../lsde.ts';
import { evaluateInWindow, isWindowOpen } from '../windows.ts';

const WINDOW = 'Assistant';
const QUESTION = 'How do I import the translation files of my game?';
const ANSWER = 'Open **Localization**, pick your engine, then click **Smart import** and choose the folder that holds your translation files. LSDE shows what it understood before writing anything.';

let provider: FakeProvider | null = null;

/** Le menu BASCULE la fenêtre : on ne clique que si elle n'est pas déjà ouverte. */
async function openAssistant(lsde: Lsde): Promise<void> {
  if (!(await isWindowOpen(WINDOW))) {
    await lsde.click({ selector: '.titleBarMenuItem', text: 'Help' });
    await lsde.click({ selector: '.contextMenuLabel', text: 'Assistant' });
    await lsde.settle(1500);
  }
  // La fenêtre rouvre la dernière conversation : la flèche ramène à l'accueil.
  await evaluateInWindow(WINDOW, "document.querySelector('.assistantBack')?.click()");
  await lsde.settle(500);
}

export const ASSISTANT_SHOTS: readonly Shot[] = [
  {
    id: 'home',
    window: WINDOW,
    region: { selector: '.assistant' },
    prepare: openAssistant,
    zones: [
      { target: { selector: '.assistantSuggestions' }, label: '1' },
      { target: { selector: '.assistantChips' }, label: '2' },
      { target: { selector: '.assistantResponder' }, label: '3' },
      { target: { selector: '.assistantCost' }, label: '4' },
    ],
  },
  {
    id: 'conversation',
    window: WINDOW,
    region: { selector: '.assistant' },
    maxHeight: 320,
    prepare: async (lsde) => {
      provider = await startFakeProvider({ translations: {}, chat: ANSWER });
      await routeTasksToFakeProvider(lsde);
      await assertFakeProviderAnswers(lsde);
      await openAssistant(lsde);
      await evaluateInWindow(WINDOW, `(() => { const field = document.querySelector('.assistantInput'); field.focus(); field.value = ${JSON.stringify(QUESTION)}; field.dispatchEvent(new Event('input', { bubbles: true })); [...document.querySelectorAll('.assistantComposerActions .uiButton')].find((b) => b.textContent.includes('Send')).click(); })()`);
      await new Promise((resolve) => setTimeout(resolve, 4000));
      if (provider.completions() !== 1) throw new Error(`Le faux fournisseur a reçu ${String(provider.completions())} demande(s), une seule était attendue.`);
    },
    cleanup: async (lsde) => {
      await restoreTaskProvider(lsde);
      await provider?.close();
      provider = null;
    },
    zones: [
      { target: { selector: '.assistantTurn.isQuestion .assistantTurnSources' }, label: '1' },
      { target: { selector: '.assistantTurn.isAnswer .assistantTurnBody' }, label: '2' },
      { target: { selector: '.assistantTurnTokens' }, label: '3' },
    ],
  },
];
