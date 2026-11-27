// workspace.ts — les captures de la page « L'espace de travail » (docs-v2/fr/getting-started/workspace.md).

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';

const menuItem = (text: string) => ({ selector: '.contextMenu .contextMenuLabel', text });
/** La cellule de l'éditeur de dialogue, la deuxième de la disposition WRITE. */
const EDITOR_TABS = { selector: '.dockTabs', nth: 1 } as const;

/** Toutes les captures partent de la disposition WRITE. */
async function writeLayout(lsde: Lsde): Promise<void> {
  await lsde.click({ selector: '.layoutQuickItem[title="WRITE"]' });
  await lsde.settle(500);
}

export const WORKSPACE_SHOTS: readonly Shot[] = [
  {
    id: 'window',
    region: 'window',
    scale: 1,
    prepare: writeLayout,
    zones: [
      { target: { selector: '.titleBarMenus' }, label: '1' },
      { target: { selector: '.titleBarDirty' }, label: '2' },
      { target: { selector: '.layoutQuickBar' }, label: '3' },
      { target: { selector: '.panelQuickItem:not(.panelQuickExport)', all: true }, label: '4' },
      { target: EDITOR_TABS, label: '5' },
      { target: { selector: '.statusBar' }, label: '6' },
    ],
  },
  {
    id: 'tab-bar',
    // Les trois boutons du bout de la barre d'onglets : la barre entière traverse la cellule.
    region: { selector: '.dockTabsMenu', nth: 1 },
    margin: [8, 8, 8, 64],
    keepPointer: true,
    prepare: async (lsde) => {
      await writeLayout(lsde);
      await lsde.hover({ selector: '.dockTab', nth: 1 });
    },
    zones: [
      { target: { selector: '.dockTabsDetach', nth: 1 }, label: '1' },
      { target: { selector: '.dockTabsFullFrame', nth: 1 }, label: '2' },
      { target: { selector: '.dockTabsMenu', nth: 1 }, label: '3' },
    ],
  },
  {
    id: 'system-menu',
    region: [{ selector: '.contextMenu' }, { selector: '.dockTabsMenu', nth: 1 }],
    margin: 8,
    keepPointer: true,
    prepare: async (lsde) => {
      await writeLayout(lsde);
      await lsde.click({ selector: '.dockTabsMenu', nth: 1 });
      await lsde.waitFor({ selector: '.contextMenu' });
    },
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [
      { target: menuItem('Help with Dialog editor'), label: '1' },
      { target: menuItem('Documentation'), label: '2' },
      { target: menuItem('Panels'), label: '3' },
    ],
  },
  {
    id: 'layouts-menu',
    region: [{ selector: '.contextMenu' }, { selector: '.layoutQuickBar' }],
    margin: 8,
    keepPointer: true,
    prepare: async (lsde) => {
      await writeLayout(lsde);
      await lsde.click({ selector: '.layoutQuickMenu' });
      await lsde.waitFor({ selector: '.contextMenu' });
    },
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [
      { target: menuItem('New layout'), label: '1' },
      { target: menuItem('Load a layout'), label: '2' },
      { target: menuItem('Compact display'), label: '3' },
      { target: menuItem('Lock the order'), label: '4' },
      { target: menuItem('Restore the original layout'), label: '5' },
    ],
  },
  {
    id: 'view-menu',
    region: [{ selector: '.contextMenu' }, { text: 'View' }],
    margin: 8,
    keepPointer: true,
    prepare: async (lsde) => {
      await writeLayout(lsde);
      await lsde.click({ text: 'View' });
      await lsde.waitFor({ selector: '.contextMenu' });
    },
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [
      { target: menuItem('Panels'), label: '1' },
      { target: menuItem('Focus mode'), label: '2' },
      { target: menuItem('Theme'), label: '3' },
      { target: menuItem('Layouts'), label: '4' },
    ],
  },
];
