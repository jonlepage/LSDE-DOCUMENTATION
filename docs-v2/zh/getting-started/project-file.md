---
title: "项目文件"
description: ".lsde 文件的内容、保存、安全备份、供 Git 使用的副本。"
outline: [2, 3]
verified: "2.9.1"
---

# 项目文件

一个项目保存在一个 `.lsde` 文件中：键、所有语言的文本、属性、场景、项目设置、图片和配音录音。

留在本机上的内容：偏好设置（主题、字体、布局、语言）、API 密钥、当前键和已打开的标签页。

## 文件菜单 {#file-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="project-file/file-menu" alt="文件菜单" />
</template>

<ShotLegend for="project-file/file-menu">

1. <Ui i18n="menuItem.newProject" en="New project">新建项目</Ui> <kbd>Ctrl</kbd> + <kbd>N</kbd>
2. <Ui i18n="menuItem.openProject" en="Open project…">打开项目…</Ui> <kbd>Ctrl</kbd> + <kbd>O</kbd>
3. <Ui i18n="common.save" en="Save">保存</Ui> <kbd>Ctrl</kbd> + <kbd>S</kbd>
4. <Ui i18n="menuItem.saveAs" en="Save as…">另存为…</Ui> <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>
5. <Ui i18n="menuItem.revealProject" en="Open the project folder">打开项目所在位置</Ui>
6. <Ui i18n="menuItem.closeProject" en="Close project">关闭项目</Ui>

</ShotLegend>
</SideBySide>

保存是原子操作：写入过程中发生中断，旧文件仍保持完好。

## 未保存的修改 {#unsaved}

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="project-file/unsaved-changes" alt="丢失修改之前的确认提示" />
</template>

<ShotLegend for="project-file/unsaved-changes">

1. <Ui i18n="common.cancel" en="Cancel">取消</Ui>：什么都不会改变。<kbd>Esc</kbd> 和叉号的作用相同。
2. <Ui i18n="modal.confirm.discard" en="Don't save">不保存</Ui>：修改将丢失。
3. <Ui i18n="common.save" en="Save">保存</Ui>，然后继续。保存失败时不会关闭任何内容。

</ShotLegend>
</SideBySide>

## 安全备份 {#backups}

<Ui i18n="panel.appSettings.title" en="App settings">应用设置</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">备份</Ui>：

| 设置 | 作用 |
|---|---|
| <Ui i18n="appSettings.backupAutomatic">定期备份</Ui> | 在工作期间复制项目，仅在项目有变化时进行。 |
| <Ui i18n="appSettings.backupRoot">位置</Ui> | 存放副本的文件夹。没有设置位置时，不生成副本。 |
| <Ui i18n="appSettings.backupInterval">间隔</Ui> | 两次复制之间的时间。 |
| <Ui i18n="appSettings.backupKept">保留的副本数</Ui> | 超过此数量时，最旧的副本会被删除。 |
| <Ui i18n="appSettings.backupCaptureNow">立即备份</Ui> | 立即生成一份副本。 |

::: warning
安全副本不会保存项目：仍然需要按 <kbd>Ctrl</kbd> + <kbd>S</kbd>。
:::

## Git {#git}

<Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> → <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">解压副本</Ui>：每次保存时，项目还会写成一个 Git 可读的文件夹，每个项目一个子文件夹。

::: warning 由 LSDE 管理的文件夹
其中不属于项目的内容都会被删除，名称以点开头的文件和文件夹除外。
:::

## 双击打开 {#double-click}

要通过双击打开 `.lsde` 文件：<Ui i18n="common.help" en="Help">帮助</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Windows 集成</Ui> → <Ui i18n="menuItem.registerProjectFileAssociation" en="Associate project files">关联项目文件</Ui>。

## 相关页面 {#related}

<PageCards pages="getting-started/welcome-screen getting-started/v1-projects settings/app-settings translation/localization" />
