---
title: "インストール"
description: "LSDE のダウンロード、インストール、アップデート。"
outline: [2, 3]
verified: "2.9.1"
---

# インストール

LSDE は Windows で動作します。

## インストール {#install}

<Steps>

1. [lepasoft.com](https://lepasoft.com/ja/software/ls-dialog-editor#download) からインストーラーをダウンロードします。
2. インストーラーを起動し、インストール先のフォルダーを選びます。

</Steps>

`.lsde` をダブルクリックで開き、`lsde://` リンクを受け付けるには：<Ui i18n="common.help" en="Help">ヘルプ</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Windows 統合</Ui>。

初回起動時に、ライセンスまたは試用を求められます。[ライセンス](/ja/getting-started/license)を参照してください。

## アップデート {#update}

新しいバージョンがあると、フッターにバッジが表示されます。<Ui i18n="common.help" en="Help">ヘルプ</Ui> → <Ui i18n="menuItem.checkUpdates" en="Check for updates">アップデートを確認</Ui>でも同じ画面が開きます。

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="installation/update-screen" alt="ソフトウェアのアップデート画面" />
</template>

<ShotLegend for="installation/update-screen">

1. <Ui i18n="update.installedVersion" en="Installed version">インストール済みのバージョン</Ui>と<Ui i18n="update.newVersion" en="New version">新しいバージョン</Ui>。
2. 公開済みのバージョンと、そのリリースノート、日付、サイズ。
3. <Ui i18n="update.option.checkAtStartup" en="Check on startup">起動時に確認</Ui>と<Ui i18n="update.option.offerPrereleases" en="Offer prereleases">プレリリースを提案する</Ui>。

</ShotLegend>

</SideBySide>

| ボタン | 動作 |
|---|---|
| <Ui i18n="update.installNow" en="Update now">今すぐアップデート</Ui> | バージョンをダウンロードし、ターミナルでファイルを置き換えて LSDE を再起動します。 |
| <Ui i18n="update.ignoreThisVersion" en="Skip this version">このバージョンをスキップ</Ui> | このバージョンは今後提案されません。 |
| <Ui i18n="common.later" en="Later">後で</Ui> | 次回の起動時に、このバージョンが再び提案されます。 |

::: warning ライセンス
インストールできるのは、ライセンスのアップデート期間中に公開されたバージョンだけです。期間を過ぎると、ボタンは<Ui i18n="update.renewToUpdate" en="Renew to update">ライセンスを更新してアップデート</Ui>に変わります。
:::

## 関連ページ {#related}

<PageCards pages="getting-started/license getting-started/first-project getting-started/project-file integration/deep-links" />
