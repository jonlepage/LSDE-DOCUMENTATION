---
title: "مهام LLM"
description: "المهام المرفقة، ورسالة النظام، والمهام المخصصة لمشروع، والسياقات المرفقة."
outline: [2, 3]
verified: "2.9.1"
---

# مهام LLM

المهمة تعليمة تُرسل إلى LLM مع نص من اللعبة، ويعود الرد اقتراحًا. النص المعروض على الشاشة هو بالضبط ما يُرسل.

## المهام المرفقة {#built-in}

| المهمة | الأثر |
|---|---|
| <Ui i18n="task.translate">Translate</Ui> | يكتب لغة السطر انطلاقًا من لغة المرجع |
| <Ui i18n="task.correct">Correct</Ui> | يصحح الإملاء والنحو والترقيم |
| <Ui i18n="task.rewrite">Rewrite</Ui> | يحتفظ بالمعنى ويغيّر الصياغة |
| <Ui i18n="task.lengthen">Lengthen</Ui> · <Ui i18n="task.shorten">Shorten</Ui> | يوسّع النص أو يختصره، بنسبة تختارها |
| <Ui i18n="task.continue">Continue</Ui> | يأخذ النص الموجود ويكمله |
| <Ui i18n="task.fill">Fill in</Ui> | يكتب النص الذي يدل عليه مسار المفتاح |
| <Ui i18n="task.compose">Compose</Ui> | يكتب النص انطلاقًا مما يحتويه المشروع |
| <Ui i18n="task.annotate">Annotate</Ui> | يكتب ملاحظة سطر الحوار، حيث لا توجد ملاحظة |

لمهمتين زرّهما الخاص: [الملخصات](/ar/writing/key-summary)، و<Ui i18n="task.improveSpeech">Improve for TTS</Ui> ([الدبلجة](/ar/voice/voices)).

## الإعدادات {#settings}

<Ui i18n="panel.appSettings.title">App settings</Ui> ← <Ui i18n="common.aiTasks">AI tasks</Ui>. تسري هذه الإعدادات على كل المشاريع.

<DocShot id="llm-tasks/built-in" alt="شاشة AI tasks: رسالة النظام، وقائمة المهام، وتعليمة الترجمة مفتوحة" />

<ShotLegend for="llm-tasks/built-in">

1. <Ui i18n="panel.appSettings.rulesTitle">System message</Ui>: القواعد المرسلة مع كل مهمة.
2. تعليمة المهمة، قابلة للتعديل، مع عدد كلماتها ورموزها.
3. ينسخ <Ui i18n="panel.appSettings.taskCopyRequest">Copy request</Ui> الاستدعاء الكامل، مع رسالة النظام.
4. يعيد <Ui i18n="common.reset">Reset</Ui> التعليمة المرفقة. يميّز مثلثٌ التعليمةَ المعدَّلة.
5. <Ui i18n="panel.appSettings.taskEnabled">Offer this task</Ui>: عند إلغاء التحديد تغادر المهمة القوائم.

</ShotLegend>

التعليمات المرفقة مكتوبة بالفرنسية، ويجيب النموذج بلغة السطر.

## المهام المخصصة {#custom}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> ← <Ui i18n="panel.projectSettings.sectionCustomTasks">Custom tasks</Ui> ← <Ui i18n="common.aiTask">AI task</Ui>. تُحفظ في ملف `.lsde`.

<DocShot id="llm-tasks/custom" alt="مهمة مخصصة: الاسم، والوصف، والتعليمة مع رموزها، والسياقات المرفقة" />

<ShotLegend for="llm-tasks/custom">

1. الاسم المعروض في القائمة، وخانة تفعيل المهمة.
2. <Ui i18n="panel.projectSettings.customTaskRowNote">What it does</Ui>: تلميح المهمة في القائمة.
3. <Ui i18n="panel.projectSettings.customTaskRowInstruction">Instruction</Ui>، مع رموزها: `$key`، `$speaker`، `$sourceLang`، `$targetLang`، `$project`، `$note`.
4. <Ui i18n="panel.projectSettings.customTaskRowContext">Attached context</Ui>: ما يُرسل مع النص، وتقدير الرموز.

</ShotLegend>

| السياق | الوزن |
|---|---|
| <Ui i18n="customTask.contextKeyPath">The key path</Ui>، <Ui i18n="customTask.contextMarkers">The text markers</Ui> | خفيف |
| <Ui i18n="customTask.contextKeyProperties">The key properties</Ui>، <Ui i18n="customTask.contextSpeakerCard">The speaker's card</Ui>، <Ui i18n="customTask.contextKeySummary">The key summary</Ui> | متوسط |
| <Ui i18n="customTask.contextOtherLocales">The other languages</Ui>، <Ui i18n="customTask.contextSiblingTexts">The neighbouring texts</Ui> | ثقيل |
| <Ui i18n="customTask.contextProjectKeyPaths">The project key paths</Ui>، <Ui i18n="customTask.contextAllCards">Every card</Ui> | ثقيل جدًا |

- السياق الذي لا يستطيع المشروع توفيره (لا شخصية، لا ملخص) يُحذف.
- المهمة التي بلا اسم أو بلا تعليمة لا تظهر في أي قائمة، ويشير مثلث إلى ذلك على بطاقتها.

## صفحات ذات صلة {#related}

<PageCards pages="translation/translate-with-llm translation/pending-changes ai/llm-providers writing/key-summary voice/voices" />
