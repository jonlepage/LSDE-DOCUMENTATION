---
title: "الخصائص"
description: "حقول مفتاح أو مجلد: الوصف، والملاحظة، والأيقونة، واللون، والصور، وحقول المشروع."
outline: [2, 3]
verified: "2.10.0"
---

# الخصائص

تعرض اللوحة حقول المفتاح المحدد ومجلداته الأم، بطاقة لكل مستوى. القيمة الموضوعة على مجلد لا تُورَّث.

## السلالة {#lineage}

<DocShot id="properties/lineage" alt="لوحة الخصائص: بطاقة مفتاح وبطاقة مجلده الأم" />

<ShotLegend for="properties/lineage">

1. <Ui i18n="panel.properties.recursionLimit">Recursion limit</Ui>: عدد المجلدات الأم المعروضة. القيمة `0` تصعد حتى الجذر.
2. بطاقة المفتاح المحدد.
3. يحوّل <Ui i18n="panel.properties.edit">Edit</Ui> البطاقة إلى وضع التحرير.
4. بطاقة مجلد أم. النقر على مساره يعرض سلالة هذا المجلد.
5. <Ui i18n="panel.properties.noValues">No property set</Ui>: لا حقل مملوء في هذا المستوى.

</ShotLegend>

خارج التحرير، لا تعرض البطاقة إلا حقولها المملوءة.

## التحرير {#edit}

<DocShot id="properties/edit-mode" alt="بطاقة مفتاح في وضع التحرير، كل حقولها ظاهرة" />

<ShotLegend for="properties/edit-mode">

1. يُنهي <Ui i18n="panel.properties.done">Done</Ui> التحرير. لا تكون إلا بطاقة واحدة في التحرير في كل مرة.
2. <Ui i18n="common.aiTasks">AI tasks</Ui>: تصحيح حقل طويل، أو إعادة صياغته، أو ترجمته. راجع [مهام LLM](/ar/ai/llm-tasks).
3. أيقونة المفتاح في الشجرة.
4. <Ui i18n="gallery.import">Import images</Ui>، أو سحبها وإفلاتها، أو لصقها بـ <kbd>Ctrl</kbd> + <kbd>V</kbd>.
5. <Ui i18n="panel.properties.summaryRun">Summarise</Ui>: يكتب LLM النشط ملخص النص. راجع [الملخصات](/ar/writing/key-summary).
6. <Ui i18n="panel.properties.newFieldPlaceholder">+ new field…</Ui>: اكتب اسمًا ثم <kbd>Enter</kbd> لإضافة حقل إلى المشروع.

</ShotLegend>

## حقول LSDE {#builtin}

| الحقل | النوع | الأثر |
|---|---|---|
| <Ui i18n="common.description">Description</Ui> | نص طويل | |
| ملاحظة | نص طويل | |
| <Ui i18n="metaField.index">Index</Ui> | رقم | |
| <Ui i18n="common.icon">Icon</Ui> | 16 أيقونة | تحل محل أيقونة السطر في الشجرة |
| <Ui i18n="common.color">Colour</Ui> | لون | يلوّن أيقونة السطر |
| <Ui i18n="metaField.captures">Screenshots</Ui> | صور | |
| <Ui i18n="metaField.sequence">Sequence</Ui> | خانة اختيار، مجلدات | يُصدَّر المجلد كمصفوفة إن كانت عناصره `0`، `1`، `2`… بلا فجوة. تُحدَّد عند استيراد قائمة. |
| <Ui i18n="metaField.summary">Summary</Ui> | نص طويل | راجع [الملخصات](/ar/writing/key-summary) |
| <Ui i18n="metaField.voiceContext">Voice context</Ui> | خانة اختيار، مجلدات | ترسل تسجيلات مفاتيح المجلد النصوص المنطوقة قبلها مباشرة. راجع [السياق الصوتي](/ar/voice/voices#voice-context). |

## حقول المشروع {#project-fields}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> ← <Ui i18n="feature.properties">Properties</Ui>.

| | حقول LSDE | الحقول المضافة |
|---|---|---|
| إعادة التسمية | نعم | نعم |
| الإخفاء | نعم | نعم |
| الحذف | لا | نعم |
| النوع، والنطاق | ثابتان | نص، نص طويل، رقم، علامة، أيقونة، لون؛ مفاتيح، أو مجلدات، أو كلاهما |

- يُشتق معرّف الحقل من اسمه عند الإنشاء، ثم لا يتغير.
- يحتفظ الحقل المخفي بقيمه.
- العلامة غير المحددة لا تكتب أي قيمة في المشروع.

## صفحات ذات صلة {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-summary settings/project-settings translation/localization" />
