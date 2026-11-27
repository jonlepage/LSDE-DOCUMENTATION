---
title: "عدم الاتساق"
description: "رموز ضائعة أو زائدة في ترجمة مقارنةً باللغة الرئيسية: الإعداد، والعلامات، وعامل التصفية."
outline: [2, 3]
verified: "2.9.1"
---

# عدم الاتساق

يقارن LSDE كل ترجمة باللغة الرئيسية وينبّه إلى الرموز الضائعة أو الزائدة. لا تُقارن إلا رموز المزخرفات التي تشير إلى مفتاح أو بطاقة.

## الإعداد {#setting}

<Ui i18n="panel.appSettings.title">App settings</Ui> ← <Ui i18n="panel.appSettings.sectionGeneral">General</Ui> ← <Ui i18n="appSettings.divergenceWatch">Cross-language inconsistencies</Ui>. المراقبة مطفأة افتراضيًا.

<DocShot id="cross-language-checks/setting" alt="مجموعة عدم الاتساق بين اللغات في إعدادات التطبيق" />

<ShotLegend for="cross-language-checks/setting">

1. يشغّل <Ui i18n="appSettings.divergenceWatchTokens">Flag tokens lost in translation</Ui> المراقبة.
2. <Ui i18n="appSettings.divergenceLetterCase">Distinguish letter case</Ui>: يصبح `(lia)` و`(Lia)` رمزين مختلفين.

</ShotLegend>

## المحرر {#editor}

<DocShot id="cross-language-checks/editor" alt="كتلة ملوّنة بالأحمر: فقدت الترجمة الفرنسية رمزًا موجودًا في الإنجليزية" />

<ShotLegend for="cross-language-checks/editor">

1. تتحول ترويسة الكتلة إلى الأحمر.
2. الصف الخاطئ. يسمّي تلميحه الفرق: <Ui i18n="panel.divergence.missing">fr — amount is missing</Ui>.
3. الرمز المعني، مظلَّلًا في اللغة الرئيسية.

</ShotLegend>

## شجرة المفاتيح {#tree}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="cross-language-checks/tree" alt="شجرة المفاتيح: مثلث على المفتاح الخاطئ" />
</template>

<ShotLegend for="cross-language-checks/tree">

1. مثلث المفتاح الخاطئ. يسمّي تلميحه الفروق.

</ShotLegend>

لا يعرض عامل التصفية <Ui i18n="panel.keysTree.filterDivergent">Language mismatch</Ui> إلا هذه المفاتيح.

</SideBySide>

## تفاصيل {#good-to-know}

- الترجمة الفارغة لا يُنبَّه إليها أبدًا: إنها ترجمة ناقصة.
- المزخرف المعطّل يخرج من المراقبة.
- إن كانت كل اللغات معلّمة، فاللغة الرئيسية هي التي فقدت الرمز.

## صفحات ذات صلة {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/translation-status settings/app-settings settings/project-settings" />
