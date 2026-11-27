---
title: "Godot"
description: "ملفات CSV للترجمة في Godot، والمشاهد وواجهة GDScript، والروابط من محرر Godot."
outline: [2, 3]
verified: "2.9.1"
---

# Godot

تكتب الصيغة `Godot [CSV]` ملف `<namespace>.csv` لكل مساحة أسماء: سطر لكل مفتاح، وعمود لكل لغة. يحمّله Godot عبر `TranslationServer`، وتقرأ اللعبة المفتاح بـ `tr()`. [صيغة Godot](https://docs.godotengine.org/en/stable/tutorials/i18n/internationalizing_games.html).

## ملفات اللغات {#localization}

- يُتجاهل السطر `?pluralrule` عند الاستيراد.
- لا يُكتب العمودان `?context` و`?plural`: يُصدَّر الجمع كمفاتيح منفصلة (`apples_one`، `apples_other`)، سطر لكل منها. راجع [السياقات](/ar/writing/contexts).
- يُضبط الاستيراد والتصدير في [التوطين](/ar/translation/localization).

## المشاهد {#scenes}

تُصدَّر المشاهد بصيغة JSON `lsde-blueprints`، مع واجهة GDScript تحمل ثابتًا لكل مشهد. يشغّلها LSDEDE runtime لـ GDScript داخل اللعبة. راجع [تصدير المشاهد](/ar/scenes/graph-export)، [LSDEDE runtime](/ar/integration/runtime).

## الروابط {#deep-links}

```gdscript
OS.shell_open("lsde://scene/" + scene_id)
```

الإجراءات الأخرى في [روابط lsde://](/ar/integration/deep-links).

## صفحات ذات صلة {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
