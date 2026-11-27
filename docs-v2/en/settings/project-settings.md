---
title: "Project settings"
description: "Settings saved in the .lsde, section by section, and configuration transfer."
outline: [2, 3]
verified: "2.9.1"
---

# Project settings

The settings that follow the project, saved in the `.lsde`. Personal settings are in the [app settings](/en/settings/app-settings).

<DocShot id="project-settings/screen" alt="Project settings screen: the search and the list of sections" />

<ShotLegend for="project-settings/screen">

1. The search finds a setting by its name, in every section.
2. The sections, described on the page of their system.

</ShotLegend>

## Sections {#sections}

| Section | Content | Page |
|---|---|---|
| <Ui i18n="panel.projectSettings.sectionVariables">Variables</Ui> | Card categories, fields | [Cards](/en/writing/variables) |
| <Ui i18n="panel.projectSettings.sectionDecorators">Decorators</Ui> | Text patterns, colors, cited card | [Dialog editor](/en/writing/dialog-editor) |
| <Ui i18n="feature.properties">Properties</Ui> | Key fields | [Properties](/en/writing/properties) |
| <Ui i18n="feature.blueprints">Blueprints</Ui> | Engine vocabulary, block properties, functions | [Blueprints](/en/scenes/blueprints) |
| <Ui i18n="feature.voices">Voices</Ui> | Character voices, mouths | [Voice acting](/en/voice/voices), [Lip sync](/en/voice/lipsync) |
| <Ui i18n="panel.projectSettings.sectionContexts">Contexts</Ui> | Plurals, genders, ordinals | [Contexts](/en/writing/contexts) |
| <Ui i18n="panel.projectSettings.sectionSuggestions">Suggestions</Ui> | Triggers | [Suggestions](/en/writing/suggestions) |
| <Ui i18n="panel.projectSettings.sectionCustomTasks">Custom tasks</Ui> | The project's LLM tasks | [LLM tasks](/en/ai/llm-tasks#custom) |
| <Ui i18n="feature.codeScan">Code scanner</Ui> | Source folder, expressions | [Code scanner](/en/translation/code-scan) |
| <Ui i18n="panel.projectSettings.sectionExporters">Exporters</Ui> | Export destinations | [Scene export](/en/scenes/graph-export) |
| <Ui i18n="common.dictionary">Dictionary</Ui> | Vocabulary imposed on the texts | |
| <Ui i18n="common.images">Images</Ui> | Quality and size of the screenshots | [Properties](/en/writing/properties) |
| <Ui i18n="panel.projectSettings.sectionHistory">History</Ui> | Versions kept per text | [History](/en/writing/text-history) |

## Transfer {#transfer}

<Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="panel.appSettings.sectionBackup">Backup</Ui> → <Ui i18n="appSettings.projectConfigurationTransfer">Project configuration</Ui> saves a project's settings, without its content, to apply them to another one.

- One checkbox per topic: only the checked topics go out and come back.
- Keys, texts, scenes, takes and images never go out.

## Related pages {#related}

<PageCards pages="settings/app-settings getting-started/project-file writing/variables scenes/graph-export translation/localization" />
