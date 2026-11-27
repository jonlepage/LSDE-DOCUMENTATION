---
title: "Notes"
description: "A question or remark placed on a line, outside the exported text, to resolve once settled."
outline: [2, 3]
verified: "2.9.1"
---

# Notes

A note is a question placed on a line, next to the text. It never goes into the game.

## Add a note {#add}

1. Select the passage in a row of the [dialog editor](/en/writing/dialog-editor).
2. Right-click → <Ui i18n="panel.notes.addNote">Add a note</Ui>.
3. Write the question in the <Ui i18n="feature.notes">Notes</Ui> panel.

The note targets the key and the language of the row. It is still allowed on an approved translation.

## In the editor {#editor}

<DocShot id="notes/editor" alt="Editor block with the properties note and a pending note under the header" />

<ShotLegend for="notes/editor">

1. The icon shows that the key carries a note.
2. The key's <Ui i18n="common.note">Note</Ui> property: the lasting context, editable in [Properties](/en/writing/properties).
3. A pending note. A click opens it in the panel.

</ShotLegend>

## Panel {#panel}

<DocShot id="notes/panel" alt="Notes panel with one pending note" />

<ShotLegend for="notes/panel">

1. The number of pending notes.
2. <Ui i18n="panel.notes.showResolved">Show resolved</Ui>
3. The key path. A click selects the key.
4. The age of the note since it was created.
5. The quote: the passage as it was when the note was written.
6. The body of the note, editable in place.
7. <Ui i18n="panel.notes.resolved">Resolved</Ui>: the note leaves the list and the editor.
8. <Ui i18n="panel.notes.remove">Delete this note</Ui>, without confirmation.

</ShotLegend>

- A note follows its key when the key is renamed or moved.
- The reminders in the blocks are set in the settings: <Ui i18n="appSettings.permanentNotesInBlocks">Permanent notes under block headers</Ui> and <Ui i18n="appSettings.transientNotesInBlocks">Working notes under block headers</Ui>.

## Related pages {#related}

<PageCards pages="writing/dialog-editor writing/properties writing/keys-tree settings/app-settings" />
