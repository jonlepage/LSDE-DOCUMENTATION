// llm-tasks.ts — les captures de la page « Les tâches de LLM ».
//
// Deux écrans : les tâches livrées (paramètres de l'application) et les tâches personnalisées
// (paramètres du projet). Une tâche personnalisée est créée pour la photo, puis la démo est
// reconstruite. Aucune requête ne part.

import { ensureDemo, ensureNoProject } from '../demo.ts';
import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCellFromLeft } from '../stage.ts';

const OPEN_TASK = '.settingsSection.isActive .collapsible.isOpen';

async function openBuiltInTasks(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: 'App settings' });
  await lsde.click({ selector: '.settingsNavItem', text: 'AI tasks' });
  await narrowCellFromLeft(lsde, '.settingsNav', 1100);
  await lsde.settle(400);
  const open = await lsde.evaluate<boolean>("[...document.querySelectorAll('.settingsSection.isActive .collapsible')].find((card) => card.querySelector(':scope > .collapsibleHeader .collapsibleTitle')?.textContent.trim() === 'Translate')?.classList.contains('isOpen') ?? false");
  if (!open) await lsde.click({ selector: '.collapsibleTitle', text: 'Translate', closest: '.collapsibleHeader' });
  await lsde.settle(500);
}

async function createCustomTask(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: 'Project settings' });
  await lsde.click({ selector: '.settingsNavItem', text: 'Custom tasks' });
  await narrowCellFromLeft(lsde, '.settingsNav', 1100);
  await lsde.click({ selector: '.uiButton', text: 'AI task', closest: '.uiButton' });
  await lsde.settle(500);
  const focusField = (label: string): Promise<unknown> => lsde.evaluate(`(() => {
    const cell = [...document.querySelectorAll('.settingsSection.isActive .settingsLabel')].find((node) => node.textContent.trim() === '${label}');
    cell.nextElementSibling.querySelector('input, textarea').focus();
  })()`);
  if (await lsde.evaluate<number>("document.querySelectorAll('.settingsSection.isActive input.uiInput').length") > 3) throw new Error('Une tâche personnalisée existe déjà : la démo devait repartir propre.');
  await lsde.evaluate("document.querySelector('.settingsSection.isActive input.uiInput').focus()");
  await lsde.type('Tighten the narration');
  await focusField('What it does');
  await lsde.type('Removes repeated words without changing the tone.');
  await focusField('Instruction');
  await lsde.type('Remove repetitions and filler words. Keep the voice of $speaker and every marker.');
  await lsde.evaluate('document.activeElement.blur()');
  await lsde.settle(500);
}

export const LLM_TASKS_SHOTS: readonly Shot[] = [
  {
    id: 'built-in',
    region: { selector: '.settingsSection.isActive' },
    maxHeight: 640,
    prepare: openBuiltInTasks,
    zones: [
      { target: { selector: '.collapsibleTitle', text: 'System message', closest: '.collapsibleHeader' }, label: '1' },
      { target: { selector: `${OPEN_TASK} textarea` }, label: '2' },
      { target: { selector: `${OPEN_TASK} .uiButton`, text: 'Copy request' }, label: '3' },
      { target: { selector: `${OPEN_TASK} .uiButton`, text: 'Reset' }, label: '4' },
      { target: { selector: `${OPEN_TASK} .uiField[title="Offer this task"]` }, label: '5' },
    ],
  },
  {
    id: 'custom',
    region: { selector: '.settingsSection.isActive' },
    maxHeight: 420,
    prepare: createCustomTask,
    cleanup: async (lsde) => {
      await lsde.evaluate('document.activeElement?.blur?.()');
      await ensureNoProject(lsde);
      await ensureDemo(lsde);
    },
    zones: [
      { target: { selector: '.settingsSection.isActive input.uiInput', nth: 0 }, label: '1' },
      { target: { selector: '.settingsSection.isActive .settingsLabel', text: 'What it does' }, label: '2' },
      { target: { selector: '.settingsSection.isActive .settingsLabel', text: 'Instruction' }, label: '3' },
      { target: { selector: '.settingsSection.isActive .settingsLabel', text: 'Attached context' }, label: '4' },
    ],
  },
];
