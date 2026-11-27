---
title: "グローバル設定"
description: "すべてのプロジェクトに共通する端末ごとの設定。セクションごとの一覧と、構成の移行。"
outline: [2, 3]
verified: "2.9.1"
---

# グローバル設定

個人に属する設定で、この端末に保存され、`.lsde` には含まれません。プロジェクトのデータには影響しません。

<DocShot id="app-settings/screen" alt="グローバル設定の画面：セクションの一覧" />

<ShotLegend for="app-settings/screen">

1. セクション。最後に開いたセクションが、次のセッションでも記憶されます。

</ShotLegend>

## セクション {#sections}

| セクション | 内容 | ページ |
|---|---|---|
| <Ui i18n="panel.appSettings.sectionGeneral" en="General">一般</Ui> | コンパクト表示、メッセージの表示時間、フッターのカウンター、MCP ブリッジ、LLM の非表示 | [MCP](/ja/ai/mcp#settings) |
| <Ui i18n="common.appearance" en="Appearance">外観</Ui> | テーマ、色、密度 | [ワークスペース](/ja/getting-started/workspace) |
| <Ui i18n="panel.appSettings.sectionTypography" en="Typography">タイポグラフィ</Ui> | フォント、サイズ、太さ、行間 | |
| <Ui i18n="common.languages" en="Languages">言語</Ui> | 2 つの作業言語。1 番目がインターフェースの言語で、<kbd>F1</kbd> で入れ替えます | [最初のプロジェクト](/ja/getting-started/first-project) |
| <Ui i18n="panel.appSettings.sectionExternalEditor" en="External editor">外部エディター</Ui> | スキャナーから開くソフトウェア | [コードスキャナー](/ja/translation/code-scan) |
| <Ui i18n="feature.codeScan" en="Code scanner">コードスキャナー</Ui> | スキャンの上限 | [コードスキャナー](/ja/translation/code-scan) |
| <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">AIプロバイダー</Ui> | API キー、モデル、既定の LLM | [LLM プロバイダー](/ja/ai/llm-providers) |
| <Ui i18n="common.aiTasks" en="AI tasks">AIタスク</Ui> | 指示、システムメッセージ | [LLM タスク](/ja/ai/llm-tasks) |
| <Ui i18n="panel.appSettings.sectionSpelling" en="Spelling">スペル</Ui> | チェックする言語、許可する単語 | |
| <Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> | 展開されたコピー | [プロジェクトファイル](/ja/getting-started/project-file#git) |
| <Ui i18n="panel.appSettings.sectionBackup" en="Backup">バックアップ</Ui> | バックアップ、構成の移行 | [プロジェクトファイル](/ja/getting-started/project-file) |

## 移行 {#transfer}

<Ui i18n="panel.appSettings.sectionBackup" en="Backup">バックアップ</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">ソフトウェアの設定</Ui>では、設定を JSON ファイルに書き出します。このファイルは読みやすく、編集もできます。

- 項目ごとにチェックボックスがあります。オンにしていない項目は、エクスポートでもインポートでも変更されません。
- API キーは、端末の保管庫に残ります。
- インポートでは、V1 がエクスポートしたファイルも読み込めます。

## 関連ページ {#related}

<PageCards pages="settings/project-settings ai/llm-providers getting-started/workspace getting-started/project-file settings/event-log" />
