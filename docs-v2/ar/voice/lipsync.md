---
title: "مزامنة الشفاه"
description: "توقيتات أصوات التسجيل، والتصحيحات لكل مقطع لفظي، وأفواه اللعبة، وملف .lipsync.json."
outline: [2, 3]
verified: "2.10.0"
---

# مزامنة الشفاه

يحسب LSDE توقيت كل صوت في التسجيل المختار، وتحرّك اللعبة الأفواه انطلاقًا من الملف المسلَّم. افتراضيًا، يجري الحساب على الجهاز، بلا تكلفة.

## اللوحة {#panel}

<DocShot id="lipsync/panel" alt="لوحة مزامنة الشفاه: التسجيل، والمحرك، والوجه المتحرك، والخط الزمني، والتشغيل" />

<ShotLegend for="lipsync/panel">

1. <Ui i18n="lipsync.take">Take</Ui>: التسجيل المختار المحلَّل، حسب الشخصية واللغة والجزء.
2. <Ui i18n="lipsync.calibration.engine">Engine</Ui> الذي يضع الأصوات في الزمن. يأخذ <Ui i18n="lipsync.engineName.auto">Automatic (recommended)</Ui> أفضل المتاح.
3. الوجه والنص، متحركان أثناء التشغيل.
4. الخط الزمني: مستوى الصوت، والكلمات، والمقاطع اللفظية، والأفواه، والأنفاس. تكبّر عجلة الفأرة.
5. التشغيل، و<Ui i18n="lipsync.repeat">Loop</Ui>، وسرعة الاستماع (بلا أثر على الملف)، ومستوى الصوت.

</ShotLegend>

| المحرك | مصدر التوقيتات |
|---|---|
| <Ui i18n="lipsync.engineName.provider">ElevenLabs — included</Ui> | يعيدها ElevenLabs مع التسجيل، بلا تكلفة إضافية |
| <Ui i18n="lipsync.engineName.alignment">ElevenLabs — standalone</Ui> | محاذاة مدفوعة، لصوت مستورد؛ ليست تلقائية أبدًا |
| <Ui i18n="lipsync.engineName.nativeGuided">Local, using the text</Ui> | محرك LSDE، موجَّهًا بالنص |
| <Ui i18n="lipsync.engineName.nativeFree">Local, without the text</Ui> | الإشارة وحدها: أقل دقة، وصالح لأي لغة |

## التصحيحات {#corrections}

<DocShot id="lipsync/syllables" alt="قائمة المقاطع اللفظية: مقطع مستهدف، مع إجراءات تصحيحه" />

<ShotLegend for="lipsync/syllables">

1. مقطع لفظي: الرتبة، والنص، والتوقيت، والانفتاح. النقرة تستهدفه وتنقل التشغيل إليه.
2. الإزاحات: 20 ms، أو 100 ms له ولما يليه. الزر الأخير يلغي التصحيح.
3. الفم، حين لا يكون فم المحرك هو الصحيح.

</ShotLegend>

يرتبط التصحيح بالنص: يبقى بعد تغيير المحرك. يزيل <Ui i18n="lipsync.correct.clearAll">Undo all</Ui> كل تصحيحات التسجيل.

## المعايرة {#calibration}

تضبط المعايرة سطر الحوار المعروض. أما الإعداد الافتراضي لشخصية فيُضبط في إعدادات المشروع، بجانب صوتها.

| الإعداد | الأثر |
|---|---|
| <Ui i18n="lipsync.calibration.blend">Responsiveness</Ui> | زمن الانتقال من شكل إلى آخر |
| <Ui i18n="lipsync.calibration.amplitude">Amplitude</Ui> | انفتاح الفم حسب شدة الصوت |
| <Ui i18n="lipsync.calibration.closeGap">Close after</Ui> | مدة الصمت التي تغلق الفم |
| <Ui i18n="lipsync.calibration.offset">Offset</Ui> | يزيح المسار كله في الزمن |
| <Ui i18n="lipsync.calibration.detectHeld">Detect held sounds</Ui> | يرصد حروف العلة الطويلة على نحو غير طبيعي |

تنفتح الإعدادات الدقيقة تحت <Ui i18n="lipsync.calibration.placementGroup">Placement</Ui>، <Ui i18n="lipsync.calibration.blinkGroup">Gaze</Ui>.

## أفواه اللعبة {#mouths}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> ← <Ui i18n="feature.voices">Voices</Ui> ← <Ui i18n="panel.projectSettings.sectionMouths">Mouths</Ui>.

<DocShot id="lipsync/mouths" alt="قسم الأفواه: القاموس، والسمة، وتصدير اللوحة واستيرادها، وشبكة الأشكال" />

<ShotLegend for="lipsync/mouths">

1. <Ui i18n="common.dictionary">Dictionary</Ui>: أي الأفواه موجودة، وأي الأصوات يغطيها كل منها.
2. <Ui i18n="common.theme">Theme</Ui>، وسماكة الخط، والألوان: رسم المعاينة، بلا أثر على الملف المسلَّم.
3. <Ui i18n="mouths.exportSheet">Export</Ui>، <Ui i18n="common.import">Import</Ui> اللوحة: يُعاد رسمها في برنامج رسم، ثم يُعاد استيرادها.
4. شكل: خانته تبقيه أو تزيله، وأصواته مسرودة تحته. الشكل المُزال يحيل أصواته إلى شكل آخر.

</ShotLegend>

| القاموس | الاستخدام |
|---|---|
| <Ui i18n="mouths.dictionaryName.prestonBlair9">Preston Blair · 9 shapes (2D cartoon)</Ui> | الرسوم المتحركة ثنائية الأبعاد؛ الافتراضي |
| <Ui i18n="mouths.dictionaryName.ovr15">Meta OVRLipSync · 15 visemes (3D rigs)</Ui> | الشخصيات ثلاثية الأبعاد في Unity وUnreal |
| <Ui i18n="mouths.dictionaryName.azure22">Azure · 22 visemes (phonetic reference)</Ui> | الأدق |

## الملف المسلَّم {#export}

تُحفظ المسارات المحسوبة في المشروع: إعادة فتح مشروع لا تعيد حسابها. والإصدار الجديد من المحرك يعيد حسابها مرة واحدة، عند الطلب.

عند تصدير الصوت، يتلقى كل تسجيل محسوب ملف `<name>.lipsync.json` بجانب صوته. يحمل التوقيتات، والنص، والأفواه بالأعراف الثلاثة. راجع [الدبلجة](/ar/voice/voices#export).

## صفحات ذات صلة {#related}

<PageCards pages="voice/voices scenes/blueprint-reader scenes/graph-export integration/unity integration/runtime" />
