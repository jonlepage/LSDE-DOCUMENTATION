---
title: "FAQ"
description: "短い回答：プロジェクトファイル、ゲームのファイル、LLM、ボイス、インターフェース、ライセンス。"
outline: [2, 3]
verified: "2.9.1"
---

# FAQ

## プロジェクト {#project}

### `.lsde` ファイルには何が含まれますか？ {#lsde-file}

プロジェクトのすべてです：キー、テキスト、プロパティ、シーン、プロジェクトの設定、画像、ボイスのテイク。個人の環境設定と API キーは含まれません。[プロジェクトファイル](/ja/getting-started/project-file)を参照してください。

### Git でプロジェクトを管理できますか？ {#git}

はい。<Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">展開されたコピー</Ui>をオンにすると、保存のたびに、プロジェクトがファイルのフォルダーとしても書き出されます。[プロジェクトファイル](/ja/getting-started/project-file#git)を参照してください。

### V1 のプロジェクトは開けますか？ {#v1}

はい。開くときに変換され、元のファイルは変更されません。[V1 プロジェクト](/ja/getting-started/v1-projects)を参照してください。

### LSDE が知らないうちにゲームのファイルに書き込むことはありますか？ {#game-files}

いいえ。書き込むのはエクスポートのときだけです：クリック、<kbd>Ctrl</kbd> + <kbd>E</kbd>、または保存時に実行するよう設定したエクスポーター。[ローカライゼーション](/ja/translation/localization)を参照してください。

## LLM {#llm}

### どの LLM プロバイダーに対応していますか？ {#providers}

OpenAI、Anthropic、Google Gemini、Mistral AI、DeepSeek、Ollama です。API キーがない場合は、無料のチャットサービスが応答します。[LLM プロバイダー](/ja/ai/llm-providers)を参照してください。

### API キーはどこに保存されますか？ {#api-keys}

お使いの端末の、Windows の保管庫です。`.lsde` に含まれることはありません。

### LLM の応答がテキストを上書きすることはありますか？ {#llm-writes}

いいえ。応答は提案になり、<Ui i18n="common.accept" en="Accept">採用</Ui>したあとにだけ書き込まれます。[保留中の変更](/ja/translation/pending-changes)を参照してください。

### 確認済みの翻訳を保護するには？ {#protect}

翻訳を承認します。行が読み取り専用になり、LLM のタスクの対象から外れます。[承認](/ja/translation/translation-status)を参照してください。

## ボイス {#voices}

### どのボイスプロバイダーに対応していますか？ {#voice-providers}

ElevenLabs と、OpenAI の音声合成 API と互換性のあるすべてのサーバーです。[ボイス](/ja/voice/voices)を参照してください。

### 複数のキャラクターが同じセリフを話せますか？ {#cast}

はい。割り当てた各キャラクターがそれぞれのテイクを持ち、誰が話すかはゲームが選びます。

## インターフェース {#interface}

### インターフェースの言語を変えるには？ {#ui-language}

インターフェースは、1 番目の作業言語に従います。<kbd>F1</kbd> で、2 つの作業言語を入れ替えます。

### すべてのショートカットはどこにありますか？ {#shortcuts}

<Ui i18n="common.help" en="Help">ヘルプ</Ui> → <Ui i18n="feature.shortcuts" en="Keyboard shortcuts">キーボードショートカット</Ui>、または[ショートカット](/ja/resources/shortcuts)のページです。

## ライセンス {#license}

### LSDE を試せますか？ {#trial}

はい。端末ごとに 1 回、20 日間の無料試用があります。[ライセンス](/ja/getting-started/license)を参照してください。

### アップデート期間が終わるとどうなりますか？ {#updates-end}

期間中に公開されたバージョンは、永久に使えます。それより新しいバージョンには、更新が必要です。

### LSDE はどの OS で動作しますか？ {#platforms}

Windows です。

## 関連ページ {#related}

<PageCards pages="getting-started/introduction getting-started/project-file getting-started/license resources/good-practices resources/shortcuts" />
