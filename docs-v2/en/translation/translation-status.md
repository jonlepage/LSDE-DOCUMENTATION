---
title: "Approval"
description: "Approve and freeze a translation, mark an intentionally empty row, spot outdated translations."
outline: [2, 3]
verified: "2.9.1"
---

# Approval

Each row says whether its translation has been approved, and whether it still matches the main language text.

## In the editor {#row}

<DocShot id="translation-status/row" alt="Editor block: the French row approved, three translations marked outdated" />

<ShotLegend for="translation-status/row">

1. <Ui i18n="panel.dialogEditor.approve">Mark this translation as approved</Ui>: the row becomes read-only. A second click reopens it.
2. <Ui i18n="panel.dialogEditor.translationOutdated">The source text changed after this translation</Ui>: the amber clock of an outdated translation.
3. The language code. Its tooltip gives the date of the last change.

</ShotLegend>

## Approval rules {#reset}

- An approval is lifted by any change to the text: typing, accepted task, replacement, import, MCP agent.
- Rewriting exactly the same text does not lift it.
- On an approved row, <Ui i18n="panel.notes.addNote">Add a note</Ui> is still allowed.
- An exporter can write only the approved translations. See [Scene export](/en/scenes/graph-export).

## Intentionally empty row {#empty}

The check mark of an empty row means <Ui i18n="panel.dialogEditor.approveEmpty">Nothing to translate in this language</Ui>: the row no longer counts as a missing translation.

## Outdated translations {#outdated}

The amber clock flags a translation made from a main language text that has changed since.

- Going back to the original text turns it off.
- A correction of case, punctuation or spaces makes nothing outdated.
- The keys tree filters these keys: <Ui i18n="panel.keysTree.filterOutdated">Outdated translations</Ui>.
- When a project is opened for the first time, every translation is considered up to date.

## Related pages {#related}

<PageCards pages="writing/dialog-editor translation/cross-language-checks translation/pending-changes writing/keys-tree scenes/graph-export" />
