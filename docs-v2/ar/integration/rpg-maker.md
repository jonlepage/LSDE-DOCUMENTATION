---
title: "RPG Maker"
description: "RPG Maker MZ وMV: نصوص بيانات اللعبة، أو ملفات ترجمة إضافة i18n من LEPASOFT."
outline: [2, 3]
verified: "2.9.1"
---

# RPG Maker

يترجم LSDE ألعاب RPG Maker MZ وMV. أما VX Ace والإصدارات الأقدم فغير مدعومة: بياناتها ليست بصيغة JSON.

| الصيغة | تكتب |
|---|---|
| `MZ [I18N-LEPASOFT]` | ملفات في `data/i18n/<language>/`؛ وتبقى بيانات اللعبة سليمة |
| <Ui i18n="project.variant.rpgMakerMzGameData">MZ [GAME DATA]</Ui>، <Ui i18n="project.variant.rpgMakerMvGameData">MV [GAME DATA]</Ui> | النصوص مباشرة في `data/` |

## ما يُقرأ {#read}

يشير الاستيراد إلى مجلد مشروع RPG Maker ويستخرج منه:

- الخرائط (`Map001.json`…)، والمجموعات (troops)، والأحداث المشتركة؛
- قاعدة البيانات: الأبطال، والفئات، والمهارات، والأغراض، والأسلحة، والدروع، والأعداء، والحالات؛
- مصطلحات `System.json`؛
- في MZ، الاسم المعروض فوق نافذة الحوار.

## مع الإضافة {#plugin}

تكتب `MZ [I18N-LEPASOFT]` مجلدًا لكل لغة، يعيد بنية البيانات مقتصرةً على النصوص. لا تُعاد كتابة لغة المرجع. الإضافة: [LSDE_i18n.js](https://raw.githubusercontent.com/jonlepage/LSDE-RMMZ-I18N/refs/heads/main/dist/LSDE_i18n.js)، التي تضيف اختيار اللغة داخل اللعبة.

إعادة الاستيراد تقرأ بيانات اللعبة والترجمات معًا.

## من دون إضافة {#game-data}

تُعاد كتابة النصوص في مكانها داخل `data/`، مع الحفاظ على التنسيق. عندها لا تحمل اللعبة إلا لغة واحدة في كل مرة. للتجربة دون المساس باللعبة: <Ui i18n="common.exportAs">Export as…</Ui>.

## صفحات ذات صلة {#related}

<PageCards pages="translation/localization getting-started/first-project translation/translate-with-llm translation/code-scan" />
