---
title: "Godot"
description: "Godot 的翻译 CSV、场景和 GDScript 接口、从 Godot 编辑器打开的链接。"
outline: [2, 3]
verified: "2.9.1"
---

# Godot

`Godot [CSV]` 变体为每个命名空间写出一个 `<namespace>.csv` 文件：每个键一行，每种语言一列。Godot 通过 `TranslationServer` 加载该文件，游戏用 `tr()` 读取键。[Godot 格式](https://docs.godotengine.org/en/stable/tutorials/i18n/internationalizing_games.html)。

## 语言文件 {#localization}

- 导入时会忽略 `?pluralrule` 行。
- 不写出 `?context` 和 `?plural` 列：复数以不同的键导出（`apples_one`、`apples_other`），每个键一行。参见[上下文](/zh/writing/contexts)。
- 导入和导出在[本地化](/zh/translation/localization)中设置。

## 场景 {#scenes}

场景以 `lsde-blueprints` JSON 导出，并附带一个 GDScript 接口，每个场景一个常量。GDScript 版 LSDEDE 运行时在游戏中播放这些场景。参见[场景导出](/zh/scenes/graph-export)、[LSDEDE 运行时](/zh/integration/runtime)。

## 链接 {#deep-links}

```gdscript
OS.shell_open("lsde://scene/" + scene_id)
```

其他操作见 [lsde:// 链接](/zh/integration/deep-links)。

## 相关页面 {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
