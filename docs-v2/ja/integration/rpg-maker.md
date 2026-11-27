---
title: "RPG Maker"
description: "RPG Maker MZ と MV：ゲームデータのテキスト、または LEPASOFT の i18n プラグインの翻訳ファイル。"
outline: [2, 3]
verified: "2.9.1"
---

# RPG Maker

LSDE は、RPG Maker MZ と MV のゲームを翻訳します。VX Ace 以前のバージョンには対応していません。データが JSON ではないためです。

| 形式 | 書き出す内容 |
|---|---|
| `MZ [I18N-LEPASOFT]` | `data/i18n/<language>/` 内のファイル。ゲームのデータはそのまま残ります |
| <Ui i18n="project.variant.rpgMakerMzGameData" en="MZ [GAME DATA]">MZ［ゲームデータ］</Ui>、<Ui i18n="project.variant.rpgMakerMvGameData" en="MV [GAME DATA]">MV［ゲームデータ］</Ui> | `data/` 内に、テキストを直接書き込みます |

## 読み込む内容 {#read}

インポートでは RPG Maker のプロジェクトフォルダーを指定し、次の内容を取り出します。

- マップ（`Map001.json`…）、敵グループ、コモンイベント。
- データベース：アクター、職業、スキル、アイテム、武器、防具、敵キャラ、ステート。
- `System.json` の用語。
- MZ では、メッセージウィンドウの上に表示される名前。

## プラグインあり {#plugin}

`MZ [I18N-LEPASOFT]` は、データの階層をテキストだけに絞って再現したフォルダーを、言語ごとに書き出します。参照言語は書き直されません。プラグインは [LSDE_i18n.js](https://raw.githubusercontent.com/jonlepage/LSDE-RMMZ-I18N/refs/heads/main/dist/LSDE_i18n.js) で、ゲーム内に言語の選択を追加します。

再インポートでは、ゲームのデータと翻訳をまとめて読み直します。

## プラグインなし {#game-data}

テキストは、`data/` 内の元の位置に、レイアウトを保ったまま書き直されます。この場合、ゲームが持てる言語は一度に 1 つだけです。ゲームに手を加えずに試すには：<Ui i18n="common.exportAs" en="Export as…">名前を付けてエクスポート…</Ui>。

## 関連ページ {#related}

<PageCards pages="translation/localization getting-started/first-project translation/translate-with-llm translation/code-scan" />
