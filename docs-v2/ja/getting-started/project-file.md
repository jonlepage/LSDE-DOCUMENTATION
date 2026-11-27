---
title: "プロジェクトファイル"
description: ".lsde の内容、保存、バックアップ、Git 用のコピー。"
outline: [2, 3]
verified: "2.9.1"
---

# プロジェクトファイル

プロジェクトは 1 つの `.lsde` ファイルに収まります。キー、全言語のテキスト、プロパティ、シーン、プロジェクトの設定、画像、ボイスのテイクが含まれます。

端末に残るもの：環境設定（テーマ、フォント、レイアウト、言語）、API キー、現在のキー、開いているタブ。

## ファイルメニュー {#file-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="project-file/file-menu" alt="「ファイル」メニュー" />
</template>

<ShotLegend for="project-file/file-menu">

1. <Ui i18n="menuItem.newProject" en="New project">新規プロジェクト</Ui> <kbd>Ctrl</kbd> + <kbd>N</kbd>
2. <Ui i18n="menuItem.openProject" en="Open project…">プロジェクトを開く…</Ui> <kbd>Ctrl</kbd> + <kbd>O</kbd>
3. <Ui i18n="common.save" en="Save">保存</Ui> <kbd>Ctrl</kbd> + <kbd>S</kbd>
4. <Ui i18n="menuItem.saveAs" en="Save as…">名前を付けて保存…</Ui> <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>
5. <Ui i18n="menuItem.revealProject" en="Open the project folder">プロジェクトの場所を開く</Ui>
6. <Ui i18n="menuItem.closeProject" en="Close project">プロジェクトを閉じる</Ui>

</ShotLegend>
</SideBySide>

保存はアトミックに行われます。書き込み中に中断されても、以前のファイルはそのまま残ります。

## 未保存の変更 {#unsaved}

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="project-file/unsaved-changes" alt="変更が失われる前の確認" />
</template>

<ShotLegend for="project-file/unsaved-changes">

1. <Ui i18n="common.cancel" en="Cancel">キャンセル</Ui>：何も変わりません。<kbd>Esc</kbd> と × ボタンも同じです。
2. <Ui i18n="modal.confirm.discard" en="Don't save">保存しない</Ui>：変更は失われます。
3. <Ui i18n="common.save" en="Save">保存</Ui>して続行します。保存に失敗した場合は、何も閉じられません。

</ShotLegend>
</SideBySide>

## バックアップ {#backups}

<Ui i18n="panel.appSettings.title" en="App settings">グローバル設定</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">バックアップ</Ui>：

| 設定 | 動作 |
|---|---|
| <Ui i18n="appSettings.backupAutomatic">一定間隔で</Ui> | 作業中にプロジェクトをコピーします。変更があった場合だけです。 |
| <Ui i18n="appSettings.backupRoot">保存先</Ui> | コピーを保存するフォルダー。保存先が未設定の場合、コピーは作られません。 |
| <Ui i18n="appSettings.backupInterval">間隔</Ui> | コピーとコピーの間の時間。 |
| <Ui i18n="appSettings.backupKept">保持するコピー数</Ui> | この数を超えると、最も古いコピーが削除されます。 |
| <Ui i18n="appSettings.backupCaptureNow">今すぐバックアップ</Ui> | すぐにコピーを作成します。 |

::: warning
バックアップはプロジェクトを保存しません。<kbd>Ctrl</kbd> + <kbd>S</kbd> は引き続き必要です。
:::

## Git {#git}

<Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> → <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">展開されたコピー</Ui>：保存のたびに、プロジェクトが Git で読めるファイルのフォルダーとしても書き出されます。プロジェクトごとにサブフォルダーが作られます。

::: warning LSDE が管理するフォルダー
プロジェクトに属さないものは、このフォルダーからすべて削除されます。ただし、名前がドットで始まるファイルとフォルダーは残ります。
:::

## ダブルクリック {#double-click}

`.lsde` をダブルクリックで開くには：<Ui i18n="common.help" en="Help">ヘルプ</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Windows 統合</Ui> → <Ui i18n="menuItem.registerProjectFileAssociation" en="Associate project files">プロジェクトファイルを関連付ける</Ui>。

## 関連ページ {#related}

<PageCards pages="getting-started/welcome-screen getting-started/v1-projects settings/app-settings translation/localization" />
