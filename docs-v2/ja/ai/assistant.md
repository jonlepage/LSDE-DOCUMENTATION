---
title: "アシスタント"
description: "組み込みのドキュメントを読む LLM に、LSDE について質問します：章、プロジェクトのコンテキスト、モデル。"
outline: [2, 3]
verified: "2.9.1"
---

# アシスタント

アシスタントは、組み込みのドキュメントをもとに、ソフトウェアについての質問に答えます。プロジェクトは変更しません。<Ui i18n="common.help" en="Help">ヘルプ</Ui> → <Ui i18n="panel.assistant.title" en="Assistant">アシスタント</Ui>で開きます。

## ホーム {#home}

<DocShot id="assistant/home" alt="アシスタントのウィンドウ：質問の候補、以前の会話、質問の入力欄" />

<ShotLegend for="assistant/home">

1. <Ui i18n="assistant.suggestionsTitle" en="Start here">はじめに</Ui>：すぐに送れる質問。
2. <Ui i18n="assistant.addChapterLabel" en="Chapters">章</Ui>は、会話全体に章を固定します。<Ui i18n="assistant.addProjectContextLabel" en="Project">プロジェクト</Ui>は、プロジェクトのコンテキストを添えます。
3. 応答するモデル。クリックで変更します。
4. 送られるトークン数の見積もり。

</ShotLegend>

<kbd>Enter</kbd> で質問を送信し、<kbd>Shift</kbd> + <kbd>Enter</kbd> で改行します。

## 会話 {#conversation}

<DocShot id="assistant/conversation" alt="質問とその回答。質問の上に、添えた章が表示されている" />

<ShotLegend for="assistant/conversation">

1. 添えた章。質問の言葉から選ばれます。
2. 回答。
3. このやり取りのトークン数。

</ShotLegend>

各質問には、ドキュメントの目次、最大 3 つの章、固定した章が添えられます。

## プロジェクトのコンテキスト {#project}

<Ui i18n="assistant.addProjectContextLabel" en="Project">プロジェクト</Ui>をクリックしない限り、プロジェクトの内容は何も送られません。

| コンテキスト | 内容 |
|---|---|
| 名前 | タイトル、言語、キーツリー、カード、辞書、シーン |
| 説明 | キーの参照テキストとフィールド、カードの note と指示 |

これらのコンテキストは、会話の質問ごとに毎回送られます。

## モデル {#responder}

| 選択肢 | 動作 |
|---|---|
| <Ui i18n="assistant.responderAuto" en="Same as tasks">タスクと同じもの</Ui> | テキスト用に選んだプロバイダーに従います。これが既定です。 |
| <Ui i18n="assistant.responderFreeOnly" en="Always the free service">常に無料サービス</Ui> | API キーを設定していても、課金される呼び出しは行いません。 |
| プロバイダー名 | 質問はこのモデルに、タスクは別のモデルに送られます。 |

無料サービスでは、トークン数は数えられません。[LLM プロバイダー](/ja/ai/llm-providers#fallback)を参照してください。

## メッセージの説明 {#explain}

[イベントログ](/ja/settings/event-log)で<Ui i18n="eventLog.explain" en="Ask the assistant what this message means">このメッセージの意味をアシスタントに尋ねる</Ui>を使うと、そのメッセージについての質問がアシスタントに用意されます。自分で送信するまで、何も送られません。

## 関連ページ {#related}

<PageCards pages="settings/event-log ai/llm-providers ai/mcp resources/faq getting-started/workspace" />
