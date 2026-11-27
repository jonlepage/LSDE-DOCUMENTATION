---
title: "History"
description: "Earlier versions of a text, per language: compare, restore all or part of a version."
outline: [2, 3]
verified: "2.9.1"
---

# History

Each text keeps its earlier versions, language by language. They are saved in the project.

## Compare and restore {#compare}

<DocShot id="text-history/compare" alt="Comparison between the current text and an earlier version, Close and Restore buttons" />

<ShotLegend for="text-history/compare">

1. The badge: the language of the text where the caret is, and its number of versions. Each click goes back one version.
2. <Ui i18n="common.close">Close</Ui> leaves the comparison without writing anything.
3. <Ui i18n="common.restore">Restore</Ui> puts back the compared version.

</ShotLegend>

Green shows what the restore would add, red what it would remove. A click on a change discards it: only part of the version is then restored.

| Badge | State |
|---|---|
| Off | <Ui i18n="panel.dialogEditor.historyNone">No earlier version for this text</Ui> |
| `en 3` | The English text has three earlier versions |
| `en 2/3` | The comparison is open on the second one |

## When a version is saved {#when}

- When you leave a modified text: all the typing forms a single version.
- For a change not made from the keyboard (accepted proposal, scene): after one minute without change.
- A text identical to a version already kept is not saved twice.
- A restore also creates a version, which can be undone like the others.

## Settings {#settings}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="panel.projectSettings.sectionHistory">History</Ui>.

<DocShot id="text-history/settings" alt="History section of the project settings" />

<ShotLegend for="text-history/settings">

1. <Ui i18n="historySettings.keep">Keep text history</Ui>: off, nothing more is kept; what exists remains.
2. <Ui i18n="historySettings.maxPerText">Versions per text</Ui>: 20 by default, per key and per language. Lowering this number deletes the oldest ones right away.
3. <Ui i18n="historySettings.weightTitle">Weight</Ui>, and <Ui i18n="historySettings.clearAll">Forget everything</Ui>, which empties the project history without confirmation.

</ShotLegend>

## Related pages {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/pending-changes settings/project-settings" />
