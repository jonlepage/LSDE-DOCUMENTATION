---
title: "MCP"
description: "将 Claude Code、Cursor 或其他 MCP 智能体接入当前打开的项目：安装、写入、安全。"
outline: [2, 3]
verified: "2.9.1"
---

# MCP

MCP 智能体（例如 Claude Code 或 Cursor）在当前打开的项目中工作：它可以读取、创建、设置和翻译。

## 安装 {#setup}

将服务器添加到游戏项目根目录下的 `.mcp.json` 文件中：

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

在 LSDE 打开的状态下重新启动智能体。`@2` 对应 LSDE 2；`@1` 仍对应 LSDE 1。

| 工具 | 作用 |
|---|---|
| `lsde_describe_capabilities` | 列出工具；列表来自当前打开的 LSDE，而不是来自软件包 |
| `lsde_connection_status` | 说明为什么没有出现任何工具：LSDE 已关闭、桥接已关闭、许可证 |

## 写入 {#writes}

| 智能体的操作 | 结果 |
|---|---|
| 读取 | 什么都不改变 |
| 结构：键、卡片、场景、设置 | 写入当前打开的项目；保存时磁盘上的文件才改变 |
| 游戏文本 | 成为一条待接受的提议。参见[待处理更改](/zh/translation/pending-changes) |
| 导出、生成配音 | 写入磁盘，或产生一次计费调用 |

每次调用都会在右下角显示一条消息：<Ui i18n="toast.mcpReads" en="Assistant — read">助手：读取</Ui>、<Ui i18n="toast.mcpWritesProject" en="Assistant — project changed">助手：项目已修改</Ui>、<Ui i18n="toast.mcpProposes" en="Assistant — changes to review">助手：待审核的更改</Ui>、<Ui i18n="toast.mcpSpends" en="Assistant — paid generation">助手：付费生成</Ui>。

不保存就关闭项目，会撤销智能体自上次保存以来写入的所有内容。

要生成整个场景，请参见[场景生成](/zh/scenes/sequence-generation)。

## 桥接设置 {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">应用设置</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">常规</Ui>：

| 设置 | 默认值 | 作用 |
|---|---|---|
| <Ui i18n="appSettings.mcpBridgeOpen" en="Open the bridge port">打开桥接端口</Ui> | 已勾选 | 取消勾选后，任何智能体都无法访问项目 |
| <Ui i18n="appSettings.mcpBridgePort" en="Port">端口</Ui> | 9225 | 智能体会自动发现它 |
| <Ui i18n="appSettings.mcpBridgeFollow" en="Follow the agent">跟随智能体</Ui> | | 每次修改都会打开它所涉及的界面，输入期间除外 |

## 安全 {#security}

- 桥接只监听本机。
- 每次启动都会随机生成一个 32 字节的令牌，写入 `~/.lsde/mcp-bridge.json`。
- 来自浏览器的请求会被拒绝。
- Professional、Enterprise 和 Education 方案以及试用版包含桥接功能。参见[许可证](/zh/getting-started/license)。

## 相关页面 {#related}

<PageCards pages="translation/pending-changes scenes/sequence-generation integration/deep-links ai/llm-providers getting-started/license" />
