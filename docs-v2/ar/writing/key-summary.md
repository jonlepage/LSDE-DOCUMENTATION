---
title: "الملخصات"
description: "نسخة قصيرة من نص أو مشهد، يكتبها LLM النشط، وتُعلَّم كقديمة حين يتغير النص."
outline: [2, 3]
verified: "2.9.1"
---

# الملخصات

الملخص هو النسخة القصيرة من نص طويل، ويُحفظ في الخاصية <Ui i18n="metaField.summary">Summary</Ui>. يكتبه LLM النشط بنقرة واحدة، دون المرور بالتغييرات المعلّقة، ويمكن تصحيحه يدويًا أيضًا.

## في المحرر {#editor}

<DocShot id="key-summary/editor" alt="كتلة في المحرر مع ملخصها تحت الترويسة" />

<ShotLegend for="key-summary/editor">

1. <Ui i18n="panel.dialogEditor.summarize">Summarise this text into the key properties</Ui>، ثم <Ui i18n="panel.dialogEditor.summaryRedo">Redo the summary</Ui>.
2. الملخص، تحت ترويسة الكتلة.

</ShotLegend>

لا يظهر الزر إن كان النص أقل من 30 حرفًا، ولا من دون LLM متاح.

| الزر | الحالة |
|---|---|
| أشرطة متحركة | الملخص قيد الكتابة. |
| باهت | الملخص يطابق النص الحالي. |
| كهرماني، مثلث | تغيّر النص منذ الملخص. النقرة تعيد كتابته. |
| أحمر | فشل آخر طلب، ولم يُكتب شيء. |

## المجلد {#folder}

<DocShot id="key-summary/folder" alt="حقل الملخص لمجلد في لوحة الخصائص، في وضع التحرير" />

<ShotLegend for="key-summary/folder">

1. <Ui i18n="panel.properties.summaryRun">Summarise</Ui>: يلخّص LLM النشط المفتاح أو المجلد.
2. <Ui i18n="panel.properties.summaryClear">Clear the summary</Ui>.

</ShotLegend>

على مجلد، يتلقى LLM نصوص كل ما ينحدر منه، بترتيب الشجرة. هكذا يُحصل على ملخص مشهد.

## القواعد {#source}

- لا يُرسل إلى LLM إلا نص اللغة الرئيسية.
- لا يتجاوز الملخص 30 % من كلمات النص، ولا يقل عن 8 كلمات.
- يُرفض الرد الفارغ أو المطابق للنص.
- لا يصبح الملخص قديمًا إلا إن تغيّر معنى النص: لا تُحسب حالة الأحرف ولا الترقيم ولا المسافات.
- الملخص المكتوب يدويًا أو بواسطة وكيل MCP يُعدّ محدَّثًا.
- يمكن أن تتلقى [مهمة مخصصة](/ar/ai/llm-tasks) الملخص كسياق.
- يُخفى الشريط في إعدادات التطبيق: <Ui i18n="appSettings.summariesInBlocks">Summaries under block headers</Ui>.

## صفحات ذات صلة {#related}

<PageCards pages="writing/properties writing/dialog-editor ai/llm-providers ai/llm-tasks settings/app-settings" />
