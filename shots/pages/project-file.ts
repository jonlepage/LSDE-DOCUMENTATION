// project-file.ts — les captures de la page « Le fichier projet » (docs-v2/fr/getting-started/project-file.md).

import type { Shot } from '../capture.ts';

const menuItem = (text: string) => ({ selector: '.contextMenu .contextMenuLabel', text });

export const PROJECT_FILE_SHOTS: readonly Shot[] = [
  {
    id: 'file-menu',
    region: [{ selector: '.contextMenu' }, { text: 'File' }],
    margin: [2, 8, 8, 2],
    keepPointer: true,
    prepare: async (lsde) => {
      await lsde.click({ text: 'File' });
      await lsde.waitFor({ selector: '.contextMenu' });
    },
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [
      { target: menuItem('New project'), label: '1' },
      { target: menuItem('Open project…'), label: '2' },
      { target: menuItem('Save'), label: '3' },
      { target: menuItem('Save as…'), label: '4' },
      { target: menuItem('Open the project folder'), label: '5' },
      { target: menuItem('Close project'), label: '6' },
    ],
  },
  {
    id: 'unsaved-changes',
    region: { selector: '.modalFrame' },
    prepare: async (lsde) => {
      await lsde.click({ text: 'File' });
      await lsde.click({ text: 'Close project' });
      await lsde.waitFor({ selector: '.modalFrame button' });
    },
    cleanup: (lsde) => lsde.click({ selector: '.modalFrame button', text: 'Cancel' }),
    zones: [
      { target: { selector: '.modalFrame button', text: 'Cancel' }, label: '1' },
      { target: { selector: '.modalFrame button', text: "Don't save" }, label: '2' },
      { target: { selector: '.modalFrame button', text: 'Save' }, label: '3' },
    ],
  },
];
