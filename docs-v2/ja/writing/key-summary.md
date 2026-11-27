---
title: "要約"
description: "テキストやシーンの短いバージョン。有効な LLM が書き、テキストが変わると古いものとして示されます。"
outline: [2, 3]
verified: "2.9.1"
---

# 要約

要約は、長いテキストを短くしたもので、<Ui i18n="metaField.summary" en="Summary">要約</Ui>プロパティに保存されます。有効な LLM がワンクリックで書き、保留中の変更は経由しません。手で修正することもできます。

## エディター内 {#editor}

<DocShot id="key-summary/editor" alt="ヘッダーの下に要約を表示したエディターのブロック" />

<ShotLegend for="key-summary/editor">

1. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">このテキストをキーのプロパティに要約する</Ui>。作成後は<Ui i18n="panel.dialogEditor.summaryRedo" en="Redo the summary">要約を作り直す</Ui>になります。
2. ブロックのヘッダーの下に表示される要約。

</ShotLegend>

テキストが 30 文字未満の場合や、使える LLM がない場合、ボタンは表示されません。

| ボタン | 状態 |
|---|---|
| アニメーションするバー | 要約を作成中です。 |
| 薄い表示 | 要約が、現在のテキストと一致しています。 |
| 琥珀色、三角形 | 要約のあとに、テキストが変更されました。クリックすると作り直します。 |
| 赤 | 前回の要求が失敗しました。何も書き込まれていません。 |

## フォルダー {#folder}

<DocShot id="key-summary/folder" alt="プロパティパネルで編集中の、フォルダーの「要約」フィールド" />

<ShotLegend for="key-summary/folder">

1. <Ui i18n="panel.properties.summaryRun" en="Summarise">有効なモデルで要約する</Ui>：有効な LLM が、キーまたはフォルダーを要約します。
2. <Ui i18n="panel.properties.summaryClear" en="Clear the summary">要約を消去</Ui>。

</ShotLegend>

フォルダーの場合、LLM は配下のすべてのテキストを、ツリーの順序で受け取ります。シーンの要約は、この方法で作ります。

## 規則 {#source}

- LLM に送られるのは、主言語のテキストだけです。
- 要約は、テキストの単語数の 30% 以下で、8 語以上です。
- 空の応答や、テキストと同じ応答は拒否されます。
- 要約が古くなるのは、テキストの意味が変わったときだけです。大文字小文字、句読点、空白の違いは数えません。
- 手で書いた要約や、MCP エージェントが書いた要約は、最新とみなされます。
- [カスタムタスク](/ja/ai/llm-tasks)は、要約をコンテキストとして受け取れます。
- 要約の帯は、グローバル設定で非表示にできます：<Ui i18n="appSettings.summariesInBlocks" en="Summaries under block headers">ブロックヘッダー下の要約</Ui>。

## 関連ページ {#related}

<PageCards pages="writing/properties writing/dialog-editor ai/llm-providers ai/llm-tasks settings/app-settings" />
