---
title: "ショートカット"
description: "LSDE のショートカット：全体、パネル内、キーツリー、シーンのキャンバス、入力候補、検索。"
outline: [2, 3]
verified: "2.9.1"
---

# ショートカット

同じ一覧は、ソフトウェア内でも開けます：<Ui i18n="common.help" en="Help">ヘルプ</Ui> → <Ui i18n="feature.shortcuts" en="Keyboard shortcuts">キーボードショートカット</Ui>。

## 全体 {#global}

| キー操作 | 操作 |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>N</kbd> | <Ui i18n="menuItem.newProject" en="New project">新規プロジェクト</Ui> |
| <kbd>Ctrl</kbd>+<kbd>O</kbd> | <Ui i18n="menuItem.openProject" en="Open project…">プロジェクトを開く…</Ui> |
| <kbd>Ctrl</kbd>+<kbd>S</kbd> | <Ui i18n="common.save" en="Save">保存</Ui> |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> | <Ui i18n="menuItem.saveAs" en="Save as…">名前を付けて保存…</Ui> |
| <kbd>Ctrl</kbd>+<kbd>E</kbd> | <Ui i18n="shortcuts.runProjectExporters" en="Send to the exporters">エクスポーターに再送信</Ui> |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> | <Ui i18n="common.undo" en="Undo">元に戻す</Ui>（フォーカスのあるパネル内） |
| <kbd>Ctrl</kbd>+<kbd>Y</kbd> · <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> | <Ui i18n="common.redo" en="Redo">やり直す</Ui> |
| <kbd>F1</kbd> | <Ui i18n="shortcuts.toggleUiLanguage" en="Switch interface language">インターフェースの言語を変更</Ui> |
| <kbd>F10</kbd> | <Ui i18n="shortcuts.togglePerfHud" en="Show performance metrics">パフォーマンス計測を表示</Ui> |

## アクティブなパネル {#panels}

| キー操作 | 操作 |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>F</kbd> | <Ui i18n="shortcuts.find" en="Find in panel">パネル内を検索</Ui> |
| <kbd>Alt</kbd>+<kbd>F</kbd> | <Ui i18n="feature.searchAndReplace" en="Find and replace">検索と置換</Ui> |
| <kbd>F2</kbd> | <Ui i18n="shortcuts.rename" en="Rename the selected item">選択中の項目の名前を変更</Ui> |
| <kbd>F11</kbd> | <Ui i18n="feature.zenMode" en="Focus mode">集中モード</Ui> |

## キーツリー {#keys-tree}

| キー操作 | 操作 |
|---|---|
| <kbd>↑</kbd> <kbd>↓</kbd> | 前の行、または次の行 |
| <kbd>→</kbd> | フォルダーを展開し、次に中へ移動します |
| <kbd>←</kbd> | フォルダーを折りたたむか、親へ移動します |
| <kbd>Home</kbd> <kbd>End</kbd> | 最初の行、または最後の行 |
| <kbd>Del</kbd> | 確認のあと、選択した項目を削除します |
| <kbd>Ctrl</kbd>+<kbd>C</kbd> | キーのパスをコピーします |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | 表示中のキーを選択します（フォルダーは除きます） |
| クリックしてから <kbd>Shift</kbd>+クリック | 範囲を選択します |

## ブループリント {#blueprints}

| キー操作 | 操作 |
|---|---|
| <kbd>D</kbd> <kbd>C</kbd> <kbd>B</kbd> <kbd>R</kbd> <kbd>A</kbd> <kbd>N</kbd> | ブロックを作成します：ダイアログ、選択肢、条件、ルーター、アクション、メモ |
| <kbd>F</kbd> | <Ui i18n="panel.blueprints.fit" en="Fit to content">内容に合わせて表示</Ui> |
| <kbd>H</kbd> | 早見表を表示・非表示にします |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> · <kbd>Esc</kbd> · <kbd>Del</kbd> | すべて選択 · 選択を解除 · 削除 |
| <kbd>↑</kbd> <kbd>↓</kbd> | 選択中のブロックの<Ui i18n="panel.blueprints.hintPort" en="Active exit">有効な出口</Ui> |
| <kbd>←</kbd> <kbd>→</kbd> | 接続をたどって、ブロックからブロックへ移動します |
| <kbd>Ctrl</kbd>+矢印キー | <Ui i18n="panel.blueprints.hintNudge" en="Move the block">ブロックを移動</Ui> |

## 入力候補と検索 {#suggestions}

| キー操作 | 入力候補のリスト内 |
|---|---|
| <kbd>Enter</kbd> | 項目を挿入します |
| <kbd>Esc</kbd> | リストを閉じます |
| <kbd>Ctrl</kbd>+<kbd>Space</kbd> | 項目の詳細を表示・非表示にします |
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> | 挿入を取り消し、入力した文字に戻します |

| キー操作 | 検索ボックス内 |
|---|---|
| <kbd>Enter</kbd> | 次の一致箇所 |
| <kbd>Shift</kbd>+<kbd>Enter</kbd> | 前の一致箇所 |
| <kbd>Esc</kbd> | 検索ボックスを閉じます |

## 関連ページ {#related}

<PageCards pages="getting-started/workspace writing/keys-tree scenes/blueprints writing/search-replace writing/suggestions" />
