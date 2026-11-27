---
title: "MCP"
description: "Claude Code、Cursor などの MCP エージェントを、開いているプロジェクトにつなぎます：インストール、書き込み、セキュリティ。"
outline: [2, 3]
verified: "2.9.1"
---

# MCP

Claude Code や Cursor などの MCP エージェントは、開いているプロジェクトの中で作業します。読み取り、作成、設定、翻訳を行います。

## インストール {#setup}

ゲームのプロジェクトのルートにある `.mcp.json` ファイルに、サーバーを追加します。

```json
{
  "mcpServers": {
    "lsde": {
      "command": "npx",
      "args": ["-y", "@lsde/mcp-server@2"]
    }
  }
}
```

LSDE を開いた状態で、エージェントを再起動します。`@2` は LSDE 2 用で、`@1` は引き続き LSDE 1 用です。

| ツール | 役割 |
|---|---|
| `lsde_describe_capabilities` | ツールを一覧表示します。一覧は、パッケージではなく、開いている LSDE から取得されます |
| `lsde_connection_status` | ツールが表示されない理由を示します：LSDE が閉じている、ブリッジがオフ、ライセンス |

## 書き込み {#writes}

| エージェントの操作 | 結果 |
|---|---|
| 読み取り | 何も変わりません |
| 構造：キー、カード、シーン、設定 | 開いているプロジェクトに書き込みます。ディスク上のファイルは、保存時に変わります |
| ゲームのテキスト | 確認待ちの提案になります。[保留中の変更](/ja/translation/pending-changes)を参照してください |
| エクスポート、ボイスの生成 | ディスクに書き込むか、課金される呼び出しを行います |

各呼び出しは、右下のメッセージで通知されます：<Ui i18n="toast.mcpReads" en="Assistant — read">アシスタント — 読み取り</Ui>、<Ui i18n="toast.mcpWritesProject" en="Assistant — project changed">アシスタント — プロジェクトを変更</Ui>、<Ui i18n="toast.mcpProposes" en="Assistant — changes to review">アシスタント — 確認待ちの変更</Ui>、<Ui i18n="toast.mcpSpends" en="Assistant — paid generation">アシスタント — 有料生成</Ui>。

プロジェクトを保存せずに閉じると、前回の保存以降にエージェントが書き込んだ内容は、すべて元に戻ります。

シーン全体については、[シーン生成](/ja/scenes/sequence-generation)を参照してください。

## ブリッジの設定 {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">グローバル設定</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">一般</Ui>：

| 設定 | 既定 | 効果 |
|---|---|---|
| <Ui i18n="appSettings.mcpBridgeOpen" en="Open the bridge port">ブリッジのポートを開く</Ui> | オン | オフにすると、どのエージェントもプロジェクトにアクセスできません |
| <Ui i18n="appSettings.mcpBridgePort" en="Port">ポート</Ui> | 9225 | エージェントが自動で見つけます |
| <Ui i18n="appSettings.mcpBridgeFollow" en="Follow the agent">エージェントを追う</Ui> | | 変更のたびに、その変更に関わる画面を開きます。入力中は除きます |

## セキュリティ {#security}

- ブリッジは、同じマシンからの接続だけを受け付けます。
- 起動のたびに生成される 32 バイトのトークンが、`~/.lsde/mcp-bridge.json` に書き込まれます。
- ブラウザーからのリクエストは、拒否されます。
- ブリッジは、Professional、Enterprise、Education の各プランと、試用で使えます。[ライセンス](/ja/getting-started/license)を参照してください。

## 関連ページ {#related}

<PageCards pages="translation/pending-changes scenes/sequence-generation integration/deep-links ai/llm-providers getting-started/license" />
