---
title: "V1 プロジェクト"
description: "V1 のプロジェクトを開く：変換、引き継がれない要素、変更されない元のファイル。"
outline: [2, 3]
verified: "2.9.1"
---

# V1 プロジェクト

V1 の `.lsde` は通常のプロジェクトと同じように開き、変換されます。元のファイルは変更されません。

## 開く {#open}

<Steps>

1. <Ui i18n="menuItem.openProject" en="Open project…">プロジェクトを開く…</Ui>または<Ui i18n="welcome.card.loadProject.title" en="Load a project">プロジェクトを読み込む</Ui>。
2. メッセージが変換の完了を伝え、引き継がれなかった項目を一覧で示します。
3. <kbd>Ctrl</kbd> + <kbd>S</kbd> を押すと、新しい V2 ファイルの保存場所を尋ねられます。

</Steps>

::: warning 最低バージョン：1.2
それより古いファイルは開けません。先に V1 で開き、保存し直してください。
:::

## 変換 {#converted}

| V1 | LSDE 2 |
|---|---|
| キー、テキスト、ツリーの順序 | そのまま |
| メタデータ | [プロパティ](/ja/writing/properties) |
| テキストのパターン | デコレーター |
| 変数 | [カード](/ja/writing/variables)。型はカテゴリーになります |
| コンテキストグループ | [コンテキスト](/ja/writing/contexts) |
| 言語 | [ローカライゼーション](/ja/translation/localization) |
| 承認、日付 | [承認](/ja/translation/translation-status) |
| テキストの履歴 | [履歴](/ja/writing/text-history)。V1 は日付を保存していなかったため、日付はありません |
| スペルチェッカーの辞書 | プロジェクトの辞書 |
| コードスキャナー | [コードスキャナー](/ja/translation/code-scan) |
| ブループリント、シグネチャ | [ブループリント](/ja/scenes/blueprints)。シグネチャは関数になります |

## 引き継がれないもの {#not-converted}

- ボイスと、その音声ファイル。
- ブロックのテンプレートと、生成のプリセット。
- ブロックに添付したスクリーンショット。
- JavaScript のインポート・エクスポートスクリプト：プロジェクトはテクノロジー「カスタム形式」で開きます。

## V1 の設定 {#configuration}

タイポグラフィ、スペルチェッカー、LLM のアカウントは別に引き継ぎます。<Ui i18n="panel.appSettings.title" en="App settings">グローバル設定</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">ソフトウェアの設定</Ui> → <Ui i18n="appSettings.configurationImport" en="Import…">インポート…</Ui>：V1 がエクスポートしたファイルを選びます。

## 関連ページ {#related}

<PageCards pages="getting-started/project-file getting-started/welcome-screen settings/app-settings" />
