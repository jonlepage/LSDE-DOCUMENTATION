---
title: "プロジェクト設定"
description: ".lsde に保存される設定のセクションごとの一覧と、構成の移行。"
outline: [2, 3]
verified: "2.9.1"
---

# プロジェクト設定

プロジェクトに属する設定で、`.lsde` に保存されます。個人の設定は、[グローバル設定](/ja/settings/app-settings)にあります。

<DocShot id="project-settings/screen" alt="プロジェクト設定の画面：検索とセクションの一覧" />

<ShotLegend for="project-settings/screen">

1. 検索では、すべてのセクションから、設定を名前で探します。
2. セクション。それぞれのシステムのページで説明しています。

</ShotLegend>

## セクション {#sections}

| セクション | 内容 | ページ |
|---|---|---|
| <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">変数</Ui> | カードのカテゴリー、フィールド | [カード](/ja/writing/variables) |
| <Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">デコレーター</Ui> | テキストのパターン、色、参照するカード | [ダイアログエディター](/ja/writing/dialog-editor) |
| <Ui i18n="feature.properties" en="Properties">プロパティ</Ui> | キーのフィールド | [プロパティ](/ja/writing/properties) |
| <Ui i18n="feature.blueprints" en="Blueprints">ブループリント</Ui> | エンジンの語彙、ブロックのプロパティ、関数 | [ブループリント](/ja/scenes/blueprints) |
| <Ui i18n="feature.voices" en="Voices">ボイス</Ui> | キャラクターの声、口形 | [ボイス](/ja/voice/voices)、[リップシンク](/ja/voice/lipsync) |
| <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">コンテキスト</Ui> | 複数形、性別、序数 | [コンテキスト](/ja/writing/contexts) |
| <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">入力候補</Ui> | トリガー | [入力候補](/ja/writing/suggestions) |
| <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">カスタムタスク</Ui> | プロジェクトの LLM タスク | [LLM タスク](/ja/ai/llm-tasks#custom) |
| <Ui i18n="feature.codeScan" en="Code scanner">コードスキャナー</Ui> | ソースフォルダー、式 | [コードスキャナー](/ja/translation/code-scan) |
| <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">エクスポーター</Ui> | エクスポートの書き出し先 | [シーンのエクスポート](/ja/scenes/graph-export) |
| <Ui i18n="common.dictionary" en="Dictionary">辞書</Ui> | テキストで使う語彙の指定 | |
| <Ui i18n="common.images" en="Images">画像</Ui> | スクリーンショットの画質とサイズ | [プロパティ](/ja/writing/properties) |
| <Ui i18n="panel.projectSettings.sectionHistory" en="History">履歴</Ui> | テキストごとに保持するバージョン | [履歴](/ja/writing/text-history) |

## 移行 {#transfer}

<Ui i18n="panel.appSettings.title" en="App settings">グローバル設定</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">バックアップ</Ui> → <Ui i18n="appSettings.projectConfigurationTransfer" en="Project configuration">プロジェクトの構成</Ui>では、プロジェクトの設定を内容を除いて保存し、別のプロジェクトに適用できます。

- 項目ごとにチェックボックスがあります。オンにした項目だけが書き出され、読み込まれます。
- キー、テキスト、シーン、テイク、画像は、書き出されません。

## 関連ページ {#related}

<PageCards pages="settings/app-settings getting-started/project-file writing/variables scenes/graph-export translation/localization" />
