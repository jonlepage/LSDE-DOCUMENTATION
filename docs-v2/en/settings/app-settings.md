---
title: "App settings"
description: "Machine settings, shared by every project, section by section, and configuration transfer."
outline: [2, 3]
verified: "2.9.1"
---

# App settings

The settings that follow the person, on this machine, never in a `.lsde`. They touch no project data.

<DocShot id="app-settings/screen" alt="App settings screen: the list of sections" />

<ShotLegend for="app-settings/screen">

1. The sections. The last one opened is remembered from one session to the next.

</ShotLegend>

## Sections {#sections}

| Section | Content | Page |
|---|---|---|
| <Ui i18n="panel.appSettings.sectionGeneral">General</Ui> | Compaction, message duration, footer counters, MCP bridge, hiding the LLMs | [MCP](/en/ai/mcp#settings) |
| <Ui i18n="common.appearance">Appearance</Ui> | Theme, colors, density | [Workspace](/en/getting-started/workspace) |
| <Ui i18n="panel.appSettings.sectionTypography">Typography</Ui> | Fonts, sizes, weights, line spacing | |
| <Ui i18n="common.languages">Languages</Ui> | The two working languages; no. 1 is the interface language, <kbd>F1</kbd> swaps them | [First project](/en/getting-started/first-project) |
| <Ui i18n="panel.appSettings.sectionExternalEditor">External editor</Ui> | Software opened from the scanner | [Code scanner](/en/translation/code-scan) |
| <Ui i18n="feature.codeScan">Code scanner</Ui> | Scan limits | [Code scanner](/en/translation/code-scan) |
| <Ui i18n="panel.appSettings.sectionProviders">AI providers</Ui> | API keys, models, default LLM | [LLM providers](/en/ai/llm-providers) |
| <Ui i18n="common.aiTasks">AI tasks</Ui> | Instructions, system message | [LLM tasks](/en/ai/llm-tasks) |
| <Ui i18n="panel.appSettings.sectionSpelling">Spelling</Ui> | Checked languages, accepted words | |
| <Ui i18n="panel.appSettings.sectionGit">Git</Ui> | Unpacked copy | [Project file](/en/getting-started/project-file#git) |
| <Ui i18n="panel.appSettings.sectionBackup">Backup</Ui> | Backups, configuration transfer | [Project file](/en/getting-started/project-file) |

## Transfer {#transfer}

<Ui i18n="panel.appSettings.sectionBackup">Backup</Ui> → <Ui i18n="appSettings.configurationTransfer">Application configuration</Ui> writes the settings to a JSON file, readable and editable.

- One checkbox per topic: what is not checked is not touched, on export as on import.
- API keys stay in the machine's credential vault.
- The import also accepts the file exported by V1.

## Related pages {#related}

<PageCards pages="settings/project-settings ai/llm-providers getting-started/workspace getting-started/project-file settings/event-log" />
