// lipsync.ts — les captures de la page « La synchronisation labiale ».
//
// La synchronisation se calcule sur une prise retenue. Elle vient des mêmes étapes que la page des
// voix (voices.ts) : faux serveur de voix local, une voix pour un personnage, une prise générée. Le
// son est synthétique, donc les syllabes trouvées ne disent rien de la qualité du moteur ; elles
// montrent l'écran. Tout est défait à la fin.

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCellFromLeft } from '../stage.ts';
import { giveCharacterAVoice, recordATake, unplugAndRebuild } from './voices.ts';

const MOUTHS_CARD = { selector: '.collapsibleTitle', text: 'Mouths', closest: '.collapsible' };

async function openLipSync(lsde: Lsde): Promise<void> {
  await giveCharacterAVoice(lsde);
  await recordATake(lsde);
  await lsde.click({ selector: '.dockTab', text: 'Lip sync' });
  await lsde.waitFor({ selector: '.lipsyncRow' });
  const calibrationOpen = await lsde.evaluate<boolean>("document.querySelector('.lipsyncCalibration')?.classList.contains('isOpen') ?? false");
  if (calibrationOpen) await lsde.click({ selector: '.lipsyncCalibration > .collapsibleHeader' });
  await lsde.settle(1200);
}

async function aimSyllable(lsde: Lsde): Promise<void> {
  await lsde.click({ selector: '.lipsyncRow .lipsyncRowText', text: 'hot' });
  await lsde.settle(500);
}

async function openMouths(lsde: Lsde): Promise<void> {
  await loadLayout(lsde, 'SETTINGS');
  await lsde.click({ selector: '.dockTab', text: 'Project settings' });
  await lsde.click({ selector: '.settingsNavItem', text: 'Voices' });
  await narrowCellFromLeft(lsde, '.settingsNav', 1000);
  await lsde.settle(400);
  const open = await lsde.evaluate<boolean>("[...document.querySelectorAll('.collapsible')].find((c) => c.querySelector(':scope > .collapsibleHeader .collapsibleTitle')?.textContent.trim() === 'Mouths')?.classList.contains('isOpen') ?? false");
  if (!open) await lsde.click({ selector: '.collapsibleTitle', text: 'Mouths' });
  await lsde.settle(600);
}

export const LIPSYNC_SHOTS: readonly Shot[] = [
  {
    id: 'panel',
    region: [{ selector: '.lipsyncHeader' }, { selector: '.lipsyncTransport' }],
    margin: 4,
    prepare: openLipSync,
    zones: [
      { target: { selector: '.lipsyncHeaderField', nth: 0 }, label: '1' },
      { target: { selector: '.lipsyncHeaderField.isEngine' }, label: '2' },
      { target: { selector: '.lipsyncStage' }, label: '3' },
      { target: { selector: '.lipsyncTimeline' }, label: '4' },
      { target: { selector: '.lipsyncTransport' }, label: '5' },
    ],
  },
  {
    id: 'syllables',
    region: { selector: '.lipsyncInspectorSection' },
    margin: 4,
    maxHeight: 300,
    prepare: aimSyllable,
    zones: [
      { target: { selector: '.lipsyncRow.isAimed .lipsyncRowLine' }, label: '1' },
      { target: { selector: '.lipsyncRow.isAimed .lipsyncCorrectionCluster .uiButton', all: true }, label: '2' },
      { target: { selector: '.lipsyncRow.isAimed .lipsyncCorrectionCluster .uiCombo' }, label: '3' },
    ],
  },
  {
    id: 'mouths',
    region: MOUTHS_CARD,
    margin: 4,
    maxHeight: 520,
    prepare: openMouths,
    cleanup: unplugAndRebuild,
    zones: [
      // Le libellé ET la liste : un numéro posé à gauche de la liste seule couvrait son libellé.
      { target: { selector: '.mouthsToolbar:not(.isLook) > .mouthsLabel, .mouthsToolbar:not(.isLook) > .uiSelect', all: true }, label: '1' },
      { target: { selector: '.mouthsToolbar.isLook' }, label: '2' },
      { target: { selector: '.mouthsToolbar:not(.isLook) .uiButton', all: true }, label: '3' },
      { target: { selector: '.mouthsCell', nth: 2 }, label: '4' },
    ],
  },
];
