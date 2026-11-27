---
title: "简介"
description: "LSDE：一款桌面编辑器，用于处理游戏的翻译键、对话、场景和配音。"
outline: [2, 3]
verified: "2.9.1"
---

# 简介

LSDE 是一款处理游戏文本的桌面编辑器：翻译键、对话、分支场景和配音。它读写游戏引擎使用的文件。

- 一个项目保存在单个 `.lsde` 文件中，可以纳入版本控制。
- LLM 使用您自己的 API 密钥运行。
- LSDE 在 Windows 上运行。

<DocShot id="blueprints/scene" alt="画布中的一个场景：一句台词、一个含两个选项的选择、两个回答和一条备注" />

## 功能 {#scope}

| 功能 | 页面 |
|---|---|
| 键和台词 | [键树](/zh/writing/keys-tree)、[对话编辑器](/zh/writing/dialog-editor) |
| 角色、物品、地点 | [卡片](/zh/writing/variables) |
| 复数、性别、变体 | [上下文](/zh/writing/contexts) |
| 分支场景 | [蓝图](/zh/scenes/blueprints)、[场景播放器](/zh/scenes/blueprint-reader) |
| 游戏文件 | [本地化](/zh/translation/localization)、[场景导出](/zh/scenes/graph-export) |
| 翻译与审核 | [LLM 翻译](/zh/translation/translate-with-llm)、[审核](/zh/translation/translation-status) |
| 配音 | [配音](/zh/voice/voices)、[口型同步](/zh/voice/lipsync) |
| 由智能体操控 | [MCP](/zh/ai/mcp) |

## 开始使用 {#next}

<PageCards pages="getting-started/installation getting-started/first-project getting-started/workspace writing/keys-tree" />
