---
title: "ブループリント"
description: "接続されたブロックでできたシーン：ブロックの種類、キャンバスの操作、自動整列。"
outline: [2, 3]
verified: "2.9.1"
---

# ブループリント

シーンは、接続でつながったブロックのグラフです。各シーンは `__blueprints__` 内のフォルダーで、各ブロックは 1 つのキー（`DIALOG-001`）です。

## 画面 {#window}

<Ui i18n="layouts.factoryBlueprint" en="BLUEPRINT">ブループリント</Ui>レイアウトには、シーンの作成に必要なものがすべてそろっています。

<DocShot id="blueprints/window" alt="「ブループリント」レイアウト：シーンのツリー、キャンバス、プロパティ、ダイアログエディター" />

<ShotLegend for="blueprints/window">

1. プロジェクトのシーンと、そのブロック。
2. 操作の列：<Ui i18n="panel.blueprints.actionTemplate" en="Create from a block template">ブロックのテンプレートから作成</Ui>、<Ui i18n="common.undo" en="Undo">元に戻す</Ui>、<Ui i18n="common.redo" en="Redo">やり直す</Ui>、<Ui i18n="panel.blueprints.actionAi" en="Generate with AI">AIで生成</Ui>、<Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">リーダーを開く</Ui>。
3. シーンのブロックの数（種類ごと）。
4. 選択に応じたショートカットの早見表。<kbd>H</kbd> で非表示にします。
5. <Ui i18n="panel.blueprints.settingsTitle" en="Graph settings">グラフの設定</Ui>：グリッド、スナップ、慣性、接続、ミニマップ、画像としてのエクスポート。
6. シーンの<Ui i18n="panel.blueprints.layoutsTitle" en="Auto layouts">自動整列</Ui>。
7. 選択中のブロックのプロパティとテキスト（全言語）。

</ShotLegend>

## ブロック {#blocks}

<DocShot id="blueprints/scene" alt="5 つのブロックのシーン：セリフ、2 つの選択肢を持つ選択肢ブロック、2 つの返答、メモ" />

| キー操作 | 種類 | 内容 | 出口 |
|---|---|---|---|
| <kbd>D</kbd> | <Ui i18n="panel.blueprints.kindDialog" en="Dialogue">ダイアログ</Ui> | 翻訳されたセリフと、それを話すキャラクター | 1 つ |
| <kbd>C</kbd> | <Ui i18n="panel.blueprints.kindChoice" en="Choice">選択肢</Ui> | プレイヤーの選択肢。それぞれ翻訳されます | 選択肢ごとに 1 つ |
| <kbd>B</kbd> | <Ui i18n="panel.blueprints.kindCondition" en="Condition">条件</Ui> | 順番に評価されるケース：最初に真になったケースが優先されます | ケースごとに 1 つ + 既定 |
| <kbd>R</kbd> | <Ui i18n="panel.blueprints.kindRouter" en="Router">Router</Ui> | すべて評価されるケース：真になったケースごとに、そのトラックが始まります | ケースごとに 1 つ + `then`、`catch` |
| <kbd>A</kbd> | <Ui i18n="panel.blueprints.kindAction" en="Action">アクション</Ui> | ゲームエンジンの関数の呼び出し | `then`、`catch` |
| <kbd>N</kbd> | <Ui i18n="panel.blueprints.kindNote" en="Note">メモ</Ui> | チーム向けのテキスト。エクスポートされません | なし |

- ブロックを選択していると、新しいブロックはその有効な出口に接続されます。選択していない場合は、どこにも接続されずにビューの中央に表示されます。
- 削除したブロックの番号は、再利用されません。
- シーンの名前を変更すると、そのブロックのキーの名前も変わります。
- セリフは、キーツリーに薄く表示されます。ツリーで翻訳できますが、作成と削除はキャンバスで行います。

## 操作 {#gestures}

| 操作 | 動作 |
|---|---|
| ホイール | カーソルを中心にズームします |
| 右ボタンまたは中ボタンでドラッグ | ビューを移動します |
| 右クリック | マウスを重ねたオブジェクトのメニューを開きます |
| 出口からドラッグ | 接続を引き出します。ブロックの上で離します |
| ブロックをドラッグ | スナップとガイドを使って、選択範囲を移動します |
| ダブルクリック | マウスを重ねたセリフまたは選択肢に書き込みます |
| <kbd>F</kbd> | <Ui i18n="panel.blueprints.fit" en="Fit to content">内容に合わせて表示</Ui> |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> · <kbd>Esc</kbd> · <kbd>Del</kbd> | すべて選択 · 選択を解除 · 削除 |
| <kbd>↑</kbd> <kbd>↓</kbd> | 選択中のブロックの<Ui i18n="panel.blueprints.hintPort" en="Active exit">有効な出口</Ui> |
| <kbd>←</kbd> <kbd>→</kbd> | ブロックからブロックへ<Ui i18n="panel.blueprints.hintFollow" en="Follow the wires">接続をたどる</Ui> |
| <kbd>Ctrl</kbd> + 矢印キー | <Ui i18n="panel.blueprints.hintNudge" en="Move the block">ブロックを移動</Ui> |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | 開いているシーンの中でだけ、元に戻します |

## キャンバスのメニュー {#menu}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="blueprints/menu" alt="キャンバスの空白部分を右クリックしたメニュー。「新規」サブメニューを開いた状態" />
</template>

<ShotLegend for="blueprints/menu">

1. <Ui i18n="panel.blueprints.newBlock" en="New">新規</Ui>：カーソルの位置にブロックを作成します。
2. 6 種類のブロックと、それぞれのショートカットの文字。

</ShotLegend>

同じメニューで、<Ui i18n="panel.blueprints.snap" en="Snap to grid">グリッドにスナップ</Ui>、<Ui i18n="panel.blueprints.settingsMinimap" en="Minimap">ミニマップ</Ui>、<Ui i18n="panel.blueprints.settingsMainTrack" en="Main track number">メイントラックの番号</Ui>、<Ui i18n="common.shortcuts" en="Shortcuts">ショートカット</Ui>のオン・オフを切り替えます。

</SideBySide>

## 自動整列 {#layouts}

<SideBySide media="left" width="60px">
<template #media>
<DocShot id="blueprints/layouts" alt="自動整列の列" />
</template>

| 整列 | 動作 |
|---|---|
| <Ui i18n="panel.blueprints.layoutFlow" en="Flow">フロー</Ui> | 深さごとの列に並べ、交差を最小限にします |
| <Ui i18n="panel.blueprints.layoutTree" en="Tree">ツリー</Ui> | 分岐ごとに帯を確保します |
| <Ui i18n="panel.blueprints.layoutLanes" en="Lanes">レーン</Ui> | キャラクターごとに専用の行に並べます |
| <Ui i18n="common.grid" en="Grid">グリッド</Ui> | 接続を無視して、名前順に並べます |
| <Ui i18n="panel.blueprints.layoutCompact" en="Compact">詰める</Ui> | 配置を保ったまま、空白を取り除きます |
| <Ui i18n="panel.blueprints.spaceIn" en="Tighten">狭める</Ui>、<Ui i18n="panel.blueprints.spaceOut" en="Spread out">広げる</Ui> | すべての間隔を 1 段階変えます |

</SideBySide>

ロックしたブロックは動きません。ほかのブロックが、その周りに配置されます。

## 関連ページ {#related}

<PageCards pages="scenes/blueprint-reader scenes/sequence-generation scenes/graph-export writing/variables writing/dialog-editor" />
