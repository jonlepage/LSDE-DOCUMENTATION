---
title: "ワークスペース"
description: "パネル、タブ、切り離したウィンドウ、保存済みのレイアウト、表示メニュー。"
outline: [2, 3]
verified: "2.9.1"
---

# ワークスペース

ワークスペースは、セルに配置されたパネルで構成されます。各パネルにはタブがあります。

<DocShot id="workspace/window" alt="LSDE のウィンドウ、「執筆」レイアウト" />

<ShotLegend for="workspace/window">

1. アプリケーションのメニュー。
2. 点は、保存されていない変更があることを示します。
3. 保存済みのレイアウト。
4. パネルのショートカット：クリックするとパネルを開閉します。
5. セルのタブ。
6. フッター：カウンター、保留中の変更、LLM プロバイダー。

</ShotLegend>

## パネル {#panels}

- タブを別のタブバーにドラッグすると、そのタブバーに追加されます。
- 区切り線をドラッグして、セルのサイズを変えます。
- パネルを閉じても何も失われません。内容はプロジェクトに保存されています。
- すべてのパネルの一覧は「表示」→ <Ui i18n="viewMenu.panels" en="Panels">パネル</Ui>にあります。

<SideBySide media="right" width="220px">
<template #media>
<DocShot id="workspace/tab-bar" alt="タブバーの端にあるボタン" />
</template>

マウスを重ねると、タブバーの端に 3 つのボタンが表示されます。

<ShotLegend for="workspace/tab-bar">

1. <Ui i18n="dock.detachView" en="Detach view into a window">ビューを別のウィンドウに切り離す</Ui>
2. <Ui i18n="dock.maximize" en="Maximize panel">パネルを最大化</Ui>
3. <Ui i18n="common.advancedActions" en="Advanced actions">詳細な操作</Ui>

</ShotLegend>
</SideBySide>

## 切り離したウィンドウ {#detach}

選択はメインウィンドウと共有されたままです。

| ボタン | 動作 |
|---|---|
| <Ui i18n="dock.reattachView">ビューをレイアウトに戻す</Ui> | パネルが元の位置に戻ります。 |
| <Ui i18n="dock.detachedWindow.pinOnTop">常に最前面に表示</Ui> | ウィンドウが常に手前に表示されます。 |
| × ボタン | パネルを閉じます。再び開くと、そのウィンドウに戻ります。 |

接続が外れたモニターに残っていたウィンドウは、起動時に表示中のモニターへ戻ります。

## パネルのメニュー {#system-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/system-menu" alt="パネルの詳細な操作メニュー" />
</template>

<Ui i18n="common.advancedActions">詳細な操作</Ui>には、パネルの操作が並び、その下に次の項目があります。

<ShotLegend for="workspace/system-menu">

1. このパネルについての質問。[アシスタント](/ja/ai/assistant)に用意されますが、送信はされません。
2. <Ui i18n="feature.documentation" en="Documentation">ドキュメント</Ui>
3. <Ui i18n="viewMenu.panels" en="Panels">パネル</Ui>

</ShotLegend>

<Ui i18n="common.restoreDefaults" en="Restore defaults">既定値に戻す</Ui>は、実行する前に、元に戻す項目を一覧で示します。

</SideBySide>

## レイアウト {#layouts}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="workspace/layouts-menu" alt="保存済みレイアウトのメニュー" />
</template>

各バッジでレイアウトを呼び出します。執筆、ブループリント、ボイス、設定の 4 つが同梱されています。レイアウトには、切り離したウィンドウも含まれます。

<ShotLegend for="workspace/layouts-menu">

1. <Ui i18n="layouts.new" en="New layout">新しいレイアウト</Ui>：現在の配置に名前を付けて保存します。
2. <Ui i18n="layouts.load" en="Load a layout">レイアウトを読み込む</Ui>、またはレイアウトを変更・削除します。
3. <Ui i18n="layouts.compact" en="Compact display">コンパクト表示</Ui>：ヘッダーにはこのメニューだけが残ります。
4. <Ui i18n="layouts.lockOrder" en="Lock the order">順序をロック</Ui>：マウスでバッジを移動できなくなります。
5. <Ui i18n="viewMenu.restoreLayout" en="Restore the original layout">初期レイアウトに戻す</Ui>：確認のあと、パネルと同梱の 4 つのレイアウトを元に戻します。

</ShotLegend>
</SideBySide>

## 表示メニュー {#view-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/view-menu" alt="「表示」メニュー" />
</template>

<ShotLegend for="workspace/view-menu">

1. <Ui i18n="viewMenu.panels" en="Panels">パネル</Ui>
2. <Ui i18n="feature.zenMode" en="Focus mode">集中モード</Ui>：<Ui i18n="viewMenu.zenOff">すべて表示</Ui>、<Ui i18n="viewMenu.zenPanels">パネルヘッダーなし</Ui>、<Ui i18n="viewMenu.zenFull">枠なし</Ui>。<kbd>F11</kbd> で順に切り替えます。
3. <Ui i18n="common.theme" en="Theme">テーマ</Ui>
4. <Ui i18n="viewMenu.layouts" en="Layouts">レイアウト</Ui>

</ShotLegend>
</SideBySide>

LSDE を閉じると、レイアウト、切り離したウィンドウ、プロジェクト内の位置が記憶されます。

## 関連ページ {#related}

<PageCards pages="getting-started/project-file settings/app-settings ai/assistant resources/shortcuts" />
