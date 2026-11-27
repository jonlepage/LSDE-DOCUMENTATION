// installation.ts — les captures de la page « Installer et mettre à jour » (docs-v2/fr/getting-started/installation.md).
//
// L'écran interroge le vrai dépôt des publications : il montre la dernière version publiée au moment
// de la capture.

import type { Shot } from '../capture.ts';

export const INSTALLATION_SHOTS: readonly Shot[] = [
  {
    id: 'update-screen',
    region: { selector: '.modalFrame' },
    prepare: async (lsde) => {
      // Échap ne ferme pas cet écran : on passe par son bouton « Later ».
      if (await lsde.evaluate<boolean>('!!document.querySelector(".modalFrame")')) await lsde.click({ selector: '.modalFrame button', text: 'Later' });
      await lsde.click({ text: 'Help' });
      await lsde.click({ selector: '.contextMenu .contextMenuLabel', text: 'Check for updates' });
      await lsde.waitFor({ selector: '.updateReleaseList .collapsible' });
      await lsde.settle(800);
    },
    cleanup: (lsde) => lsde.click({ selector: '.modalFrame button', text: 'Later' }),
    zones: [
      { target: { selector: '.updateHeader' }, label: '1' },
      { target: { selector: '.updateReleaseList .collapsible', nth: 0 }, label: '2' },
      { target: { selector: '.modalFrame label.uiField', all: true }, label: '3' },
    ],
  },
];
