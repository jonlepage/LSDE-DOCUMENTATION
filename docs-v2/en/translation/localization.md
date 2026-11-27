---
title: "Localization"
description: "The game's translation files: technology, smart import, paths per namespace and language, format, export."
outline: [2, 3]
verified: "2.9.1"
---

# Localization

The <Ui i18n="panel.localization.title">Localization</Ui> panel reads the game's translation files on import and rewrites them on export. Each namespace has one file per language.

## Technology and import {#import}

<DocShot id="localization/hero" alt="Top of the Localization panel: technology, format, documentation and smart import" />

<ShotLegend for="localization/hero">

1. The game technology: i18next, Unity, Godot, Unreal Engine, RPG Maker, GameMaker, Roblox, SugarCube 2…
2. The format of this technology (CSV, XLIFF, JSON…), when it has several.
3. The documentation of the chosen technology.
4. <Ui i18n="panel.localization.smartImport">Smart import</Ui>: choose the folder of the translation files.
5. <Ui i18n="panel.localization.advanced">Advanced options</Ui>: the path pattern and the file format.

</ShotLegend>

Before writing anything, the import shows the keys, languages and namespaces it found.

::: warning Import replaces
<Ui i18n="panel.localization.importReplace">Replace and import</Ui> replaces every key in the project. The screen first lists the keys that will disappear and those that will lose their properties.
:::

## Paths and export {#export}

<DocShot id="first-project/export" alt="A namespace, one file path per language, and the Export files button" />

<ShotLegend for="first-project/export">

1. A namespace, with the number of assigned files.
2. One path per language. <Ui i18n="panel.localization.pathPlaceholder">No file</Ui>: this language will not be written. A right-click clears the path.
3. <Ui i18n="panel.localization.export">Export files</Ui> writes each file to its path.

</ShotLegend>

| Action | Effect |
|---|---|
| <Ui i18n="panel.localization.fillAll">Fill every namespace path from one folder</Ui> | Fills in every path from the pattern, without writing anything. |
| <Ui i18n="common.exportAs">Export as…</Ui> | Writes the same files into another folder, without changing the paths. |

Two files that would write to the same place block the export.

## Format {#format}

<Ui i18n="panel.localization.advanced">Advanced options</Ui> sets the format for this project:

| Setting | Values |
|---|---|
| Path pattern | with the `{locale}` and `{namespace}` tokens |
| <Ui i18n="panel.localization.flag.keyNesting">Key structure</Ui> | nested objects or dotted keys |
| File | <Ui i18n="panel.localization.flag.jsonIndentation">Indentation</Ui>, <Ui i18n="panel.localization.flag.lineEnding">EOL</Ui>, <Ui i18n="panel.localization.flag.finalNewline">Final newline</Ui>, <Ui i18n="panel.localization.flag.byteOrderMark">BOM (UTF-8)</Ui> |
| Content | <Ui i18n="panel.localization.flag.writeKeysWithoutTranslation">Write untranslated keys</Ui>, <Ui i18n="panel.localization.flag.sortKeysAlphabetically">Sort keys</Ui> |

A preview shows side by side <Ui i18n="panel.localization.previewWrites">What LSDE will write</Ui> and <Ui i18n="panel.localization.previewReads">What it understands from it</Ui>, on a project file or on a pasted file.

## Details {#good-to-know}

- Scene texts go out under the `__blueprints__` namespace.
- For several destinations, or for approved translations only, use an exporter: [Scene export](/en/scenes/graph-export).

## Related pages {#related}

<PageCards pages="getting-started/first-project writing/key-naming scenes/graph-export translation/translation-status integration/unity" />
