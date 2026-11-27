---
title: "Unity"
description: "Unity Localization（CSV、XLIFF）、场景和 C# 接口、从 Unity 编辑器打开的链接。"
outline: [2, 3]
verified: "2.9.1"
---

# Unity

LSDE 读写 [Unity Localization](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/index.html) 软件包的文件。一个 Unity 表对应一个命名空间。

## 语言文件 {#localization}

| 变体 | 文件 | 细节 |
|---|---|---|
| `Unity [CSV]` | 每个表一个文件，各语言为列 | 以 BOM 和 CRLF 写出。`Id` 列保存在键的属性中 |
| `Unity [XLIFF 2.0]` | 每种语言一个文件 | 保留 `id` 属性 |
| `Unity [XLIFF 1.2]` | 每种语言一个文件 | 大多数翻译公司读取的版本 |

条目编号会被保留：重命名后的键在 Unity 中仍是同一个条目。设置：[本地化](/zh/translation/localization)。

## 场景 {#scenes}

场景以 `lsde-blueprints` JSON 导出，并附带一个 C# 接口，每个场景一个常量。C# 版 LSDEDE 运行时在游戏中播放这些场景。参见[场景导出](/zh/scenes/graph-export)、[LSDEDE 运行时](/zh/integration/runtime)。

## 链接 {#deep-links}

`Application.OpenURL("lsde://scene/" + sceneId)` 在 LSDE 中打开场景；`lsde://play/…` 启动播放器。完整的工具代码：[lsde:// 链接](/zh/integration/deep-links)。

## 配音 {#voices}

选定的录音以音频文件导出；如果计算了口型同步，还会附带其 `.lipsync.json`。参见[配音](/zh/voice/voices)。

## 相关页面 {#related}

<PageCards pages="translation/localization scenes/graph-export integration/runtime integration/deep-links voice/voices" />
