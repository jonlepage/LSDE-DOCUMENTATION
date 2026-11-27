---
title: "Scene export"
description: "Exporters: folder, content (languages, audio, scenes, typed keys), triggering, JSON format of the scenes."
outline: [2, 3]
verified: "2.9.1"
---

# Scene export

An exporter writes the game files into a folder: texts, audio, scenes and typed keys. A project can have several, and each system writes into its own subfolder: `localization/`, `voices/`, `blueprints/`.

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="panel.projectSettings.sectionExporters">Exporters</Ui>. <kbd>Ctrl</kbd> + <kbd>E</kbd> runs every ready exporter.

## Exporter {#exporter}

<DocShot id="graph-export/exporter" alt="Exporter card expanded: folder, what goes out, when it goes out, files produced" />

<ShotLegend for="graph-export/exporter">

1. The green check mark shows that the exporter is ready; the checkbox enables it. On the right: move up, move down, duplicate, delete.
2. Destination <Ui i18n="common.folder">Folder</Ui>, in the game repository.
3. <Ui i18n="panel.projectSettings.exporterApprovedOnly">Approved translations only</Ui>: exports only the approved translations.
4. <Ui i18n="panel.projectSettings.exporterBlueprintGraphFiles">Scenes</Ui>: the scene graph; the block expands to show its settings.
5. <Ui i18n="panel.projectSettings.exporterTypedKeys">Typed keys</Ui>: a file of constants, one per key, for the game code.
6. <Ui i18n="common.onEverySave">On every save</Ui>: exports on every project save.
7. <Ui i18n="panel.projectSettings.exporterRunsWithHeaderButton">With the Export button</Ui>: the header button runs this exporter.
8. <Ui i18n="panel.projectSettings.exporterPreview">Files produced</Ui>: what the export will write, before you run it.
9. <Ui i18n="common.export">Export</Ui> writes what is checked, without saving the project. <Ui i18n="common.exportAs">Export as…</Ui> writes into another folder, for a trial run.

</ShotLegend>

The other contents are checked the same way: <Ui i18n="panel.projectSettings.exporterLocalizationFiles">Language files</Ui> ([Localization](/en/translation/localization)), <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles">Audio files</Ui> ([Voice acting](/en/voice/voices)).

## Scene settings {#scenes}

<DocShot id="graph-export/scenes-block" alt="Scenes block expanded: file split, format, naming convention, content, typed interface" width="380px" />

| Setting | Values |
|---|---|
| <Ui i18n="panel.projectSettings.exporterFileMode">File split</Ui> | <Ui i18n="panel.projectSettings.exporterFileModeSingle">A single file</Ui>, <Ui i18n="panel.projectSettings.exporterFileModePerScene">One file per scene</Ui> |
| <Ui i18n="panel.projectSettings.exporterConvention">Naming convention</Ui> | <Ui i18n="panel.projectSettings.exporterConventionAsIs">As is</Ui> keeps the tree paths; the others impose a letter case |
| <Ui i18n="panel.projectSettings.exporterBpContent">Content</Ui> | Line texts, names, block properties, team notes, JSON Schema |
| Files | <Ui i18n="panel.projectSettings.exporterBpTextFiles">Write texts separately</Ui>, <Ui i18n="panel.projectSettings.exporterBpMinified">Minified</Ui> |
| <Ui i18n="panel.projectSettings.exporterBpInterface">Typed interface</Ui> | TypeScript, C#, GDScript, C++ or Luau: the game's compiler checks the scenes it cites |

## Format {#format}

The scene file is a JSON in the `lsde-blueprints` format:

```json
{
  "format": "lsde-blueprints",
  "version": 1,
  "locales": ["en", "fr"],
  "referenceLocale": "en",
  "cards": [{ "id": "var1", "name": "a1", "role": "characters" }],
  "scenes": [{
    "scene": "intro",
    "id": "sc_x1y2z3",
    "start": "DIALOG-001",
    "blocks": [{
      "id": "DIALOG-001",
      "key": "__blueprints__.intro.DIALOG-001",
      "type": "dialog",
      "actors": ["var1"],
      "text": { "en": "Hello.", "fr": "Bonjour." },
      "next": [{ "port": "out", "to": "CHOICE-001", "toPort": "in" }]
    }]
  }]
}
```

| Field | Content |
|---|---|
| `cards` | The cited cards, with their export name and their role |
| `scenes[].id` | The scene identifier, unchanged when the scene is renamed: it is what the code keeps |
| `blocks[]` | Each block: key, type, cast, text per language and `next` exits |

The scene texts also go into the language files, under the `__blueprints__` namespace.

## Related pages {#related}

<PageCards pages="scenes/blueprints translation/localization voice/voices settings/project-settings integration/runtime" />
