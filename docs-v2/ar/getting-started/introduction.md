---
title: "مقدمة"
description: "LSDE: محرر سطح مكتب لمفاتيح الترجمة والحوارات والمشاهد والدبلجة في الألعاب."
outline: [2, 3]
verified: "2.9.1"
---

# مقدمة

LSDE محرر سطح مكتب لكل نصوص اللعبة: مفاتيح الترجمة، والحوارات، والمشاهد المتفرعة، والدبلجة. يقرأ الملفات التي يستخدمها محرك اللعبة ويكتبها.

- يُحفظ المشروع في ملف واحد `.lsde` يمكن وضعه تحت نظام التحكم بالإصدارات.
- تعمل نماذج LLM بمفاتيح API الخاصة بك.
- يعمل LSDE على Windows.

<DocShot id="blueprints/scene" alt="مشهد على اللوحة: سطر حوار، واختيار بخيارين، وردّان، وملاحظة" />

## الوظائف {#scope}

| الوظيفة | الصفحات |
|---|---|
| المفاتيح وسطور الحوار | [شجرة المفاتيح](/ar/writing/keys-tree)، [محرر الحوار](/ar/writing/dialog-editor) |
| الشخصيات والأغراض والأماكن | [البطاقات](/ar/writing/variables) |
| الجمع والجنس والمتغيرات | [السياقات](/ar/writing/contexts) |
| المشاهد المتفرعة | [Blueprints](/ar/scenes/blueprints)، [قارئ المشهد](/ar/scenes/blueprint-reader) |
| ملفات اللعبة | [التوطين](/ar/translation/localization)، [تصدير المشاهد](/ar/scenes/graph-export) |
| الترجمة والاعتماد | [الترجمة عبر LLM](/ar/translation/translate-with-llm)، [الاعتماد](/ar/translation/translation-status) |
| الدبلجة | [الدبلجة](/ar/voice/voices)، [مزامنة الشفاه](/ar/voice/lipsync) |
| التحكم عبر وكيل | [MCP](/ar/ai/mcp) |

## من أين تبدأ {#next}

<PageCards pages="getting-started/installation getting-started/first-project getting-started/workspace writing/keys-tree" />
