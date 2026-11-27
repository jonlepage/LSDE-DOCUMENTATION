---
title: "مساحة العمل"
description: "اللوحات، والتبويبات، والنوافذ المنفصلة، والتخطيطات المحفوظة، وقائمة View."
outline: [2, 3]
verified: "2.9.1"
---

# مساحة العمل

تتكوّن مساحة العمل من لوحات مرتبة في خلايا، لكل منها تبويب.

<DocShot id="workspace/window" alt="نافذة LSDE، تخطيط الكتابة" />

<ShotLegend for="workspace/window">

1. قوائم التطبيق.
2. تشير النقطة إلى تعديلات غير محفوظة.
3. التخطيطات المحفوظة.
4. اختصارات اللوحات: النقرة تفتح اللوحة أو تغلقها.
5. تبويبات الخلية.
6. تذييل النافذة: العدّادات، والتغييرات المعلّقة، ومزوّدو LLM.

</ShotLegend>

## اللوحات {#panels}

- التبويب المسحوب إلى شريط تبويبات آخر ينضم إليه.
- تغيّر الفواصل حجم الخلايا.
- إغلاق لوحة لا يُضيّع شيئًا: محتواها في المشروع.
- القائمة الكاملة للوحات في View ← <Ui i18n="viewMenu.panels">Panels</Ui>.

<SideBySide media="right" width="220px">
<template #media>
<DocShot id="workspace/tab-bar" alt="أزرار في طرف شريط التبويبات" />
</template>

عند التمرير بالمؤشر تظهر ثلاثة أزرار في طرف شريط التبويبات:

<ShotLegend for="workspace/tab-bar">

1. <Ui i18n="dock.detachView">Detach view into a window</Ui>
2. <Ui i18n="dock.maximize">Maximize panel</Ui>
3. <Ui i18n="common.advancedActions">Advanced actions</Ui>

</ShotLegend>
</SideBySide>

## النافذة المنفصلة {#detach}

يبقى التحديد مشتركًا مع النافذة الرئيسية.

| الزر | الأثر |
|---|---|
| <Ui i18n="dock.reattachView">Bring the view back into the layout</Ui> | تعود اللوحة إلى مكانها. |
| <Ui i18n="dock.detachedWindow.pinOnTop">Keep in front of other windows</Ui> | تبقى النافذة فوق النوافذ الأخرى. |
| علامة الإغلاق | تغلق اللوحة. عند إعادة فتحها تعود إلى نافذتها. |

النافذة التي بقيت على شاشة مفصولة تعود عند التشغيل إلى شاشة ظاهرة.

## قائمة اللوحة {#system-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/system-menu" alt="قائمة الإجراءات المتقدمة للوحة" />
</template>

تسرد <Ui i18n="common.advancedActions">Advanced actions</Ui> إجراءات اللوحة، ثم:

<ShotLegend for="workspace/system-menu">

1. سؤال عن هذه اللوحة، يُجهَّز في [المساعدة](/ar/ai/assistant) دون إرساله.
2. <Ui i18n="feature.documentation">Documentation</Ui>
3. <Ui i18n="viewMenu.panels">Panels</Ui>

</ShotLegend>

يسرد <Ui i18n="common.restoreDefaults">Restore defaults</Ui> ما سيُعاد ضبطه قبل التنفيذ.

</SideBySide>

## التخطيطات {#layouts}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="workspace/layouts-menu" alt="قائمة التخطيطات المحفوظة" />
</template>

كل شارة تستعيد تخطيطًا. أربعة منها مرفقة: الكتابة، وblueprint، والصوت، والإعدادات. يشمل التخطيط النوافذ المنفصلة.

<ShotLegend for="workspace/layouts-menu">

1. <Ui i18n="layouts.new">New layout</Ui>: يحفظ الترتيب الحالي باسم.
2. <Ui i18n="layouts.load">Load a layout</Ui>، أو تعديله، أو حذفه.
3. <Ui i18n="layouts.compact">Compact display</Ui>: لا يبقى في الترويسة إلا هذه القائمة.
4. <Ui i18n="layouts.lockOrder">Lock the order</Ui>: لا تعود الشارات تتحرك بالفأرة.
5. <Ui i18n="viewMenu.restoreLayout">Restore the original layout</Ui>: يعيد اللوحات والتخطيطات الأربعة المرفقة، بعد التأكيد.

</ShotLegend>
</SideBySide>

## قائمة View {#view-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/view-menu" alt="قائمة View" />
</template>

<ShotLegend for="workspace/view-menu">

1. <Ui i18n="viewMenu.panels">Panels</Ui>
2. <Ui i18n="feature.zenMode">Focus mode</Ui>: <Ui i18n="viewMenu.zenOff">Show everything</Ui>، <Ui i18n="viewMenu.zenPanels">Without panel headers</Ui>، <Ui i18n="viewMenu.zenFull">Nothing around</Ui>. ينتقل <kbd>F11</kbd> من وضع إلى آخر.
3. <Ui i18n="common.theme">Theme</Ui>
4. <Ui i18n="viewMenu.layouts">Layouts</Ui>

</ShotLegend>
</SideBySide>

عند الإغلاق يحتفظ LSDE بالتخطيط، والنوافذ المنفصلة، وموضعك في المشروع.

## صفحات ذات صلة {#related}

<PageCards pages="getting-started/project-file settings/app-settings ai/assistant resources/shortcuts" />
