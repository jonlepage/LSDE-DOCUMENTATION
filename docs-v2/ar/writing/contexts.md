---
title: "السياقات"
description: "تصريف مفتاح حسب العدد أو الجنس أو أي معطى آخر في اللعبة، بلواحق المحرك."
outline: [2, 3]
verified: "2.9.1"
---

# السياقات

المتغير (variant) مفتاح ينتهي مقطعه الأخير بلاحقة: `menu.save_one`، `menu.save_female`. يقرأ LSDE هذه اللواحق كما يقرؤها محرك i18n في اللعبة.

يتلقى المشروع الجديد ثلاث مجموعات: الجنس، والقيمة المنطقية، والجمع. تُضبط في <Ui i18n="panel.projectSettings.title">Project settings</Ui> ← <Ui i18n="panel.projectSettings.sectionContexts">Contexts</Ui>.

## المجموعات {#groups}

<DocShot id="contexts/settings" alt="قسم السياقات: معاينة مفتاح مصرَّف وثلاث مجموعات" />

<ShotLegend for="contexts/settings">

1. معاينة مفتاح مركّب مع كل مجموعة، وعدد مفاتيح السياق في المشروع.
2. <Ui i18n="contextSettings.add">Add a group</Ui>: مجموعة فارغة، أو قالب (الجمع، والأعداد الترتيبية، والجنس…).
3. <Ui i18n="contextSettings.enabled">Read this affix in keys</Ui>: عند إلغاء التحديد تُقرأ هذه المفاتيح كمفاتيح عادية.
4. الاسم القصير، المعروض على الشارات، واسم المجموعة.
5. لون المجموعة، ويظهر على شاراتها.
6. رفع، وإنزال، وتكرار، وحذف. حذف مجموعة لا يحذف أي مفتاح.
7. القيم: اللواحق المعروفة.
8. عدد المفاتيح التي تحمل لاحقة من المجموعة.
9. <Ui i18n="contextSettings.llmDescription">Description for the LLM</Ui>: معنى المجموعة في هذا المشروع. لا تُرسل أبدًا إلى اللعبة.
10. <Ui i18n="common.advanced">Advanced</Ui>: مصدر القيم، والفاصل، والمتغير بلا لاحقة.

</ShotLegend>

ترتيب المجموعات هو ترتيب اللواحق في المفتاح. يتوقع i18next الجمع في الأخير: `key_male_one`.

### متقدم {#advanced}

<DocShot id="contexts/advanced" alt="مجموعة الجمع مع إعداداتها المتقدمة مفتوحة" />

<ShotLegend for="contexts/advanced">

1. قيم مجموعة CLDR، مستنتجة من لغات المشروع.
2. <Ui i18n="common.values">Values</Ui>: <Ui i18n="contextSettings.sourceList">List written here</Ui>، <Ui i18n="contextSettings.sourceCldrCardinal">Language plurals (CLDR)</Ui>، <Ui i18n="contextSettings.sourceCldrOrdinal">Language ordinals (CLDR)</Ui>.
3. <Ui i18n="common.separator">Separator</Ui>: ما يسبق اللاحقة، `_` في i18next. تُرفض النقطة.
4. <Ui i18n="contextSettings.allowsAbsentValue">The variant without this affix is legitimate</Ui>: يستخدم المحرك المفتاح بلا لاحقة كبديل احتياطي.

</ShotLegend>

## تصريف مفتاح {#decline}

النقر بالزر الأيمن على مفتاح ← <Ui i18n="keyMenu.createVariants">Create contexts…</Ui>.

<DocShot id="contexts/modal" alt="نافذة إنشاء السياقات: عمود لكل مجموعة ومعاينة المفاتيح" />

<ShotLegend for="contexts/modal">

1. خانة المجموعة تحدد كل قيمها أو تلغي تحديدها.
2. <Ui i18n="contextVariants.absentValue">(none)</Ui>: ينتج أيضًا المفتاح بلا هذه اللاحقة.
3. معاينة المفاتيح المنشأة، والموجودة، والمحذوفة.
4. يحسب الزر ما سيُنشأ ويُحذف فعلًا.

</ShotLegend>

التحديد ينشئ متغيرًا، وإلغاء التحديد يحذفه. يُنبَّه إلى المتغيرات التي تحتوي نصًا قبل الحذف.

## الشجرة والمحرر {#display}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="contexts/tree" alt="شجرة المفاتيح: مفتاح أساسي ومتغيرات الجمع الخاصة به مفتوحة" />
</template>

<ShotLegend for="contexts/tree">

1. شارة المفتاح الأساسي: حرف المجموعة وعدد المتغيرات. النقرة تفتحها.
2. المتغيرات، مرتبة تحت مفتاحها الأساسي.
3. مفتاح أساسي آخر، متغيراته مطوية.

</ShotLegend>

النقر بالزر الأيمن على شارة يفتح كل المفاتيح أو يطويها.

</SideBySide>

<DocShot id="contexts/editor" alt="محرر الحوار: مفتاح ومتغيرات الجمع الخاصة به مكدسة في كتلة" />

<ShotLegend for="contexts/editor">

1. المجموعات التي تظهر متغيراتها في الكتل.
2. متغيرات المفتاح ومجموعاته.
3. لاحقة كل صف.

</ShotLegend>

## قواعد القراءة {#good-to-know}

- لا يُحسب إلا المقطع الأخير: في `menu.one.save` ليست `one` صيغة جمع.
- يُقرأ `menu.other` كصيغة جمع، كما سيقرؤه المحرك.
- لا تقترح مجموعة CLDR إلا فئات لغات المشروع: في الإنجليزية والفرنسية، `one` و`many` و`other`.

## صفحات ذات صلة {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-naming translation/localization settings/project-settings" />
