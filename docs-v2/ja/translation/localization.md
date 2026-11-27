---
title: "ローカライゼーション"
description: "ゲームの翻訳ファイル：テクノロジー、スマートインポート、名前空間と言語ごとのパス、形式、エクスポート。"
outline: [2, 3]
verified: "2.9.1"
---

# ローカライゼーション

<Ui i18n="panel.localization.title" en="Localization">ローカライゼーション</Ui>パネルは、インポート時にゲームの翻訳ファイルを読み込み、エクスポート時に書き戻します。名前空間ごとに、言語ごとのファイルが 1 つあります。

## テクノロジーとインポート {#import}

<DocShot id="localization/hero" alt="ローカライゼーションパネルの上部：テクノロジー、形式、ドキュメント、スマートインポート" />

<ShotLegend for="localization/hero">

1. ゲームのテクノロジー：i18next、Unity、Godot、Unreal Engine、RPG Maker、GameMaker、Roblox、SugarCube 2 など。
2. テクノロジーに複数の形式がある場合の、形式（CSV、XLIFF、JSON など）。
3. 選んだテクノロジーのドキュメント。
4. <Ui i18n="panel.localization.smartImport" en="Smart import">スマートインポート</Ui>：翻訳ファイルのフォルダーを選びます。
5. <Ui i18n="panel.localization.advanced" en="Advanced options">詳細オプション</Ui>：パスのパターンと、ファイルの形式。

</ShotLegend>

インポートは、何かを書き込む前に、見つかったキー、言語、名前空間を表示します。

::: warning インポートは置き換えます
<Ui i18n="panel.localization.importReplace" en="Replace and import">置き換えてインポート</Ui>は、プロジェクトのすべてのキーを置き換えます。画面には、消えるキーと、プロパティを失うキーが先に一覧表示されます。
:::

## パスとエクスポート {#export}

<DocShot id="first-project/export" alt="名前空間、言語ごとのファイルのパス、「ファイルをエクスポート」ボタン" />

<ShotLegend for="first-project/export">

1. 名前空間と、割り当てられたファイルの数。
2. 言語ごとのパス。<Ui i18n="panel.localization.pathPlaceholder" en="No file">ファイルなし</Ui>：この言語は書き出されません。右クリックで、パスを消去します。
3. <Ui i18n="panel.localization.export" en="Export files">ファイルをエクスポート</Ui>は、各ファイルをそのパスに書き出します。

</ShotLegend>

| 操作 | 動作 |
|---|---|
| <Ui i18n="panel.localization.fillAll" en="Fill every namespace path from one folder">すべての名前空間のパスをフォルダーから埋める</Ui> | パターンに従って、すべてのパスを埋めます。何も書き出しません。 |
| <Ui i18n="common.exportAs" en="Export as…">名前を付けてエクスポート…</Ui> | 同じファイルを別のフォルダーに書き出します。パスは変わりません。 |

2 つのファイルが同じ場所に書き出される場合、エクスポートはブロックされます。

## 形式 {#format}

<Ui i18n="panel.localization.advanced" en="Advanced options">詳細オプション</Ui>で、このプロジェクトの形式を設定します。

| 設定 | 値 |
|---|---|
| パスのパターン | トークン `{locale}` と `{namespace}` を使います |
| <Ui i18n="panel.localization.flag.keyNesting" en="Key structure">キーの構造</Ui> | 入れ子のオブジェクト、またはドット区切りのキー |
| ファイル | <Ui i18n="panel.localization.flag.jsonIndentation" en="Indentation">インデント</Ui>、<Ui i18n="panel.localization.flag.lineEnding" en="EOL">改行コード</Ui>、<Ui i18n="panel.localization.flag.finalNewline" en="Final newline">末尾の改行</Ui>、<Ui i18n="panel.localization.flag.byteOrderMark" en="BOM (UTF-8)">BOM (UTF-8)</Ui> |
| 内容 | <Ui i18n="panel.localization.flag.writeKeysWithoutTranslation" en="Write untranslated keys">翻訳のないキーも書き出す</Ui>、<Ui i18n="panel.localization.flag.sortKeysAlphabetically" en="Sort keys">キーをソート</Ui> |

プレビューでは、<Ui i18n="panel.localization.previewWrites" en="What LSDE will write">LSDEが書くもの</Ui>と<Ui i18n="panel.localization.previewReads" en="What it understands from it">LSDEがそこから読み取るもの</Ui>を並べて表示します。対象は、プロジェクトのファイルか、貼り付けたファイルです。

## 補足 {#good-to-know}

- シーンのテキストは、`__blueprints__` 名前空間に書き出されます。
- 複数の書き出し先が必要な場合や、承認済みの翻訳だけを書き出す場合は、エクスポーターを使います：[シーンのエクスポート](/ja/scenes/graph-export)。

## 関連ページ {#related}

<PageCards pages="getting-started/first-project writing/key-naming scenes/graph-export translation/translation-status integration/unity" />
