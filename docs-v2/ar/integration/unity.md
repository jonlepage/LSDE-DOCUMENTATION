---
title: "Unity"
description: "Unity Localization (CSV، XLIFF)، والمشاهد وواجهة C#، والروابط من محرر Unity."
outline: [2, 3]
verified: "2.9.1"
---

# Unity

يقرأ LSDE ملفات حزمة [Unity Localization](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/index.html) ويكتبها. يقابل جدول Unity مساحة أسماء.

## ملفات اللغات {#localization}

| الصيغة | الملفات | تفاصيل |
|---|---|---|
| `Unity [CSV]` | ملف لكل جدول، واللغات في أعمدة | يُكتب مع BOM وCRLF. يُحتفظ بالعمود `Id` في خصائص المفتاح |
| `Unity [XLIFF 2.0]` | ملف لكل لغة | يُحتفظ بالخاصية `id` |
| `Unity [XLIFF 1.2]` | ملف لكل لغة | الإصدار الذي تقرؤه معظم وكالات الترجمة |

يُحفظ رقم المدخل: المفتاح المُعاد تسميته يبقى المدخل نفسه في Unity. الإعدادات: [التوطين](/ar/translation/localization).

## المشاهد {#scenes}

تُصدَّر المشاهد بصيغة JSON `lsde-blueprints`، مع واجهة C# تحمل ثابتًا لكل مشهد. يشغّلها LSDEDE runtime لـ C# داخل اللعبة. راجع [تصدير المشاهد](/ar/scenes/graph-export)، [LSDEDE runtime](/ar/integration/runtime).

## الروابط {#deep-links}

يفتح `Application.OpenURL("lsde://scene/" + sceneId)` المشهد في LSDE، ويطلق `lsde://play/…` القارئ. الأداة الكاملة: [روابط lsde://](/ar/integration/deep-links).

## الأصوات {#voices}

تُصدَّر التسجيلات المختارة كملفات صوتية، مع ملف `.lipsync.json` الخاص بها حين تكون المزامنة محسوبة. راجع [الدبلجة](/ar/voice/voices).

## صفحات ذات صلة {#related}

<PageCards pages="translation/localization scenes/graph-export integration/runtime integration/deep-links voice/voices" />
