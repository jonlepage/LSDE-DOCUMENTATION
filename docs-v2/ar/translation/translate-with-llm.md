---
title: "الترجمة عبر LLM"
description: "ترجمة مفتاح أو مجلد أو جزء من نص عبر LLM، ثم مراجعة كل اقتراح."
outline: [2, 3]
verified: "2.9.1"
---

# الترجمة عبر LLM

يكتب <Ui i18n="task.translate">Translate</Ui> كل لغة انطلاقًا من لغة المرجع. لا يدخل شيء إلى المشروع قبل نقرة على <Ui i18n="common.accept">Accept</Ui>.

## على مفتاح {#key}

<SideBySide media="right" width="340px">
<template #media>
<DocShot id="translate-with-llm/menu" alt="قائمة المهام مفتوحة من ترويسة كتلة في المحرر" />
</template>

<ShotLegend for="translate-with-llm/menu">

1. شرارة ترويسة الكتلة، تظهر عند التمرير.
2. <Ui i18n="task.translate">Translate</Ui>. المهام الأخرى في [مهام LLM](/ar/ai/llm-tasks).

</ShotLegend>

تستهدف القائمة المفتاح كله، في كل لغاته.

</SideBySide>

## التأكيد {#confirm}

<DocShot id="translate-with-llm/confirm" alt="نافذة تأكيد المهمة: أربعة أسطر، سطر لكل لغة، واحد منها فقط محدد" />

<ShotLegend for="translate-with-llm/confirm">

1. الأسطر المستبعدة: لغة المرجع (سهم) والترجمات المكتوبة من قبل (علامة صح).
2. السطر المحدد يُرسل في طلب واحد. ويمكن تحديد السطر المستبعد يدويًا.
3. <Ui i18n="modal.confirmTask.note">Instruction for this run (optional)</Ui>: يُضاف إلى تعليمات المهمة.
4. <Ui i18n="modal.confirmTask.grouped">Grouped sending</Ui>: حتى 20 مفتاحًا في الطلب الواحد، ولكل منها اقتراحه.
5. <Ui i18n="modal.confirmTask.run">Run 1 task(s)</Ui>: يحسب الزر المهام التي ستُرسل.

</ShotLegend>

## على مجلد أو مشهد {#folder}

النقر بالزر الأيمن على مجلد ← <Ui i18n="keyMenu.batchTasks">Batch tasks</Ui>. ويُترجم المشهد بالطريقة نفسها، عبر مجلده تحت `__blueprints__`.

<DocShot id="translate-with-llm/batch" alt="تأكيد ترجمة دفعة، وقواعد التصفية مفتوحة" />

<ShotLegend for="translate-with-llm/batch">

1. القواعد التي تستبعد أسطرًا، محددة مسبقًا حسب المهمة.
2. <Ui i18n="modal.confirmTask.maxDepth">Maximum nesting level</Ui>: القيمة `0` تنزل في الشجرة الفرعية كلها.
3. <Ui i18n="modal.confirmTask.ignorePattern">Exclusion pattern</Ui>: يستبعد المسارات المطابقة. يفصل `|` بين عدة أنماط، ويقرؤها `*` كتعبير نمطي.
4. عدد الأسطر المحددة من المجموع.

</ShotLegend>

| الخيار | الأثر |
|---|---|
| <Ui i18n="modal.confirmTask.rule.skipKeysHiddenByTreeFilter">Skip keys hidden by the tree</Ui> | لا تُرسل إلا المفاتيح التي تعرضها الشجرة. ومع عامل التصفية <Ui i18n="panel.keysTree.filterOutdated">Outdated translations</Ui> لا يُعاد إلا ترجمة هذه. |
| <Ui i18n="modal.confirmTask.applyToAllTasks">Apply these rules to every task</Ui> | تُطبَّق القواعد الحالية على كل المهام. |
| <Ui i18n="modal.confirmTask.restoreDefaults">Factory settings</Ui> | يعيد القواعد الافتراضية للمهمة. |

## على جزء من نص {#range}

حدد مقطعًا في صف، ثم النقر بالزر الأيمن ← <Ui i18n="common.aiTasks">AI tasks</Ui>. لا يُرسل إلا هذا المقطع، بهذه اللغة، ويعود الرد إلى مكانه (<Ui i18n="modal.confirmTask.range">Range 9 to 34</Ui>).

## الطابور {#queue}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="translate-with-llm/running" alt="شجرة المفاتيح: المفتاح المترجم ومجلداته معلّمة بالأصفر" />
</template>

<ShotLegend for="translate-with-llm/running">

1. المفتاح الجاري، مقفل حتى صدور القرار.
2. تحمل مجلداته العلامة نفسها، حتى وهي مطوية.

</ShotLegend>

</SideBySide>

تُرسل المهام واحدة تلو الأخرى، بالترتيب. راجع [التغييرات المعلّقة](/ar/translation/pending-changes).

## الاقتراح {#compare}

<DocShot id="translate-with-llm/compare" alt="صف ياباني: المصدر الإنجليزي على اليسار، والترجمة المقترحة على اليمين" />

<ShotLegend for="translate-with-llm/compare">

1. المصدر. تعود أسهمه إلى الاقتراحات السابقة.
2. الاقتراح، مع الكلمات المضافة والمحذوفة.
3. تعليمة، ثم <Ui i18n="panel.dialogEditor.taskRetry">Retry</Ui>: تنطلق المهمة نفسها مجددًا مع هذا التوضيح.
4. مدة الطلب ورموزه (tokens): الإدخال، والإخراج، والتخزين المؤقت، والمجموع.
5. <Ui i18n="common.refuse">Refuse</Ui>، <Ui i18n="common.accept">Accept</Ui>.

</ShotLegend>

النقر على تغيير يستبعده قبل قبول الباقي.

## تفاصيل {#good-to-know}

- يُختار المزوّد في [مزوّدو LLM](/ar/ai/llm-providers). من دون مفتاح API، يجيب LLM الافتراضي في نافذة ويب.
- يبقى الاقتراح العائد بعد إغلاق المشروع.
- يستبعد <Ui i18n="modal.confirmTask.rule.skipApprovedOutput">Skip approved translations</Ui> الترجمات المعتمدة.
- يزيل <Ui i18n="appSettings.aiFeaturesHidden">Hide AI</Ui>، في إعدادات التطبيق، هذه القوائم.

## صفحات ذات صلة {#related}

<PageCards pages="translation/pending-changes ai/llm-tasks ai/llm-providers translation/translation-status writing/keys-tree" />
