---
title: "First project"
description: "Create a project, check its languages, create keys, export the game files."
outline: [2, 3]
verified: "2.9.1"
---

# First project

The steps from the welcome screen to the game files. Nothing is written to the game folder before the export.

## 1. Create the project {#create}

<DocShot id="first-project/new-project" alt="Create a project window" />

<Ui i18n="welcome.card.newProject.title">New project</Ui> on the welcome screen, then:

<Steps>

1. <Ui i18n="modal.newProject.nameLabel">Project name</Ui> <Zone for="first-project/new-project" n="1" />.
2. <Ui i18n="modal.newProject.popularLocales">Start with the most widely used languages</Ui> <Zone for="first-project/new-project" n="2" />: optional.
3. Game technology <Zone for="first-project/new-project" n="3" />: it sets the file format.
4. <Ui i18n="modal.newProject.genresTitle">Project template</Ui> <Zone for="first-project/new-project" n="4" />: the starting settings for the type of game.
5. <Ui i18n="modal.newProject.variantTitle">Text format</Ui> <Zone for="first-project/new-project" n="5" />, if the technology offers several.
6. <Ui i18n="common.create">Create</Ui> <Zone for="first-project/new-project" n="6" />.

</Steps>

The project receives the two working languages of the welcome screen. Language no. 1 becomes the main language.

## 2. Check the languages {#languages}

<DocShot id="first-project/languages" alt="Project languages in the Localization panel" />

<Ui i18n="panel.localization.title">Localization</Ui> panel:

1. <Ui i18n="panel.localization.referenceLocale">Main language</Ui> <Zone for="first-project/languages" n="1" />: the language you translate from.
2. <Ui i18n="panel.localization.addLocale">Install a language</Ui> <Zone for="first-project/languages" n="2" />.
3. Project languages <Zone for="first-project/languages" n="3" />: drag to reorder. The order is the order of the rows in the editor.

## 3. Create the keys {#keys}

[Keys tree](/en/writing/keys-tree) → <Ui i18n="common.newKey">New key…</Ui>. A path such as `menu.options.audio` creates the missing folders.

::: warning Name before you create
The game code calls the key by its path. See [Key naming](/en/writing/key-naming).
:::

## 4. Write {#write}

Select a key: the [dialog editor](/en/writing/dialog-editor) shows one row per language.

## 5. Export {#export}

<DocShot id="first-project/export" alt="Namespace, files per language and export" />

1. For each namespace <Zone for="first-project/export" n="1" />, fill in the file path of each language <Zone for="first-project/export" n="2" />.
2. <Ui i18n="panel.localization.export">Export files</Ui> <Zone for="first-project/export" n="3" />.

The game already has files? <Ui i18n="panel.localization.smartImport">Smart import</Ui> reads them. See [Localization](/en/translation/localization).

## 6. Save {#save}

<kbd>Ctrl</kbd> + <kbd>S</kbd>. The first save asks where to store the `.lsde`. See [Project file](/en/getting-started/project-file).

## Related pages {#related}

<PageCards pages="writing/keys-tree writing/key-naming writing/dialog-editor translation/localization" />
