---
title: "LLM タスク"
description: "同梱のタスク、システムメッセージ、プロジェクトのカスタムタスク、添えるコンテキスト。"
outline: [2, 3]
verified: "2.9.1"
---

# LLM タスク

タスクは、ゲームのテキストと一緒に LLM に送る指示です。応答は、提案として戻ります。画面に表示されるテキストが、そのまま送られます。

## 同梱のタスク {#built-in}

| タスク | 動作 |
|---|---|
| <Ui i18n="task.translate" en="Translate">翻訳</Ui> | 参照言語から、その行の言語を書きます |
| <Ui i18n="task.correct" en="Correct">校正</Ui> | スペル、文法、句読点を修正します |
| <Ui i18n="task.rewrite" en="Rewrite">書き換え</Ui> | 意味を保ったまま、言い回しを変えます |
| <Ui i18n="task.lengthen" en="Lengthen">長くする</Ui> · <Ui i18n="task.shorten" en="Shorten">短くする</Ui> | 指定した割合で、テキストを膨らませる、または引き締めます |
| <Ui i18n="task.continue" en="Continue">続きを書く</Ui> | 既存のテキストを引き継いで、続けます |
| <Ui i18n="task.fill" en="Fill in">埋める</Ui> | キーのパスが示すテキストを書きます |
| <Ui i18n="task.compose" en="Compose">執筆</Ui> | プロジェクトの内容をもとに、テキストを書きます |
| <Ui i18n="task.annotate" en="Annotate">注釈</Ui> | note のないセリフに、note を書きます |

2 つのタスクには、専用のボタンがあります：[要約](/ja/writing/key-summary)と、<Ui i18n="task.improveSpeech" en="Improve for TTS">TTS向けに改善</Ui>（[ボイス](/ja/voice/voices)）。

## 設定 {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">グローバル設定</Ui> → <Ui i18n="common.aiTasks" en="AI tasks">AIタスク</Ui>。これらの設定は、すべてのプロジェクトで共通です。

<DocShot id="llm-tasks/built-in" alt="「AIタスク」画面：システムメッセージ、タスクの一覧、展開した「翻訳」の指示" />

<ShotLegend for="llm-tasks/built-in">

1. <Ui i18n="panel.appSettings.rulesTitle" en="System message">システムメッセージ</Ui>：各タスクと一緒に送られる規則。
2. タスクの指示。編集でき、単語数とトークン数が表示されます。
3. <Ui i18n="panel.appSettings.taskCopyRequest" en="Copy request">リクエストをコピー</Ui>：システムメッセージを含む、呼び出し全体をコピーします。
4. <Ui i18n="common.reset" en="Reset">リセット</Ui>で、同梱の指示に戻します。三角形は、変更された指示を示します。
5. <Ui i18n="panel.appSettings.taskEnabled" en="Offer this task">このタスクを提示する</Ui>：オフにすると、タスクがメニューから消えます。

</ShotLegend>

同梱の指示はフランス語です。モデルは、その行の言語で応答します。

## カスタムタスク {#custom}

<Ui i18n="panel.projectSettings.title" en="Project settings">プロジェクト設定</Ui> → <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">カスタムタスク</Ui> → <Ui i18n="common.aiTask" en="AI task">AIタスク</Ui>。カスタムタスクは `.lsde` に保存されます。

<DocShot id="llm-tasks/custom" alt="カスタムタスク：名前、説明、トークンを含む指示、添えるコンテキスト" />

<ShotLegend for="llm-tasks/custom">

1. メニューに表示される名前と、タスクを有効にするチェックボックス。
2. <Ui i18n="panel.projectSettings.customTaskRowNote" en="What it does">何をするか</Ui>：メニューに表示される、タスクのツールチップ。
3. <Ui i18n="panel.projectSettings.customTaskRowInstruction" en="Instruction">指示</Ui>と、そのトークン：`$key`、`$speaker`、`$sourceLang`、`$targetLang`、`$project`、`$note`。
4. <Ui i18n="panel.projectSettings.customTaskRowContext" en="Attached context">添える文脈</Ui>：テキストと一緒に送るものと、トークン数の見積もり。

</ShotLegend>

| コンテキスト | 重さ |
|---|---|
| <Ui i18n="customTask.contextKeyPath" en="The key path">キーのパス</Ui>、<Ui i18n="customTask.contextMarkers" en="The text markers">テキストのマーカー</Ui> | 軽い |
| <Ui i18n="customTask.contextKeyProperties" en="The key properties">キーのプロパティ</Ui>、<Ui i18n="customTask.contextSpeakerCard" en="The speaker's card">話し手のカード</Ui>、<Ui i18n="customTask.contextKeySummary" en="The key summary">キーの要約</Ui> | 中程度 |
| <Ui i18n="customTask.contextOtherLocales" en="The other languages">他の言語</Ui>、<Ui i18n="customTask.contextSiblingTexts" en="The neighbouring texts">隣接するテキスト</Ui> | 重い |
| <Ui i18n="customTask.contextProjectKeyPaths" en="The project key paths">プロジェクトのキーのパス</Ui>、<Ui i18n="customTask.contextAllCards" en="Every card">すべてのカード</Ui> | 非常に重い |

- プロジェクトが用意できないコンテキスト（キャラクターがない、要約がないなど）は、省かれます。
- 名前または指示のないタスクは、どのメニューにも表示されません。そのカードに三角形が表示されます。

## 関連ページ {#related}

<PageCards pages="translation/translate-with-llm translation/pending-changes ai/llm-providers writing/key-summary voice/voices" />
