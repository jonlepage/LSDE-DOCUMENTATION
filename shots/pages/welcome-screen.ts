// welcome-screen.ts — les captures de la page « L'écran d'accueil » (docs-v2/fr/getting-started/welcome-screen.md).
//
// Aucun projet ouvert. Le bandeau du haut porte le NOM de la personne connectée et le pied de la liste
// des démonstrations le CHEMIN de son disque : les deux restent hors des régions photographiées.

import type { Shot } from '../capture.ts';

export const WELCOME_SCREEN_SHOTS: readonly Shot[] = [
  {
    id: 'welcome',
    region: { selector: '.welcomeBody' },
    scale: 1,
    zones: [
      { target: { selector: '.welcomeLanguages' }, label: '1' },
      { target: { selector: '.welcomeCard', nth: 0 }, label: '2' },
      { target: { selector: '.welcomeCard', nth: 1 }, label: '3' },
      { target: { selector: '.welcomeCard', nth: 2 }, label: '4' },
      { target: { selector: '.welcomeRecent' }, label: '5' },
      { target: { selector: '.welcomeLinks' }, label: '6' },
    ],
  },
  {
    id: 'demo-projects',
    region: { selector: '.modalFrame' },
    // Le pied de la fenêtre affiche le dossier des démonstrations sur le disque de la personne.
    margin: [0, 0, -34, 0],
    prepare: async (lsde) => {
      await lsde.click({ selector: '.welcomeCard', nth: 2 });
      await lsde.waitFor({ selector: '.demoProjectName' });
    },
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [
      { target: { selector: '.modalFrame input.uiInput' }, label: '1' },
      { target: { selector: '.demoProjectsFilter', all: true }, label: '2' },
      { target: { selector: '.demoProjectBanner', nth: 0 }, label: '3' },
    ],
  },
];
