---
title: "履歴"
description: "言語ごとのテキストの以前のバージョン：比較、全体または一部の復元。"
outline: [2, 3]
verified: "2.9.1"
---

# 履歴

各テキストは、言語ごとに以前のバージョンを保持します。バージョンはプロジェクトに保存されます。

## 比較と復元 {#compare}

<DocShot id="text-history/compare" alt="現在のテキストと以前のバージョンの比較。「閉じる」と「復元」のボタン" />

<ShotLegend for="text-history/compare">

1. バッジ：キャレットのあるテキストの言語と、そのバージョン数。クリックするたびに、1 つ前のバージョンに戻ります。
2. <Ui i18n="common.close" en="Close">閉じる</Ui>：何も書き込まずに比較を終えます。
3. <Ui i18n="common.restore" en="Restore">復元</Ui>：比較中のバージョンに戻します。

</ShotLegend>

緑は復元で追加される部分、赤は削除される部分です。変更をクリックするとその変更が除外され、バージョンの一部だけが復元されます。

| バッジ | 状態 |
|---|---|
| 消灯 | <Ui i18n="panel.dialogEditor.historyNone" en="No earlier version for this text">このテキストに以前のバージョンはありません</Ui> |
| `en 3` | 英語のテキストに、以前のバージョンが 3 つあります |
| `en 2/3` | 2 番目のバージョンとの比較が開いています |

## バージョンの保存 {#when}

- 変更したテキストから離れたとき：その入力全体が 1 つのバージョンになります。
- キーボード以外による書き込み（採用した提案、シーン）：1 分間変更がなかったあとです。
- すでに保持しているバージョンと同じテキストは、重ねて保存されません。
- 復元もバージョンを作成します。ほかのバージョンと同じように元に戻せます。

## 設定 {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">プロジェクト設定</Ui> → <Ui i18n="panel.projectSettings.sectionHistory" en="History">履歴</Ui>。

<DocShot id="text-history/settings" alt="プロジェクト設定の「履歴」セクション" />

<ShotLegend for="text-history/settings">

1. <Ui i18n="historySettings.keep" en="Keep text history">テキストの履歴を保持</Ui>：オフにすると、何も保持されなくなります。既存の履歴は残ります。
2. <Ui i18n="historySettings.maxPerText" en="Versions per text">テキストごとのバージョン数</Ui>：既定は 20 で、キーと言語ごとの数です。この数を下げると、古いバージョンがすぐに削除されます。
3. <Ui i18n="historySettings.weightTitle" en="Weight">容量</Ui>と、確認なしにプロジェクトの履歴を空にする<Ui i18n="historySettings.clearAll" en="Forget everything">すべて消去</Ui>。

</ShotLegend>

## 関連ページ {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/pending-changes settings/project-settings" />
