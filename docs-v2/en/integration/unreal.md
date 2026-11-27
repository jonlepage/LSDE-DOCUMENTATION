---
title: "Unreal Engine"
description: "Easy Localization, String Tables or Gettext PO, scenes and C++ interface."
outline: [2, 3]
verified: "2.9.1"
---

# Unreal Engine

LSDE offers three variants, one per Unreal text format.

## Language files {#localization}

| Variant | Files | Details |
|---|---|---|
| `Unreal Engine [Easy Localization]` | One for every language | The `Namespace` column comes first, languages are written `lang-fr`, in CRLF. Plugin [UE4EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool) |
| `Unreal Engine [STRING TABLE CSV]` | `<language>/<namespace>.csv` | Native [String Tables](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-string-tables-for-text-in-unreal-engine). Line breaks are written `\n` |
| `Unreal Engine [GETTEXT PO]` | `<language>/<namespace>.po` | [Localization Dashboard](https://dev.epicgames.com/documentation/en-us/unreal-engine/localization-overview-for-unreal-engine). The key lives in `msgctxt` (`UI,menu.file`); the file's plurals are ignored |

Import and export are set up in [Localization](/en/translation/localization).

## Scenes {#scenes}

Scenes go out as `lsde-blueprints` JSON, with a C++ interface that holds one constant per scene. The LSDEDE runtime for C++ plays them in the game. See [Scene export](/en/scenes/graph-export), [LSDEDE runtime](/en/integration/runtime).

## Links {#deep-links}

```cpp
FPlatformProcess::LaunchURL(*(TEXT("lsde://scene/") + SceneId), nullptr, nullptr);
```

The other actions are in [lsde:// links](/en/integration/deep-links).

## Related pages {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
