---
title: "ダイアログエディター"
description: "セリフをすべての言語で書き、翻訳します：ブロック、トークン、デコレーター、ツール。"
outline: [2, 3]
verified: "2.9.1"
---

# ダイアログエディター

エディターには、選択したキーごとに 1 つのブロックが表示され、ブロックには言語ごとに 1 行があります。フォルダーを選択すると、その中のキーがすべて開きます。

## パネル {#panel}

<DocShot id="dialog-editor/panel" alt="2 つのブロックを表示したダイアログエディター" />

<ShotLegend for="dialog-editor/panel">

1. レンダリングのレベル：<Ui i18n="panel.dialogEditor.renderDecorated" en="Full rendering">完全なレンダリング</Ui>、<Ui i18n="panel.dialogEditor.renderTokens" en="Readable tokens, coloured decorators">読みやすいトークン、色付きデコレーター</Ui>、<Ui i18n="panel.dialogEditor.renderPlain" en="Plain text, no decoration">装飾なしの生テキスト</Ui>。
2. コンテキストのフィルター：1 つのグループのバリアントだけを表示します。[コンテキスト](/ja/writing/contexts)を参照してください。
3. 表示する言語。クリックすると言語を表示・非表示にし、右クリックするとその言語だけを表示します。
4. ブロック：1 つのキーと、その言語。

</ShotLegend>

## ブロック {#block}

<DocShot id="dialog-editor/block" alt="キーのブロックとそのツール" />

<ShotLegend for="dialog-editor/block">

1. <Ui i18n="panel.dialogEditor.selectKey" en="Work on this key">このキーで作業する</Ui>：ツリーでこのキーを選択します。
2. テキストの[履歴](/ja/writing/text-history)。
3. <Ui i18n="panel.dialogEditor.openMirror" en="Open this block in the block mirror">このブロックをミラーブロックで開きます</Ui>：ブロックだけを専用のウィンドウで開きます。
4. <Ui i18n="panel.dialogEditor.padlock" en="Keep this block on screen">このブロックを画面に固定する</Ui>：選択が変わっても、ブロックが表示されたままになります。
5. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">このテキストをキーのプロパティに要約する</Ui>。[要約](/ja/writing/key-summary)を参照してください。
6. <Ui i18n="panel.dialogEditor.tasks" en="AI tasks on this key">このキーへのAIタスク</Ui>。[LLM タスク](/ja/ai/llm-tasks)を参照してください。
7. キーに付けられた[メモ](/ja/writing/notes)。
8. 言語コード。ツールチップに最終更新日が表示されます。
9. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">この翻訳を承認済みにする</Ui>：行が読み取り専用になります。[承認](/ja/translation/translation-status)を参照してください。

</ShotLegend>

## トークンとデコレーター {#tokens}

| 要素 | 役割 |
|---|---|
| トークン | `{{count}}` のような、セリフの可変部分です。文を修正しても壊れません。 |
| デコレーター | エンジンのタグなど、プロジェクト固有のパターンです。[プロジェクト設定](/ja/settings/project-settings)で定義します。 |

<Ui i18n="panel.dialogEditor.renderPlain">装飾なしの生テキスト</Ui>では、ゲームが受け取るテキストがそのまま表示されます。

## テキスト内での右クリック {#text-menu}

<SideBySide media="right" width="320px">
<template #media>
<DocShot id="dialog-editor/text-menu" alt="テキスト内で右クリックしたときのメニュー" />
</template>

<ShotLegend for="dialog-editor/text-menu">

1. キーに<Ui i18n="panel.notes.addNote" en="Add a note">メモを追加</Ui>します。選択した部分が引用として付きます。
2. <Ui i18n="common.aiTasks" en="AI tasks">AIタスク</Ui>：テキストを翻訳、校正、または書き直します。[LLM タスク](/ja/ai/llm-tasks)を参照してください。

</ShotLegend>
</SideBySide>

## 変更前と変更後 {#diff}

提案（LLM のタスク、MCP エージェント、置換）は、その行に単語単位で表示されます。部分ごと、または行全体を採用・拒否します。[保留中の変更](/ja/translation/pending-changes)を参照してください。

## 関連ページ {#related}

<PageCards pages="writing/keys-tree writing/properties writing/notes translation/translation-status translation/pending-changes ai/llm-tasks" />
