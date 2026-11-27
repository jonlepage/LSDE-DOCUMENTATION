---
title: "Project file"
description: "What a .lsde contains, saving, safety backups, copy for Git."
outline: [2, 3]
verified: "2.9.1"
---

# Project file

A project fits in one `.lsde` file: keys, texts in every language, properties, scenes, project settings, images and voice takes.

What stays on the machine: preferences (theme, font, layout, language), API keys, the current key and the open tabs.

## File menu {#file-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="project-file/file-menu" alt="File menu" />
</template>

<ShotLegend for="project-file/file-menu">

1. <Ui i18n="menuItem.newProject">New project</Ui> <kbd>Ctrl</kbd> + <kbd>N</kbd>
2. <Ui i18n="menuItem.openProject">Open project…</Ui> <kbd>Ctrl</kbd> + <kbd>O</kbd>
3. <Ui i18n="common.save">Save</Ui> <kbd>Ctrl</kbd> + <kbd>S</kbd>
4. <Ui i18n="menuItem.saveAs">Save as…</Ui> <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>
5. <Ui i18n="menuItem.revealProject">Open the project folder</Ui>
6. <Ui i18n="menuItem.closeProject">Close project</Ui>

</ShotLegend>
</SideBySide>

Saving is atomic: a power cut during the write leaves the old file intact.

## Unsaved changes {#unsaved}

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="project-file/unsaved-changes" alt="Prompt before losing changes" />
</template>

<ShotLegend for="project-file/unsaved-changes">

1. <Ui i18n="common.cancel">Cancel</Ui>: nothing changes. <kbd>Esc</kbd> and the cross do the same.
2. <Ui i18n="modal.confirm.discard">Don't save</Ui>: the changes are lost.
3. <Ui i18n="common.save">Save</Ui>, then continue. A failed save closes nothing.

</ShotLegend>
</SideBySide>

## Safety backups {#backups}

<Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="panel.appSettings.sectionBackup">Backup</Ui>:

| Setting | Effect |
|---|---|
| <Ui i18n="appSettings.backupAutomatic">At a regular interval</Ui> | Copies the project while you work, only if it has changed. |
| <Ui i18n="appSettings.backupRoot">Location</Ui> | The folder for the copies. Without a location, no copy is made. |
| <Ui i18n="appSettings.backupInterval">Interval</Ui> | The time between two copies. |
| <Ui i18n="appSettings.backupKept">Copies kept</Ui> | Beyond this number, the oldest copy is deleted. |
| <Ui i18n="appSettings.backupCaptureNow">Back up now</Ui> | Makes a copy right away. |

::: warning
A safety copy does not save the project: <kbd>Ctrl</kbd> + <kbd>S</kbd> is still required.
:::

## Git {#git}

<Ui i18n="panel.appSettings.sectionGit">Git</Ui> → <Ui i18n="appSettings.projectFolderMirror">Unpacked copy</Ui>: on every save, the project is also written as a folder of files Git can read, one subfolder per project.

::: warning Folder managed by LSDE
Everything that does not belong to the project is deleted from it, except files and folders whose name starts with a dot.
:::

## Double-click {#double-click}

To open a `.lsde` by double-click: <Ui i18n="common.help">Help</Ui> → <Ui i18n="menuItem.windowsIntegration">Windows integration</Ui> → <Ui i18n="menuItem.registerProjectFileAssociation">Associate project files</Ui>.

## Related pages {#related}

<PageCards pages="getting-started/welcome-screen getting-started/v1-projects settings/app-settings translation/localization" />
