---
title: "Blueprints"
description: "مشهد من كتل متصلة: أنواع الكتل، وإجراءات اللوحة، والترتيبات التلقائية."
outline: [2, 3]
verified: "2.9.1"
---

# Blueprints

المشهد مخطط (graph) من كتل تربطها وصلات. كل مشهد مجلد داخل `__blueprints__`، وكل كتلة مفتاح (`DIALOG-001`).

## الشاشة {#window}

يجمع تخطيط <Ui i18n="layouts.factoryBlueprint">BLUEPRINT</Ui> كل ما يلزم لبناء مشهد.

<DocShot id="blueprints/window" alt="تخطيط BLUEPRINT: شجرة المشاهد، واللوحة، والخصائص، ومحرر الحوار" />

<ShotLegend for="blueprints/window">

1. مشاهد المشروع وكتلها.
2. عمود الإجراءات: <Ui i18n="panel.blueprints.actionTemplate">Create from a block template</Ui>، <Ui i18n="common.undo">Undo</Ui>، <Ui i18n="common.redo">Redo</Ui>، <Ui i18n="panel.blueprints.actionAi">Generate with AI</Ui>، <Ui i18n="panel.blueprints.actionOpenReader">Open the reader</Ui>.
3. عدد كتل المشهد، حسب النوع.
4. ملخص الاختصارات، حسب التحديد. يخفيه <kbd>H</kbd>.
5. <Ui i18n="panel.blueprints.settingsTitle">Graph settings</Ui>: الشبكة، والالتصاق، والقصور الذاتي، والوصلات، والخريطة المصغرة، والتصدير كصورة.
6. <Ui i18n="panel.blueprints.layoutsTitle">Auto layouts</Ui> للمشهد.
7. خصائص الكتلة المحددة ونصها، في كل اللغات.

</ShotLegend>

## الكتل {#blocks}

<DocShot id="blueprints/scene" alt="مشهد من خمس كتل: سطر حوار، واختيار بخيارين، وردّان، وملاحظة" />

| المفتاح | النوع | المحتوى | المخارج |
|---|---|---|---|
| <kbd>D</kbd> | <Ui i18n="panel.blueprints.kindDialog">Dialogue</Ui> | سطر حوار مترجم والشخصية التي تقوله | واحد |
| <kbd>C</kbd> | <Ui i18n="panel.blueprints.kindChoice">Choice</Ui> | خيارات اللاعب، كل منها مترجم | واحد لكل خيار |
| <kbd>B</kbd> | <Ui i18n="panel.blueprints.kindCondition">Condition</Ui> | حالات تُختبر بالترتيب: أول حالة صحيحة تفوز | واحد لكل حالة + الافتراضي |
| <kbd>R</kbd> | <Ui i18n="panel.blueprints.kindRouter">Router</Ui> | حالات تُختبر كلها: كل حالة صحيحة تطلق مسارها | واحد لكل حالة + `then`، `catch` |
| <kbd>A</kbd> | <Ui i18n="panel.blueprints.kindAction">Action</Ui> | استدعاءات لدوال محرك اللعبة | `then`، `catch` |
| <kbd>N</kbd> | <Ui i18n="panel.blueprints.kindNote">Note</Ui> | نص للفريق، لا يُصدَّر أبدًا | لا شيء |

- مع كتلة محددة، تُربط الكتلة الجديدة بمخرجها النشط. ومن دون تحديد تظهر حرة في وسط العرض.
- رقم الكتلة المحذوفة لا يُعاد استخدامه أبدًا.
- إعادة تسمية مشهد تعيد تسمية مفاتيح كتله.
- تظهر سطور الحوار باهتة في شجرة المفاتيح: تُترجم هناك، لكنها تُنشأ وتُحذف من اللوحة.

## الإجراءات {#gestures}

| الإجراء | الأثر |
|---|---|
| عجلة الفأرة | تكبير حول المؤشر |
| السحب بالزر الأيمن أو الأوسط | يحرّك العرض |
| النقر بالزر الأيمن | يفتح قائمة العنصر الذي تحت المؤشر |
| السحب من مخرج | يمدّ وصلة، تُفلت على كتلة |
| سحب كتلة | يحرّك التحديد، مع الالتصاق والأدلة |
| النقر المزدوج | يكتب في سطر الحوار أو الخيار الذي تحت المؤشر |
| <kbd>F</kbd> | <Ui i18n="panel.blueprints.fit">Fit to content</Ui> |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> · <kbd>Esc</kbd> · <kbd>Delete</kbd> | تحديد الكل · إلغاء التحديد · الحذف |
| <kbd>↑</kbd> <kbd>↓</kbd> | <Ui i18n="panel.blueprints.hintPort">Active exit</Ui> للكتلة المحددة |
| <kbd>←</kbd> <kbd>→</kbd> | <Ui i18n="panel.blueprints.hintFollow">Follow the wires</Ui> من كتلة إلى أخرى |
| <kbd>Ctrl</kbd> + سهم | <Ui i18n="panel.blueprints.hintNudge">Move the block</Ui> |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | تراجع، في المشهد المفتوح فقط |

## قائمة اللوحة {#menu}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="blueprints/menu" alt="قائمة النقر بالزر الأيمن على فراغ اللوحة، والقائمة الفرعية New مفتوحة" />
</template>

<ShotLegend for="blueprints/menu">

1. <Ui i18n="panel.blueprints.newBlock">New</Ui>: ينشئ كتلة تحت المؤشر.
2. أنواع الكتل الستة، مع حرف كل منها.

</ShotLegend>

القائمة نفسها تشغّل أو تطفئ <Ui i18n="panel.blueprints.snap">Snap to grid</Ui>، <Ui i18n="panel.blueprints.settingsMinimap">Minimap</Ui>، <Ui i18n="panel.blueprints.settingsMainTrack">Main track number</Ui>، <Ui i18n="common.shortcuts">Shortcuts</Ui>.

</SideBySide>

## الترتيبات التلقائية {#layouts}

<SideBySide media="left" width="60px">
<template #media>
<DocShot id="blueprints/layouts" alt="عمود الترتيبات التلقائية" />
</template>

| الترتيب | الأثر |
|---|---|
| <Ui i18n="panel.blueprints.layoutFlow">Flow</Ui> | يرتب في أعمدة حسب العمق، بأقل عدد من التقاطعات |
| <Ui i18n="panel.blueprints.layoutTree">Tree</Ui> | يخصص شريطًا لكل فرع |
| <Ui i18n="panel.blueprints.layoutLanes">Lanes</Ui> | يضع كل شخصية على خطها |
| <Ui i18n="common.grid">Grid</Ui> | يرتب حسب الاسم، دون النظر إلى الوصلات |
| <Ui i18n="panel.blueprints.layoutCompact">Compact</Ui> | يحتفظ بالترتيب ويزيل الفراغات |
| <Ui i18n="panel.blueprints.spaceIn">Tighten</Ui>، <Ui i18n="panel.blueprints.spaceOut">Spread out</Ui> | يغيّر كل المسافات درجةً واحدة |

</SideBySide>

الكتلة المقفلة لا تتحرك أبدًا: تترتب الكتل الأخرى حولها.

## صفحات ذات صلة {#related}

<PageCards pages="scenes/blueprint-reader scenes/sequence-generation scenes/graph-export writing/variables writing/dialog-editor" />
