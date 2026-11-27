---
title: "Unreal Engine"
description: "Easy Localization، أو String Tables، أو Gettext PO، والمشاهد وواجهة C++."
outline: [2, 3]
verified: "2.9.1"
---

# Unreal Engine

يقترح LSDE ثلاث صيغ، صيغة لكل تنسيق نصوص في Unreal.

## ملفات اللغات {#localization}

| الصيغة | الملفات | تفاصيل |
|---|---|---|
| `Unreal Engine [Easy Localization]` | ملف واحد لكل اللغات | يأتي العمود `Namespace` أولًا، وتُكتب اللغات `lang-fr`، بنهايات CRLF. الإضافة [UE4EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool) |
| `Unreal Engine [STRING TABLE CSV]` | `<language>/<namespace>.csv` | [String Tables](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-string-tables-for-text-in-unreal-engine) الأصلية. تُكتب فواصل الأسطر `\n` |
| `Unreal Engine [GETTEXT PO]` | `<language>/<namespace>.po` | [Localization Dashboard](https://dev.epicgames.com/documentation/en-us/unreal-engine/localization-overview-for-unreal-engine). يعيش المفتاح في `msgctxt` (`UI,menu.file`)، وتُتجاهل صيغ الجمع في الملف |

يُضبط الاستيراد والتصدير في [التوطين](/ar/translation/localization).

## المشاهد {#scenes}

تُصدَّر المشاهد بصيغة JSON `lsde-blueprints`، مع واجهة C++ تحمل ثابتًا لكل مشهد. يشغّلها LSDEDE runtime لـ C++ داخل اللعبة. راجع [تصدير المشاهد](/ar/scenes/graph-export)، [LSDEDE runtime](/ar/integration/runtime).

## الروابط {#deep-links}

```cpp
FPlatformProcess::LaunchURL(*(TEXT("lsde://scene/") + SceneId), nullptr, nullptr);
```

الإجراءات الأخرى في [روابط lsde://](/ar/integration/deep-links).

## صفحات ذات صلة {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
