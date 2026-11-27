---
title: "Code scanner"
description: "Scan the game code: key calls, missing keys, unused keys, hardcoded text."
outline: [2, 3]
verified: "2.9.1"
---

# Code scanner

The scanner reads the game's source code with regular expressions and compares it with the project's keys. It never modifies the code. It is part of the Professional, Enterprise and Education plans.

## Settings {#settings}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="feature.codeScan">Code scanner</Ui> → <Ui i18n="codeScanSettings.sourceTitle">Source folder</Ui>:

| Setting | Value |
|---|---|
| <Ui i18n="codeScanSettings.root">Folder path</Ui> | The root of the game code |
| <Ui i18n="codeScanSettings.exclude">Excluded folders</Ui> | `node_modules`, `.git`, `dist` and others, by default |
| <Ui i18n="codeScanSettings.extensions">Scanned extensions</Ui> | To narrow down to the game's languages |

A scan starts one second after each settings change. After a change to the code, <Ui i18n="codeScan.rescan">Rescan now</Ui> reads the disk again.

<DocShot id="code-scan/patterns" alt="Scanner expression editor: the list on the left, the i18next expression on the right" />

<ShotLegend for="code-scan/patterns">

1. The project's expressions. The `I18N` badge looks for keys, `RAW` for hardcoded text; a grayed-out expression is disabled.
2. <Ui i18n="common.regularExpression">Regular expression</Ui>, colored group by group.
3. <Ui i18n="codeScanSettings.reject">Reject when the line</Ui>: discards a match based on its line, comments by default.
4. <Ui i18n="codeScanSettings.groupsTitle">Group assignment</Ui>: which group holds the key, the default text and the namespace. The named groups `?<key>`, `?<value>` and `?<namespace>` describe themselves.
5. <Ui i18n="codeScanSettings.testTitle">Test</Ui>: paste code to try out the expression.

</ShotLegend>

The `+` adds an empty expression or a template: i18next, Godot, C#, Lua, Roblox, JSX.

## References {#references}

<DocShot id="code-scan/references" alt="Scanner panel in references mode: the calls of four keys in one file" />

<ShotLegend for="code-scan/references">

1. The four modes: <Ui i18n="codeScan.modeReferences">References in code</Ui>, <Ui i18n="codeScan.modeMissing">Keys missing from the project</Ui>, <Ui i18n="codeScan.modeOrphans">Keys no code calls</Ui>, <Ui i18n="common.hardcodedText">Hardcoded text</Ui>.
2. The scope: <Ui i18n="codeScan.scopeCurrentKey">Current key and its descendants</Ui>, <Ui i18n="codeScan.scopeWholeProject">Whole project</Ui>.
3. The summary of the last scan, and <Ui i18n="codeScan.rescan">Rescan now</Ui>.
4. The code line and the key found. A click selects the key in the tree.
5. <Ui i18n="codeScan.ignore">Stop showing this</Ui>: discards a false positive.
6. <Ui i18n="codeScan.revealFile">Reveal file</Ui> in the Windows file explorer.

</ShotLegend>

- A call without a namespace, `t('menu.main.start')`, finds the key `ui.menu.main.start`.
- A click on the code line opens the file in the external editor set in the app settings.

## Missing keys {#missing}

<DocShot id="code-scan/missing" alt="Missing keys mode: two keys called by the code, ready to be created under the ui namespace" />

<ShotLegend for="code-scan/missing">

1. <Ui i18n="codeScan.selectAll">Select all</Ui>. Each key also has its own checkbox.
2. <Ui i18n="codeScan.createUnder">Create under</Ui>: the namespace placed in front of the path found in the code.
3. <Ui i18n="codeScan.createSelected">Create 2 key(s)</Ui> creates the selected keys.
4. The path that will be created.

</ShotLegend>

The call's default text, `t('menu.main.credits', 'Credits')`, is written in the main language.

::: warning Compared with the project, not with the game files
If the project is behind the game's translation files, import them again first ([Localization](/en/translation/localization)): otherwise the keys will be created empty.
:::

A key built at runtime, `` t(`${id}.description`) ``, is never offered. Its expression is set in <Ui i18n="codeScanSettings.dynamicKeyTemplate">Keys built at runtime</Ui>.

## Unused keys {#orphans}

The keys the scan found nowhere. The tree's <Ui i18n="panel.keysTree.filterDeadKeys">Dead keys</Ui> filter shows the same list.

- Scene lines, card names and the variants of a called key never appear in it.
- A key called only by a construction at runtime still appears in it: check before deleting.

## Hardcoded text {#hardcoded}

Text displayed without going through a key, such as a `title` attribute. This mode requires an active `RAW` expression. <Ui i18n="codeScanSettings.skipHardcodedText">Hardcoded text to skip</Ui> removes the texts that will never be translated.

## Details {#good-to-know}

- The scan limits (files, size, timeout) are set in the app settings.
- A noisy report is fixed first by narrowing the extensions and the expressions.

## Related pages {#related}

<PageCards pages="translation/localization writing/keys-tree writing/key-naming settings/project-settings ai/mcp" />
