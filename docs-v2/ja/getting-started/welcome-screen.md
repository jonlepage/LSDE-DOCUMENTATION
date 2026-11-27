---
title: "ようこそ画面"
description: "プロジェクトの作成と読み込み、最近のプロジェクト、インターフェースの言語、デモプロジェクト。"
outline: [2, 3]
verified: "2.9.1"
---

# ようこそ画面

プロジェクトが開かれていないときに表示される画面です。

<DocShot id="welcome-screen/welcome" alt="LSDE のようこそ画面" />

<ShotLegend for="welcome-screen/welcome">

1. 2 つの作業言語。1 番目がインターフェースの言語です。<kbd>F1</kbd> で 2 つを入れ替えます。
2. <Ui i18n="welcome.card.loadProject.title" en="Load a project">プロジェクトを読み込む</Ui>：`.lsde` ファイルを開きます。
3. <Ui i18n="welcome.card.newProject.title" en="New project">新規プロジェクト</Ui>。[最初のプロジェクト](/ja/getting-started/first-project)を参照してください。
4. <Ui i18n="welcome.card.demoProject.title" en="Demo project">デモプロジェクト</Ui>
5. <Ui i18n="welcome.recent.title" en="Recent projects">最近のプロジェクト</Ui>
6. <Ui i18n="welcome.whatsNew" en="What's new">新機能</Ui>、<Ui i18n="feature.documentation" en="Documentation">ドキュメント</Ui>、<Ui i18n="welcome.support" en="Support">サポート</Ui>。

</ShotLegend>

## 最近のプロジェクト {#recent}

| 操作 | 動作 |
|---|---|
| <Ui i18n="welcome.recent.pin" en="Pin">ピン留め</Ui> | <Ui i18n="welcome.recent.clear" en="Clear history (keeps pinned)">履歴を消去(ピン留めは残ります)</Ui>で項目が消えないようにします。 |
| <Ui i18n="welcome.recent.reveal" en="Show in folder">保存場所を開く</Ui> | エクスプローラーでファイルを表示します。 |
| <Ui i18n="welcome.recent.forget" en="Remove from list">リストから削除</Ui> | 項目を消去します。 |

リストの件数に上限はありません。ファイルが見つからない項目は、クリックすると消去されます。バージョン列は、ファイルを書き込んだ LSDE のバージョンを示します。

## デモ {#demo-projects}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="welcome-screen/demo-projects" alt="デモプロジェクトのウィンドウ" />
</template>

1. 検索 <Zone for="welcome-screen/demo-projects" n="1" />：名前と説明が対象です。
2. テクノロジーによる絞り込み <Zone for="welcome-screen/demo-projects" n="2" />：組み合わせて使えます。
3. プロジェクトの項目 <Zone for="welcome-screen/demo-projects" n="3" />：テクノロジー、内容、言語、バージョンを示します。

同梱のプロジェクト自体は変更されません。初回の保存時に、コピーの保存場所を尋ねられます。

</SideBySide>

デモを追加するには、ウィンドウ下部に示されたフォルダーに `.lsde` を置きます（<Ui i18n="common.revealFolder" en="Show folder">フォルダーを表示</Ui>）。

## 関連ページ {#related}

<PageCards pages="getting-started/first-project getting-started/project-file getting-started/license settings/app-settings" />
