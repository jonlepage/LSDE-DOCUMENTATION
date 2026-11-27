// key-naming.ts — les captures de la page « Nommer ses clés » (docs-v2/fr/writing/key-naming.md).

import type { Shot } from '../capture.ts';

export const KEY_NAMING_SHOTS: readonly Shot[] = [
  {
    id: 'refused-path',
    region: { selector: '.modalFrame' },
    prepare: async (lsde) => {
      await lsde.mcp('lsde_select_key', { path: 'ui.menu.main.start' });
      await lsde.settle(300);
      await lsde.click({ selector: '.keysTreeCreateKey' });
      await lsde.waitFor({ selector: '.modalFrame .newKeyFieldPath input' });
      await lsde.click({ selector: '.modalFrame .newKeyFieldPath input' });
      await lsde.press('Control+a');
      // Un parent qui est déjà une clé : la règle qui fait perdre un texte à l'export.
      await lsde.type('menu.main.start.subtitle');
      await lsde.waitFor({ selector: '.newKeyError' });
    },
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [
      { target: { selector: '.newKeyFieldPath' }, label: '1' },
      { target: { selector: '.newKeyError' }, label: '2' },
    ],
  },
];
