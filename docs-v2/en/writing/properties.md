---
title: "Properties"
description: "Fields of a key or a folder: description, note, icon, color, screenshots, project fields."
outline: [2, 3]
verified: "2.10.0"
---

# Properties

The panel shows the fields of the selected key and of its parent folders, one card per level. A value set on a folder is not inherited.

## Lineage {#lineage}

<DocShot id="properties/lineage" alt="Properties panel: the card of a key and the card of its parent folder" />

<ShotLegend for="properties/lineage">

1. <Ui i18n="panel.properties.recursionLimit">Recursion limit</Ui>: the number of parents shown. `0` goes up to the root.
2. The card of the selected key.
3. <Ui i18n="panel.properties.edit">Edit</Ui> switches the card to editing.
4. The card of a parent folder. A click on its path shows the lineage of that folder.
5. <Ui i18n="panel.properties.noValues">No property set</Ui>: no field filled in at this level.

</ShotLegend>

Outside editing, a card shows only its filled fields.

## Editing {#edit}

<DocShot id="properties/edit-mode" alt="Card of a key in editing, all its fields visible" />

<ShotLegend for="properties/edit-mode">

1. <Ui i18n="panel.properties.done">Done</Ui> leaves editing. Only one card is in editing at a time.
2. <Ui i18n="common.aiTasks">AI tasks</Ui>: correct, rewrite or translate a long field. See [LLM tasks](/en/ai/llm-tasks).
3. The key's icon in the tree.
4. <Ui i18n="gallery.import">Import images</Ui>, or drag and drop them, or paste them with <kbd>Ctrl</kbd> + <kbd>V</kbd>.
5. <Ui i18n="panel.properties.summaryRun">Summarise</Ui>: the active LLM writes the summary of the text. See [Summaries](/en/writing/key-summary).
6. <Ui i18n="panel.properties.newFieldPlaceholder">+ new field…</Ui>: type a name then <kbd>Enter</kbd> to add a field to the project.

</ShotLegend>

## LSDE fields {#builtin}

| Field | Type | Effect |
|---|---|---|
| <Ui i18n="common.description">Description</Ui> | Long text | |
| Note | Long text | |
| <Ui i18n="metaField.index">Index</Ui> | Number | |
| <Ui i18n="common.icon">Icon</Ui> | 16 icons | Replaces the row's icon in the tree |
| <Ui i18n="common.color">Colour</Ui> | Color | Tints the row's icon |
| <Ui i18n="metaField.captures">Screenshots</Ui> | Images | |
| <Ui i18n="metaField.sequence">Sequence</Ui> | Checkbox, folders | The folder is exported as an array if its children are `0`, `1`, `2`… without gaps. Checked when a list is imported. |
| <Ui i18n="metaField.summary">Summary</Ui> | Long text | See [Summaries](/en/writing/key-summary) |
| <Ui i18n="metaField.voiceContext">Voice context</Ui> | Checkbox, folders | The takes of the folder's keys send the texts spoken just before. See [Voice context](/en/voice/voices#voice-context). |

## Project fields {#project-fields}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="feature.properties">Properties</Ui>.

| | LSDE fields | Added fields |
|---|---|---|
| Rename | yes | yes |
| Hide | yes | yes |
| Delete | no | yes |
| Type, scope | fixed | text, long text, number, flag, icon, color; keys, folders or both |

- A field's identifier is derived from its name at creation, then never changes.
- A hidden field keeps its values.
- An unchecked flag writes no value into the project.

## Related pages {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-summary settings/project-settings translation/localization" />
