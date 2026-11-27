---
title: "V1 projects"
description: "Open a V1 project: conversion, items not carried over, original file left intact."
outline: [2, 3]
verified: "2.9.1"
---

# V1 projects

A V1 `.lsde` opens like an ordinary project and is converted. The original file is never modified.

## Open {#open}

<Steps>

1. <Ui i18n="menuItem.openProject">Open project…</Ui> or <Ui i18n="welcome.card.loadProject.title">Load a project</Ui>.
2. A message confirms the conversion and lists what was not carried over.
3. <kbd>Ctrl</kbd> + <kbd>S</kbd> asks where to save the new V2 file.

</Steps>

::: warning Minimum version: 1.2
An older file is refused: open it and save it again in V1 first.
:::

## Conversion {#converted}

| V1 | LSDE 2 |
|---|---|
| Keys, texts, tree order | Identical |
| Metadata | [Properties](/en/writing/properties) |
| Text patterns | Decorators |
| Variables | [Cards](/en/writing/variables); their type becomes a category |
| Context groups | [Contexts](/en/writing/contexts) |
| Languages | [Localization](/en/translation/localization) |
| Approvals, dates | [Approval](/en/translation/translation-status) |
| Text history | [History](/en/writing/text-history), without dates: V1 did not keep them |
| Spell checker dictionary | Project dictionary |
| Code scanner | [Code scanner](/en/translation/code-scan) |
| Blueprints, signatures | [Blueprints](/en/scenes/blueprints); signatures become functions |

## Not carried over {#not-converted}

- Voices and their audio files.
- Block templates and generation presets.
- Screenshots attached to a block.
- JavaScript import and export scripts: the project opens with the “Custom format” technology.

## V1 configuration {#configuration}

Typography, the spell checker and LLM accounts are carried over separately. <Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="appSettings.configurationTransfer">Application configuration</Ui> → <Ui i18n="appSettings.configurationImport">Import…</Ui>: choose the file exported by V1.

## Related pages {#related}

<PageCards pages="getting-started/project-file getting-started/welcome-screen settings/app-settings" />
