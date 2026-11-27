---
title: "Unreal Engine"
description: "Easy Localization、String Tables 或 Gettext PO，场景和 C++ 接口。"
outline: [2, 3]
verified: "2.9.1"
---

# Unreal Engine

LSDE 提供三种变体，对应 Unreal 的三种文本格式。

## 语言文件 {#localization}

| 变体 | 文件 | 细节 |
|---|---|---|
| `Unreal Engine [Easy Localization]` | 所有语言共用一个文件 | `Namespace` 列排在第一位，语言写作 `lang-fr`，使用 CRLF。插件：[UE4EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool) |
| `Unreal Engine [STRING TABLE CSV]` | `<language>/<namespace>.csv` | 原生的 [String Tables](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-string-tables-for-text-in-unreal-engine)。换行写作 `\n` |
| `Unreal Engine [GETTEXT PO]` | `<language>/<namespace>.po` | [Localization Dashboard](https://dev.epicgames.com/documentation/en-us/unreal-engine/localization-overview-for-unreal-engine)。键位于 `msgctxt` 中（`UI,menu.file`）；文件中的复数会被忽略 |

导入和导出在[本地化](/zh/translation/localization)中设置。

## 场景 {#scenes}

场景以 `lsde-blueprints` JSON 导出，并附带一个 C++ 接口，每个场景一个常量。C++ 版 LSDEDE 运行时在游戏中播放这些场景。参见[场景导出](/zh/scenes/graph-export)、[LSDEDE 运行时](/zh/integration/runtime)。

## 链接 {#deep-links}

```cpp
FPlatformProcess::LaunchURL(*(TEXT("lsde://scene/") + SceneId), nullptr, nullptr);
```

其他操作见 [lsde:// 链接](/zh/integration/deep-links)。

## 相关页面 {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
