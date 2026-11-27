---
title: "LSDEDE runtime"
description: "محرك تنفيذ المشاهد المصدَّرة، بلغة TypeScript أو C# أو C++ أو GDScript."
outline: [2, 3]
verified: "2.9.1"
---

# LSDEDE runtime

يحمّل LSDEDE ملف JSON بصيغة `lsde-blueprints` ويجتاز مخطط المشاهد داخل اللعبة. اللعبة تعرض، والـ runtime يخبرها بما تعرضه عبر دوال الاستدعاء (callbacks). يتوفر بلغات TypeScript وC# وC++ وGDScript، دون أي اعتمادية.

## المدخلات {#input}

| الملف | المصدر |
|---|---|
| المشاهد بصيغة JSON | [تصدير المشاهد](/ar/scenes/graph-export) |
| الواجهة المنمّطة | خيار في المصدِّر |
| النصوص لكل لغة | <Ui i18n="panel.projectSettings.exporterBpTextFiles">Write texts separately</Ui> |

تستدعي الشروط والإجراءات دوالّ توفرها اللعبة للـ runtime.

## الأدوار {#roles}

| | الدور |
|---|---|
| LSDE | يكتب المخطط ويعيد تشغيله دون اللعبة ([قارئ المشهد](/ar/scenes/blueprint-reader)) |
| Runtime | يجتاز المخطط نفسه داخل اللعبة، بالقيم الحقيقية |
| اللعبة | تعرض مربع الحوار، والخيارات، والصورة الشخصية، والصوت |

## الموارد {#resources}

- [توثيق الـ runtime](https://jonlepage.github.io/LS-Dialog-Editor-Engine/)
- [الدليل الكامل لـ LLM](https://jonlepage.github.io/LS-Dialog-Editor-Engine/llm-full-guide.txt)
- [عرض TypeScript](https://jonlepage.github.io/LSDEDE-DEMO-TS/)
- [عرض Unity](https://jonlepage.github.io/LSDEDE-runtime/)

## صفحات ذات صلة {#related}

<PageCards pages="scenes/graph-export scenes/blueprints scenes/blueprint-reader integration/unity integration/godot" />
