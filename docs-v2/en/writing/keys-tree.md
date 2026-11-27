---
title: "Keys tree"
description: "Create, rename, move and filter the project's keys."
outline: [2, 3]
verified: "2.9.1"
---

# Keys tree

The tree arranges the project's texts in folders.

- A **key** is a text, designated by a dotted path: `menu.options.audio`.
- The segments before the last one are **folders**. Those at the first level are the **namespaces**.

<DocShot id="keys-tree/in-window" dim alt="LSDE window, keys tree on the left" />

## The panel {#anatomy}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/overview" alt="Keys tree panel, eleven numbered zones" />
</template>

<ShotLegend for="keys-tree/overview">

1. <Ui i18n="panel.keysTree.filters" icon="FILTER">Filters</Ui>
2. <Ui i18n="panel.keysTree.flatPaths" icon="FLAT_LIST">Show full paths, without folders</Ui>
3. <Ui i18n="common.newKey" icon="KEY_STANDING">New key…</Ui>
4. <Ui i18n="panel.keysTree.newFolder" icon="FOLDER_COMPACT">New folder…</Ui>
5. <Ui i18n="panel.keysTree.collapseAll" icon="COLLAPSE_ALL">Collapse around the selection</Ui>. A right-click collapses the whole tree.
6. The search field.
7. <Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">Search inside key texts, not their names</Ui>
8. <Ui i18n="common.matchCase" icon="MATCH_CASE">Match case</Ui> and <Ui i18n="common.regularExpression" icon="USE_REGEX">Regular expression</Ui>
9. The star marks a namespace.
10. The green check mark: the translation is approved in every language. See [Approval](/en/translation/translation-status).
11. The selected key.

</ShotLegend>
</SideBySide>

The toolbar appears only when the pointer is over the panel.

## Create a key or a folder {#create}

<DocShot id="keys-tree/create-key" alt="New key window" />

<Steps>

1. <Ui i18n="common.newKey" icon="KEY_STANDING">New key…</Ui>, or right-click a row. The window starts from the selected row.
2. <Ui i18n="common.key">Key</Ui> or <Ui i18n="common.folder">Folder</Ui> <Zone for="keys-tree/create-key" n="1" />.
3. <Ui i18n="modal.newKey.domain">Domain</Ui> <Zone for="keys-tree/create-key" n="2" />: the namespace that receives the key.
4. <Ui i18n="modal.newKey.path">Structure path</Ui> <Zone for="keys-tree/create-key" n="3" />. Missing folders are created.
5. <Ui i18n="common.create">Create</Ui> <Zone for="keys-tree/create-key" n="5" /> or <kbd>Enter</kbd>.

</Steps>

<Ui i18n="modal.newKey.keepOpen">Keep going</Ui> <Zone for="keys-tree/create-key" n="4" /> keeps the window open to create several keys in a row. The rules for a path are in [Key naming](/en/writing/key-naming).

### Templates {#templates}

A path can contain `${name}` variables <Zone for="keys-tree/create-template" n="1" />, with their values separated by commas <Zone for="keys-tree/create-template" n="2" />. One key is created per combination <Zone for="keys-tree/create-template" n="3" />.

<DocShot id="keys-tree/create-template" alt="Template with two variables, four keys to create" />

```text
ui.${screen}.${action}     screen = title,pause     action = open,close

→ ui.title.open   ui.title.close   ui.pause.open   ui.pause.close
```

## Search {#search}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/search" alt="Search by name in the keys tree" />
</template>

The tree keeps the matching rows <Zone for="keys-tree/search" n="1" /> and their parent folders. A matching folder shows its content.

<Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">Search inside key texts, not their names</Ui> searches in every project language.

</SideBySide>

## Filter {#filters}

<SideBySide media="right" width="330px">
<template #media>
<DocShot id="keys-tree/filters" alt="List of keys tree filters" />
</template>

Checked filters combine. A right-click on the funnel <Zone for="keys-tree/filters" n="1" /> turns them all off; a second right-click turns them back on.

</SideBySide>

| Filter | Keys kept |
|---|---|
| <Ui i18n="panel.keysTree.filterMissing" icon="GLOBE">Missing translation</Ui> | A language is empty. The codes of the empty languages appear at the end of the row. |
| <Ui i18n="panel.keysTree.filterTasks" icon="RUNNING">Pending task</Ui> | An LLM task targets them: waiting, running or returned. |
| <Ui i18n="panel.keysTree.filterDeadKeys" icon="KEY_UNUSED">Dead keys</Ui> | The game code does not call them, according to the last [scan](/en/translation/code-scan). |
| <Ui i18n="panel.keysTree.filterOutdated" icon="HISTORY">Outdated translations</Ui> | The main language text has changed since the translation. |
| <Ui i18n="panel.keysTree.filterDivergent" icon="WARNING">Language mismatch</Ui> | The languages do not carry the same tokens. |
| <Ui i18n="panel.keysTree.filterDuplicateNames" icon="BLUEPRINT_NAMING">Duplicate names</Ui> | The last segment exists elsewhere in the tree. |

## Keyboard {#keyboard}

| Key | Effect |
|---|---|
| <kbd>→</kbd> | Expands the folder, then moves into it |
| <kbd>←</kbd> | Collapses the folder, or moves up to the parent |
| <kbd>F2</kbd> | Renames the row |
| <kbd>Del</kbd> | Deletes the selection, after confirmation |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | Copies the key path |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> | Selects the displayed keys, without the folders |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> · <kbd>Ctrl</kbd> + <kbd>Y</kbd> | Undoes or redoes an action on the tree |
| <kbd>Shift</kbd> + click | Selects a range of rows |

## Move {#move}

| Dropped on | The key goes |
|---|---|
| the center of a folder | into that folder, at the end |
| the top or bottom edge of a row | to that place, in the same folder |
| the center of a key | right after it |
| the empty space below the tree | to the root |

If the name already exists at the destination, the moved key is renamed.

## Context menu {#context-menu}

<SideBySide media="left" width="380px">
<template #media>
<DocShot id="keys-tree/context-menu" alt="Context menu of a key" />
</template>

<ShotLegend for="keys-tree/context-menu">

1. <Ui i18n="common.rename">Rename</Ui>. On a folder, renames the path of all its content.
2. <Ui i18n="keyMenu.createVariants">Create contexts…</Ui> See [Contexts](/en/writing/contexts).
3. <Ui i18n="common.copyKey">Copy key</Ui>: copies the full path.
4. <Ui i18n="keyMenu.batchTasks">Batch tasks</Ui>: translate, correct or summarize the selection. See [LLM tasks](/en/ai/llm-tasks).
5. <Ui i18n="common.delete">Delete</Ui>, after confirmation. <kbd>Ctrl</kbd> + <kbd>Z</kbd> undoes it.

</ShotLegend>
</SideBySide>

::: warning Renaming does not touch the game code
The code keeps the old path. The [code scanner](/en/translation/code-scan) shows where a key is called.
:::

## Related pages {#related}

<PageCards pages="writing/key-naming writing/dialog-editor writing/contexts translation/translation-status translation/code-scan ai/llm-tasks" />
