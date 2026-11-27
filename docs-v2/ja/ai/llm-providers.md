---
title: "LLM プロバイダー"
description: "API キー、モデル、テキストとボイスに使うプロバイダー、キーなしで使える既定の LLM。"
outline: [2, 3]
verified: "2.9.1"
---

# LLM プロバイダー

API キーは、すべてのプロジェクトで共通です。<Ui i18n="panel.appSettings.title" en="App settings">グローバル設定</Ui> → <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">AIプロバイダー</Ui>で設定します。

| 用途 | プロバイダー |
|---|---|
| テキスト | OpenAI、Anthropic、Google Gemini、Mistral AI、DeepSeek、Ollama |
| ボイス | ElevenLabs、OpenAI 互換のすべてのサーバー |

キーは、プロジェクトの外にある Windows の保管庫に暗号化して保存されます。保存したあとは、再表示されません。

## プロバイダー {#providers}

<DocShot id="llm-providers/providers" alt="「AIプロバイダー」画面：テキストとボイスのプロバイダーの一覧と、用途ごとに選んだプロバイダー" />

<ShotLegend for="llm-providers/providers">

1. テキストのプロバイダー。<Ui i18n="common.byDefault" en="Default">既定</Ui>は、応答するプロバイダーを示します。
2. ボイスのプロバイダー。
3. テキスト用の<Ui i18n="panel.appSettings.activeTitle" en="Active provider">選択中のプロバイダー</Ui>：タスクとアシスタントに応答します。その下の行に、足りないものが表示されます。
4. ボイス用に選んだプロバイダー。

</ShotLegend>

## カード {#card}

<DocShot id="llm-providers/card" alt="展開した OpenAI のカード：API キー、キーのローテーション、モデル、使用量" />

<ShotLegend for="llm-providers/card">

1. <Ui i18n="panel.appSettings.keysTitle" en="API keys">APIキー</Ui>：キーを貼り付けて <kbd>Enter</kbd> を押します。1 枚のカードに、複数のキーを登録できます。
2. <Ui i18n="panel.appSettings.rotationEnable" en="Switch to the next key on error">エラー時に次のキーに切り替える</Ui>と、<Ui i18n="panel.appSettings.rotationCycles" en="Maximum passes">最大周回数</Ui>、<Ui i18n="panel.appSettings.rotationDelay" en="Wait between passes">周回間の待機時間</Ui>。
3. <Ui i18n="panel.appSettings.model" en="Model">モデル</Ui>：キーの確認後、プロバイダーから一覧を取得します。ハートで、モデルをお気に入りにします。
4. <Ui i18n="panel.appSettings.checkUsage" en="Check my usage">使用量を確認</Ui>で、プロバイダーの使用量のページを開きます。

</ShotLegend>

- Ollama と、互換のボイスサーバーには、アドレスが必要です。キーは任意です。
- LSDE は費用を集計しません。使用量は、プロバイダー側で確認します。

## フッター {#footer}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="llm-providers/footer" alt="フッターにあるプロバイダーのバッジ" />
</template>

<ShotLegend for="llm-providers/footer">

1. テキストのプロバイダーのバッジ。
2. ボイスのプロバイダーのバッジ。

</ShotLegend>

</SideBySide>

| 操作 | 動作 |
|---|---|
| クリック | プロバイダーを選択、または選択を解除します。キーがない場合は、その設定を開きます。 |
| 右クリック | お気に入りのモデルを一覧表示します。 |

タイトルバーの<Ui i18n="menu.llm" en="LLM">LLM</Ui>メニューでも、同じ操作ができます。

## 既定の LLM {#fallback}

テキスト用の有効なキーがない場合、LSDE は、チャットサービスの無料版にリクエストを任せます。サービスは、LSDE のウィンドウ内で動作します。

<DocShot id="llm-providers/fallback" alt="既定の LLM のブロック：サービス、ウィンドウ、「開く」と「フォールバックをテスト」のボタン" />

<ShotLegend for="llm-providers/fallback">

1. <Ui i18n="panel.appSettings.fallbackService" en="Service">サービス</Ui>：ChatGPT、Google Gemini、Mistral Le Chat、DeepSeek。
2. <Ui i18n="panel.appSettings.fallbackVisibleHint" en="Show the window while it works">作業中にウィンドウを表示する</Ui>、<Ui i18n="panel.appSettings.fallbackFreshHint" en="Start each request in a fresh conversation">リクエストごとに新しい会話で始める</Ui>。
3. ウィンドウを<Ui i18n="panel.appSettings.fallbackOpen" en="Open">開く</Ui>と、サービスにログインできます。<Ui i18n="common.reset" en="Reset">リセット</Ui>で、そのセッションを消去します。
4. <Ui i18n="panel.appSettings.fallbackTest" en="Test the fallback">フォールバックをテスト</Ui>：サービスとの往復を一通り試します。

</ShotLegend>

無料版には、時間あたりの利用上限を含め、プロバイダーの制限がそのまま適用されます。

<Ui i18n="panel.appSettings.sectionGeneral" en="General">一般</Ui>セクションの<Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">AIを隠す</Ui>で、LLM に関わる要素をすべて非表示にします。

## 関連ページ {#related}

<PageCards pages="translation/translate-with-llm ai/llm-tasks ai/assistant voice/voices ai/mcp" />
