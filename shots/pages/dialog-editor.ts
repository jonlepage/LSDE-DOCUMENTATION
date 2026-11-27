// dialog-editor.ts — les captures de la page « L'éditeur de dialogue » (docs-v2/fr/writing/dialog-editor.md).

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCell } from '../stage.ts';

/** L'éditeur assez étroit pour rester lisible, sur un dossier de deux répliques. */
async function stage(lsde: Lsde, path = 'dialogue.village.blacksmith'): Promise<void> {
  await loadLayout(lsde, 'WRITE');
  await narrowCell(lsde, '.dialogEditor', 760);
  await lsde.mcp('lsde_select_key', { path });
  await lsde.settle(500);
  // Les outils de l'entête n'apparaissent qu'au survol du panneau.
  await lsde.hover({ selector: '.dialogEditorBlockPath', nth: 0 });
}

const PANEL = { selector: '.dialogEditor', closest: '.dockCell' } as const;
const tool = (titleStart: string) => ({ selector: `.dialogEditorBlock .dialogEditorBlockTool[title^="${titleStart}"]` });

export const DIALOG_EDITOR_SHOTS: readonly Shot[] = [
  {
    id: 'panel',
    region: PANEL,
    maxHeight: 420,
    keepPointer: true,
    prepare: (lsde) => stage(lsde),
    zones: [
      { target: { selector: '.dialogEditorRenderBtn' }, label: '1' },
      { target: { selector: '.dialogEditorVariantFilter' }, label: '2' },
      { target: { selector: '.dialogEditorLocaleChips' }, label: '3' },
      { target: { selector: '.dialogEditorBlock', nth: 0 }, label: '4', pad: 1 },
    ],
  },
  {
    id: 'block',
    region: { selector: '.dialogEditorBlock', nth: 0 },
    margin: [6, 6, 6, 6],
    keepPointer: true,
    // Le dossier sélectionné : « Work on this key » est éteint sur le bloc qui EST la clé courante.
    // La souris sur la première ligne : c'est son survol qui révèle le crochet et ce bouton.
    prepare: async (lsde) => {
      await stage(lsde);
      await lsde.hover({ selector: '.dialogEditorLocaleRow', nth: 0 });
    },
    zones: [
      { target: { selector: '.dialogEditorBlockReveal', nth: 0 }, label: '1' },
      { target: { selector: '.dialogEditorBlock .textHistoryBadge' }, label: '2' },
      { target: tool('Open this block in the block mirror'), label: '3' },
      { target: tool('Keep this block on screen'), label: '4' },
      { target: tool('Summarise'), label: '5' },
      { target: tool('AI tasks'), label: '6' },
      { target: { selector: '.dialogEditorBlockNoteStrip' }, label: '7' },
      { target: { selector: '.dialogEditorLocaleTag', nth: 0 }, label: '8' },
      { target: { selector: '.dialogEditorApprove', nth: 0 }, label: '9' },
    ],
  },
  {
    id: 'text-menu',
    region: [{ selector: '.contextMenu' }, { selector: '.dialogEditorLocaleRow', nth: 0 }],
    margin: 6,
    keepPointer: true,
    prepare: async (lsde) => {
      await stage(lsde, 'dialogue.village.blacksmith.greeting');
      await lsde.rightClick({ selector: '.dialogEditorLocaleRow .textBlockDisplay', nth: 0 });
      await lsde.waitFor({ selector: '.contextMenu' });
    },
    cleanup: (lsde) => lsde.press('Escape'),
    zones: [
      { target: { selector: '.contextMenu .contextMenuLabel', text: 'Add a note' }, label: '1' },
      { target: { selector: '.contextMenu .contextMenuLabel', text: 'AI tasks' }, label: '2' },
    ],
  },
];
