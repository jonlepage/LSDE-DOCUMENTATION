---
title: "概要"
description: "LSDE：ゲームの翻訳キー、ダイアログ、シーン、ボイスを扱うデスクトップエディター。"
outline: [2, 3]
verified: "2.9.1"
---

# 概要

LSDE は、ゲームのテキストを編集するデスクトップエディターです。翻訳キー、ダイアログ、分岐するシーン、ボイスを扱います。ゲームエンジンが使うファイルを読み込み、書き出します。

- プロジェクトは 1 つの `.lsde` ファイルに収まり、バージョン管理できます。
- LLM は自分の API キーで動作します。
- LSDE は Windows で動作します。

<DocShot id="blueprints/scene" alt="キャンバス上のシーン：セリフ、2 つの選択肢を持つ選択肢ブロック、2 つの返答、メモ" />

## 機能 {#scope}

| 機能 | ページ |
|---|---|
| キーとセリフ | [キーツリー](/ja/writing/keys-tree)、[ダイアログエディター](/ja/writing/dialog-editor) |
| キャラクター、アイテム、場所 | [カード](/ja/writing/variables) |
| 複数形、性別、バリアント | [コンテキスト](/ja/writing/contexts) |
| 分岐するシーン | [ブループリント](/ja/scenes/blueprints)、[シーンリーダー](/ja/scenes/blueprint-reader) |
| ゲームのファイル | [ローカライゼーション](/ja/translation/localization)、[シーンのエクスポート](/ja/scenes/graph-export) |
| 翻訳と承認 | [LLM 翻訳](/ja/translation/translate-with-llm)、[承認](/ja/translation/translation-status) |
| ボイス | [ボイス](/ja/voice/voices)、[リップシンク](/ja/voice/lipsync) |
| エージェントによる操作 | [MCP](/ja/ai/mcp) |

## 次のステップ {#next}

<PageCards pages="getting-started/installation getting-started/first-project getting-started/workspace writing/keys-tree" />
