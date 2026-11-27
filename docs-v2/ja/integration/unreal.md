---
title: "Unreal Engine"
description: "Easy Localization、String Tables、Gettext PO、シーンと C++ インターフェース。"
outline: [2, 3]
verified: "2.9.1"
---

# Unreal Engine

LSDE には、Unreal のテキスト形式ごとに 1 つ、計 3 つの形式があります。

## 言語ファイル {#localization}

| 形式 | ファイル | 詳細 |
|---|---|---|
| `Unreal Engine [Easy Localization]` | すべての言語で 1 つ | `Namespace` 列が先頭に来ます。言語は `lang-fr` の形で書き、改行は CRLF です。プラグイン [UE4EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool) |
| `Unreal Engine [STRING TABLE CSV]` | `<language>/<namespace>.csv` | ネイティブの [String Tables](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-string-tables-for-text-in-unreal-engine)。改行は `\n` と書き出します |
| `Unreal Engine [GETTEXT PO]` | `<language>/<namespace>.po` | [Localization Dashboard](https://dev.epicgames.com/documentation/en-us/unreal-engine/localization-overview-for-unreal-engine)。キーは `msgctxt`（`UI,menu.file`）に入ります。ファイル内の複数形は無視されます |

インポートとエクスポートは、[ローカライゼーション](/ja/translation/localization)で設定します。

## シーン {#scenes}

シーンは `lsde-blueprints` の JSON として書き出され、シーンごとの定数を持つ C++ インターフェースが付きます。ゲーム内では、C++ 版の LSDEDE ランタイムがシーンを再生します。[シーンのエクスポート](/ja/scenes/graph-export)、[LSDEDE ランタイム](/ja/integration/runtime)を参照してください。

## リンク {#deep-links}

```cpp
FPlatformProcess::LaunchURL(*(TEXT("lsde://scene/") + SceneId), nullptr, nullptr);
```

ほかのアクションは、[lsde:// リンク](/ja/integration/deep-links)にあります。

## 関連ページ {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
