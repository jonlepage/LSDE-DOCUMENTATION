---
title: "RPG Maker"
description: "RPG Maker MZ 和 MV：游戏数据中的文本，或 LEPASOFT i18n 插件的翻译文件。"
outline: [2, 3]
verified: "2.9.1"
---

# RPG Maker

LSDE 可以翻译 RPG Maker MZ 和 MV 的游戏。不支持 VX Ace 及更早的版本：它们的数据不是 JSON 格式。

| 变体 | 写入内容 |
|---|---|
| `MZ [I18N-LEPASOFT]` | `data/i18n/<language>/` 中的文件；游戏数据保持不变 |
| <Ui i18n="project.variant.rpgMakerMzGameData" en="MZ [GAME DATA]">MZ［游戏数据］</Ui>、<Ui i18n="project.variant.rpgMakerMvGameData" en="MV [GAME DATA]">MV［游戏数据］</Ui> | 直接写入 `data/` 中的文本 |

## 读取的内容 {#read}

导入指向 RPG Maker 项目的文件夹，并从中提取：

- 地图（`Map001.json`…）、敌群和公共事件；
- 数据库：角色、职业、技能、物品、武器、护甲、敌人、状态；
- `System.json` 中的用语；
- 在 MZ 中，显示在对话窗口上方的名称。

## 使用插件 {#plugin}

`MZ [I18N-LEPASOFT]` 为每种语言写出一个文件夹，沿用数据的目录结构，只保留文本。参考语言不会被重写。插件：[LSDE_i18n.js](https://raw.githubusercontent.com/jonlepage/LSDE-RMMZ-I18N/refs/heads/main/dist/LSDE_i18n.js)，它在游戏中加入语言选择。

重新导入时会同时读取游戏数据和翻译。

## 不使用插件 {#game-data}

文本在 `data/` 中原位重写，排版保持不变。此时游戏一次只包含一种语言。要在不改动游戏的情况下试验：<Ui i18n="common.exportAs" en="Export as…">导出为…</Ui>。

## 相关页面 {#related}

<PageCards pages="translation/localization getting-started/first-project translation/translate-with-llm translation/code-scan" />
