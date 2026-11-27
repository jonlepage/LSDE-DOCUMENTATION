// translate-with-llm.ts — les captures de la page « Traduire avec un LLM ».
//
// Le menu et les deux fenêtres de confirmation se photographient puis s'annulent : rien ne part.
// La tâche en cours et la comparaison demandent une vraie réponse : elle vient du faux fournisseur
// local (fakeProvider.ts), branché le temps de deux captures puis débranché. Une seule requête
// est attendue ; la proposition est refusée, donc le projet ne change pas.

import type { Shot } from '../capture.ts';
import { assertFakeProviderAnswers, restoreTaskProvider, routeTasksToFakeProvider, startFakeProvider, type FakeProvider } from '../fakeProvider.ts';
import type { Lsde } from '../lsde.ts';
import type { Target } from '../target.ts';
import { loadLayout, narrowCell } from '../stage.ts';

const V = '.virtualListSlot:not(.isDetached)';
const KEY = 'dialogue.village.blacksmith.farewell';
const SPARKLE: Target = { selector: `${V} .dialogEditorBlockTool[title^="AI tasks"]` };
const treeRow = (name: string): Target => ({ selector: '.keysTreeRowName', text: name, closest: '.keysTreeRow' });

let provider: FakeProvider | null = null;

async function showKey(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'WRITE');
  await narrowCell(lsde, '.dialogEditor', 760);
  await lsde.mcp('lsde_select_key', { path: KEY });
  await lsde.settle(600);
}

async function openTaskMenu(lsde: Lsde): Promise<void> {
  await showKey(lsde);
  await lsde.hover({ selector: `${V} .dialogEditorBlockPath` });
  await lsde.click(SPARKLE);
  await lsde.waitFor({ selector: '.contextMenu' });
  // La souris reste sur l'étincelle : quittée, le bloc n'est plus survolé et ses outils s'effacent.
  await lsde.settle(300);
}

async function openConfirmation(lsde: Lsde): Promise<void> {
  await openTaskMenu(lsde);
  await lsde.click({ selector: '.contextMenu .contextMenuLabel', text: 'Translate' });
  await lsde.waitFor({ selector: '.modalFrame' });
  await lsde.settle(400);
}

async function cancelConfirmation(lsde: Lsde): Promise<void> {
  await lsde.click({ selector: '.modalFrame .uiButton', text: 'Cancel' });
  await lsde.settle(300);
}

async function openBatchConfirmation(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'WRITE');
  await lsde.rightClick(treeRow('village'));
  await lsde.waitFor({ selector: '.contextMenu' });
  await lsde.hover({ selector: '.contextMenu .contextMenuLabel', text: 'Batch tasks' });
  await lsde.settle(400);
  await lsde.click({ selector: '.contextMenu .contextMenuLabel', text: 'Translate' });
  await lsde.waitFor({ selector: '.modalFrame' });
  const open = await lsde.evaluate<boolean>("document.querySelector('.confirmTaskRules')?.classList.contains('isOpen') ?? false");
  if (!open) await lsde.click({ selector: '.confirmTaskRules .collapsibleHeader' });
  await lsde.settle(400);
}

/** Lance la traduction de la clé vers le faux fournisseur, et laisse la réponse en route. */
async function runTranslation(lsde: Lsde): Promise<void> {
  provider = await startFakeProvider({
    translations: { 'ja|Mind the sparks on your way out.': '帰り道は火花に気をつけな。' },
    delayMs: 5000,
  });
  await routeTasksToFakeProvider(lsde);
  await openConfirmation(lsde);
  await assertFakeProviderAnswers(lsde);
  await lsde.click({ selector: '.modalFrame .uiButtonPrimary', text: 'Run 1 task(s)' });
  await lsde.waitFor({ selector: `${V} .taskCompare.isWaiting` });
  await lsde.settle(600);
}

async function waitForAnswer(lsde: Lsde): Promise<void> {
  await lsde.waitFor({ selector: `${V} .taskCompare:not(.isWaiting)` });
  await lsde.settle(500);
}

async function refuseAndUnplug(lsde: Lsde): Promise<void> {
  await lsde.click({ selector: `${V} .uiButton`, text: 'Refuse', closest: '.uiButton' });
  await lsde.settle(400);
  await restoreTaskProvider(lsde);
  const sent = provider?.completions() ?? 0;
  await provider?.close();
  provider = null;
  if (sent !== 1) throw new Error(`Le faux fournisseur a reçu ${String(sent)} demande(s), une seule était attendue.`);
}

export const TRANSLATE_WITH_LLM_SHOTS: readonly Shot[] = [
  {
    id: 'menu',
    region: [SPARKLE, { selector: '.contextMenu' }],
    margin: [8, 8, 8, 110],
    prepare: openTaskMenu,
    keepPointer: true,
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [
      { target: SPARKLE, label: '1' },
      { target: { selector: '.contextMenu .contextMenuLabel', text: 'Translate' }, label: '2' },
    ],
  },
  {
    id: 'confirm',
    region: { selector: '.modalFrame' },
    margin: 0,
    prepare: openConfirmation,
    cleanup: cancelConfirmation,
    zones: [
      { target: { selector: '.confirmTaskRow.isIgnored', all: true }, label: '1' },
      { target: { selector: '.confirmTaskRow:not(.isIgnored)' }, label: '2' },
      { target: { selector: '.confirmTaskNote' }, label: '3' },
      { target: { selector: '.confirmTaskSending' }, label: '4' },
      { target: { selector: '.confirmTaskActions .uiButton:not(.uiButtonBare)', all: true }, label: '5' },
    ],
  },
  {
    id: 'batch',
    region: [{ selector: '.modalFrame .modalHeader' }, { selector: '.confirmTaskCount' }],
    margin: [0, 0, 10, 0],
    prepare: openBatchConfirmation,
    cleanup: cancelConfirmation,
    zones: [
      { target: { selector: '.confirmTaskRulesGrid' }, label: '1' },
      { target: { selector: '.confirmTaskRulesRow', text: 'Maximum nesting level', closest: '.confirmTaskRulesRow' }, label: '2' },
      { target: { selector: '.confirmTaskRulesRow', text: 'Exclusion pattern', closest: '.confirmTaskRulesRow' }, label: '3' },
      { target: { selector: '.confirmTaskCount' }, label: '4' },
    ],
  },
  {
    id: 'running',
    region: [treeRow('dialogue'), treeRow('farewell')],
    margin: [4, 0, 4, 0],
    prepare: runTranslation,
    zones: [
      { target: treeRow('farewell'), label: '1' },
      { target: treeRow('village'), label: '2' },
    ],
  },
  {
    id: 'compare',
    region: { selector: `${V} .dialogEditorBlock` },
    margin: 6,
    prepare: waitForAnswer,
    cleanup: refuseAndUnplug,
    zones: [
      { target: { selector: `${V} .compareHead`, nth: 0 }, label: '1' },
      { target: { selector: `${V} .compareHead`, nth: 1 }, label: '2' },
      { target: { selector: `${V} .taskCompareRefine` }, label: '3' },
      { target: { selector: `${V} .taskCompareMeter` }, label: '4' },
      { target: { selector: `${V} .compareActions` }, label: '5' },
    ],
  },
];
