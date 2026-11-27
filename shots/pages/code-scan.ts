// code-scan.ts — les captures de la page « Retrouver les clés dans le code ».
//
// Le scanner lit le faux code source de `fixtures/sample-game` : des appels i18next écrits sans
// l'espace de nom, deux clés absentes du projet, une clé construite à l'exécution, un appel en
// commentaire et du texte en dur dans un composant. Le chemin absolu du dossier n'apparaît sur
// aucune capture : le panneau montre des chemins relatifs, et la carte « Source folder » des
// paramètres reste hors cadre (seul `.csWorkspace`, les expressions, est photographié). La démo est reconstruite à la fin.

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ensureDemo, ensureNoProject } from '../demo.ts';
import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCell } from '../stage.ts';

const SAMPLE_GAME = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../fixtures/sample-game').split(path.sep).join('/');
const SLOT = '.codeScanSlot.virtualListSlot:not(.isDetached)';
const MATCH = `${SLOT} .codeScanMatchRow:not(.isHidden)`;

async function openScanner(lsde: Lsde, selectedKey: string): Promise<void> {
  await lsde.mcp('lsde_update_code_scan_settings', { root: SAMPLE_GAME, extensions: ['ts', 'tsx'] });
  await loadLayout(lsde, 'WRITE');
  await lsde.mcp('lsde_select_key', { path: selectedKey });
  await lsde.click({ selector: '.panelQuickItem[title="Code scanner"]' });
  await lsde.waitFor({ selector: '.codeScanPanel' });
  await narrowCell(lsde, '.codeScanPanel', 820);
  // Le contenu des fichiers n'entre pas dans l'empreinte du balayage : on relit le disque.
  await lsde.click({ selector: '.codeScanIconButton[title="Rescan now"]' });
  await lsde.settle(1500);
}

async function chooseMode(lsde: Lsde, title: string): Promise<void> {
  await lsde.click({ selector: `.codeScanSegment[title="${title}"]` });
  await lsde.settle(600);
}

async function showReferences(lsde: Lsde): Promise<void> {
  await openScanner(lsde, 'ui.menu.main');
  await chooseMode(lsde, 'References in code');
  await lsde.click({ selector: '.codeScanSegment[title="Current key and its descendants"]' });
  await lsde.settle(600);
  // Les gestes d'une ligne n'apparaissent qu'au survol de son entête.
  await lsde.hover({ selector: `${MATCH} .codeScanMatchHeader` });
  await lsde.settle(300);
}

async function showMissing(lsde: Lsde): Promise<void> {
  await chooseMode(lsde, 'Keys missing from the project');
  await lsde.click({ selector: '.codeScanSegment[title="Whole project"]' });
  await lsde.settle(500);
  await lsde.evaluate("(() => { const select = document.querySelector('.codeScanCreateBar select'); select.value = 'ui'; select.dispatchEvent(new Event('change', { bubbles: true })); })()");
  const checked = await lsde.evaluate<boolean>("document.querySelector('.codeScanCreateBar input[type=checkbox]')?.checked ?? false");
  if (!checked) await lsde.click({ selector: '.codeScanCreateBar .uiField', text: 'Select all', closest: '.uiField' });
  await lsde.settle(500);
}

async function showPatterns(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: 'Project settings' });
  await lsde.click({ selector: '.settingsNavItem', text: 'Code scanner' });
  await lsde.click({ selector: '.csPatternRow', text: 'i18next — t(key, default)', closest: '.csPatternRow' });
  await lsde.settle(600);
}

export const CODE_SCAN_SHOTS: readonly Shot[] = [
  {
    id: 'references',
    region: { selector: '.codeScanPanel' },
    maxHeight: 560,
    prepare: showReferences,
    keepPointer: true,
    zones: [
      { target: { selector: '.codeScanModes' }, label: '1' },
      { target: { selector: '.codeScanScopes' }, label: '2' },
      { target: { selector: '.codeScanSummary' }, label: '3' },
      { target: { selector: `${MATCH} .codeScanMatchHeader` }, label: '4' },
      { target: { selector: `${MATCH} .codeScanRowAction[title="Stop showing this"]` }, label: '5' },
      { target: { selector: `${MATCH} .codeScanRowAction[title="Reveal file"]` }, label: '6' },
    ],
  },
  {
    id: 'missing',
    region: { selector: '.codeScanPanel' },
    maxHeight: 420,
    prepare: showMissing,
    zones: [
      { target: { selector: '.codeScanCreateBar .uiField', text: 'Select all', closest: '.uiField' }, label: '1' },
      { target: { selector: '.codeScanCreateLabel, .codeScanCreateBar .uiSelect', all: true }, label: '2' },
      { target: { selector: '.codeScanCreateBar .uiButton' }, label: '3' },
      { target: { selector: `${SLOT} .codeScanGroupLabel` }, label: '4' },
    ],
  },
  {
    id: 'patterns',
    region: { selector: '.csWorkspace' },
    margin: 4,
    prepare: showPatterns,
    cleanup: async (lsde) => {
      await ensureNoProject(lsde);
      await ensureDemo(lsde);
    },
    zones: [
      { target: { selector: '.csPatternList' }, label: '1' },
      { target: { selector: '.csWorkspace .uiRegexField', nth: 0 }, label: '2' },
      { target: { selector: '.csWorkspace .uiRegexField', nth: 1 }, label: '3' },
      { target: { selector: '.csWorkspace .settingsControl .uiNotice' }, label: '4' },
      { target: { selector: '.csWorkspace .collapsibleTitle', text: 'Test' }, label: '5' },
    ],
  },
];
