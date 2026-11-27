// graph-export.ts — les captures de la page « Exporter les scènes vers le jeu ».
//
// L'exportateur de la capture pointe vers un dossier GÉNÉRIQUE (`D:/MyGame/…`) : aucun chemin de ce
// poste ne doit paraître à l'écran. Rien n'est exporté pendant la capture ; l'exportateur est retiré
// ensuite, pour que les autres pages ne le montrent pas.

import type { Shot } from '../capture.ts';
import type { Lsde } from '../lsde.ts';
import { loadLayout, narrowCellFromLeft } from '../stage.ts';

async function ensureExporter(lsde: Lsde): Promise<void> {
  const listing = await lsde.mcp<{ exporters: { id: string; label: string }[] }>('lsde_list_project_exporters', {});
  for (const exporter of listing.exporters) await lsde.mcp('lsde_delete_project_exporters', { exporterIds: [exporter.id] });
  await lsde.mcp('lsde_create_project_exporters', {
    exporters: [{
      label: 'Game build',
      destinationFolderPath: 'D:/MyGame/Assets/Dialogue',
      isEnabled: true,
      exportsLocalizationFiles: true,
      exportsBlueprintGraphFiles: true,
      exportsTypedKeyFiles: true,
      typedKeys: { languages: ['typescript'] },
    }],
  });
}

export const GRAPH_EXPORT_SHOTS: readonly Shot[] = [
  {
    id: 'exporter',
    region: { selector: '.exportersList .collapsible', nth: 0 },
    margin: 6,
    prepare: async (lsde) => {
      await ensureExporter(lsde);
      await loadLayout(lsde, 'SETTINGS');
      await lsde.click({ selector: '.dockTab', text: 'Project settings' });
      await lsde.settle(300);
      await narrowCellFromLeft(lsde, '.settingsNav', 1000);
      await lsde.click({ selector: '.settingsNavItem', text: 'Exporters' });
      await lsde.settle(400);
      // Une carte qu'on vient de créer s'ouvre d'elle-même : on ne la déplie que si elle est fermée.
      const isOpen = await lsde.evaluate<boolean>("(() => { const body = document.querySelector('.exportersList .collapsible .collapsibleBody'); return !!body && body.getBoundingClientRect().height > 0; })()");
      if (!isOpen) await lsde.click({ selector: '.exportersList .collapsibleTitle', text: 'Game build' });
      await lsde.settle(500);
    },
    zones: [
      { target: { selector: '.exportersList .collapsibleHeader', nth: 0 }, label: '1' },
      { target: { selector: '.exportersList', text: 'Folder' }, label: '2' },
      { target: { selector: '.exportersList', text: 'Approved translations only' }, label: '3' },
      { target: { selector: '.exportersList', text: 'Scenes', closest: '.collapsible' }, label: '4' },
      { target: { selector: '.exportersList', text: 'Typed keys', closest: '.collapsible' }, label: '5' },
      { target: { selector: '.exportersList', text: 'On every save' }, label: '6' },
      { target: { selector: '.exportersList', text: 'With the Export button' }, label: '7' },
      { target: { selector: '.exportersList', text: 'Files produced' }, label: '8' },
      { target: { selector: '.exportersList .uiButton', text: 'Export', closest: '.uiButton' }, label: '9' },
    ],
  },
  {
    id: 'scenes-block',
    region: { selector: '.exportersList', text: 'Scenes', closest: '.collapsible' },
    margin: 6,
    prepare: async (lsde) => {
      await lsde.click({ selector: '.exportersList', text: 'Scenes' });
      await lsde.settle(500);
    },
    cleanup: async (lsde) => {
      const listing = await lsde.mcp<{ exporters: { id: string }[] }>('lsde_list_project_exporters', {});
      for (const exporter of listing.exporters) await lsde.mcp('lsde_delete_project_exporters', { exporterIds: [exporter.id] });
    },
  },
];
