---
title: "LSDEDE ランタイム"
description: "エクスポートしたシーンの実行エンジン。TypeScript、C#、C++、GDScript に対応します。"
outline: [2, 3]
verified: "2.9.1"
---

# LSDEDE ランタイム

LSDEDE は、`lsde-blueprints` の JSON を読み込み、ゲーム内でシーンのグラフをたどります。表示はゲームが行い、何を表示するかはランタイムがコールバック関数で伝えます。TypeScript、C#、C++、GDScript 版があり、依存関係はありません。

## 入力 {#input}

| ファイル | 取得元 |
|---|---|
| JSON のシーン | [シーンのエクスポート](/ja/scenes/graph-export) |
| 型付きインターフェース | エクスポーターのオプション |
| 言語ごとのテキスト | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">テキストを別に書き出す</Ui> |

条件とアクションは、ゲームがランタイムに渡す関数を呼び出します。

## 役割 {#roles}

| | 役割 |
|---|---|
| LSDE | グラフを書き、ゲームなしで再生します（[シーンリーダー](/ja/scenes/blueprint-reader)） |
| ランタイム | ゲーム内で、実際の値を使って同じグラフをたどります |
| ゲーム | ダイアログボックス、選択肢、肖像、ボイスを表示します |

## リソース {#resources}

- [ランタイムのドキュメント](https://jonlepage.github.io/LS-Dialog-Editor-Engine/)
- [LLM 向けの完全ガイド](https://jonlepage.github.io/LS-Dialog-Editor-Engine/llm-full-guide.txt)
- [TypeScript デモ](https://jonlepage.github.io/LSDEDE-DEMO-TS/)
- [Unity デモ](https://jonlepage.github.io/LSDEDE-runtime/)

## 関連ページ {#related}

<PageCards pages="scenes/graph-export scenes/blueprints scenes/blueprint-reader integration/unity integration/godot" />
