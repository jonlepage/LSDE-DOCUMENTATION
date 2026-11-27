---
title: "قارئ المشهد"
description: "تشغيل مشهد كما في اللعبة: مربع الحوار، والخيارات، وخصائص التنفيذ، والسجل."
outline: [2, 3]
verified: "2.9.1"
---

# قارئ المشهد

يعيد القارئ تشغيل المشهد المفتوح كما سيفعل محرك اللعبة. ولا يكتب أبدًا في المشروع.

يفتحه <Ui i18n="panel.blueprints.actionOpenReader">Open the reader</Ui>، في عمود إجراءات اللوحة. تبدأ القراءة من الكتلة المحددة، وإلا فمن نقطة بداية المشهد (النجمة).

## سطر الحوار {#line}

<DocShot id="blueprint-reader/line" alt="قارئ المشهد: سطر حوار معروض مع وجه الشخصية واسمها، والسجل تحته" />

<ShotLegend for="blueprint-reader/line">

1. التشغيل والإيقاف. يوجد <Ui i18n="panel.blueprintReader.pause">Pause</Ui> بجانبهما.
2. <Ui i18n="panel.blueprintReader.back">Back to the previous line</Ui>.
3. <Ui i18n="panel.blueprintReader.music">Load background music</Ui>. لا تدخل في المشروع.
4. <Ui i18n="panel.blueprintReader.auto">Auto-advance</Ui>: ينتقل إلى الكتلة التالية دون انتظار النقرة، إلا على كتلة `waitInput`.
5. <Ui i18n="panel.blueprintReader.natives">Native props</Ui>: يطبّق `delay`، `timeout`، `waitInput`، `isAsync`، `debug` و`waitForBlocks`. عند إلغاء التحديد تتقدم القراءة خطوة بخطوة.
6. <Ui i18n="panel.blueprintReader.speed">Reading speed, in characters per second</Ui>.
7. <Ui i18n="panel.blueprintReader.language">Language played, in the reader only</Ui>.
8. متغيرات المشهد: حالة اللعب التي تقرؤها الشروط والموجّهات.
9. مربع الحوار: الوجه، واسم الشخصية، وسطر الحوار.
10. السجل: سطر لكل كتلة مُجتازة، مع الوقت المنقضي. النقرة تنقل إلى الكتلة في اللوحة.

</ShotLegend>

| الإجراء | الأثر |
|---|---|
| النقر أثناء العرض | يعرض سطر الحوار كاملًا دفعة واحدة |
| النقر على سطر مكتمل | يتابع إلى الكتلة التالية |
| النقر بالزر الأيمن | يعود إلى السطر السابق |

## الاختيار {#choice}

<DocShot id="blueprint-reader/choice" alt="قارئ المشهد على كتلة اختيار: خياران معروضان على اللاعب" />

<ShotLegend for="blueprint-reader/choice">

1. خيار، باللغة المشغَّلة. النقرة تأخذ مخرجه.
2. الخيار الآخر.
3. كتلة الاختيار الجارية، في السجل.

</ShotLegend>

## النهاية والصوت {#good-to-know}

- على كتلة بلا مخرج موصول تتوقف القراءة: <Ui i18n="panel.blueprintReader.hintEnd">No wired exit: the run stops here.</Ui>
- المشهد الذي بلا نقطة بداية لا ينطلق: علّم كتلة كمدخل في اللوحة.
- سطر الحوار المدبلج يُسمع تسجيله، ويتحرك الوجه إن كان للتسجيل [مزامنة شفاه](/ar/voice/lipsync). من دون تسجيل: <Ui i18n="panel.blueprintReader.voiceMissing">No voice in fr</Ui>.

## صفحات ذات صلة {#related}

<PageCards pages="scenes/blueprints scenes/graph-export voice/voices voice/lipsync" />
