---
title: "شاشة الترحيب"
description: "إنشاء مشروع أو فتحه، والمشاريع الأخيرة، ولغة الواجهة، ومشاريع العرض."
outline: [2, 3]
verified: "2.9.1"
---

# شاشة الترحيب

الشاشة التي تظهر حين لا يكون أي مشروع مفتوحًا.

<DocShot id="welcome-screen/welcome" alt="شاشة الترحيب في LSDE" />

<ShotLegend for="welcome-screen/welcome">

1. لغتا العمل. اللغة رقم 1 هي لغة الواجهة، و<kbd>F1</kbd> يبدّل بينهما.
2. <Ui i18n="welcome.card.loadProject.title">Load a project</Ui>: يفتح ملف `.lsde`.
3. <Ui i18n="welcome.card.newProject.title">New project</Ui>. راجع [المشروع الأول](/ar/getting-started/first-project).
4. <Ui i18n="welcome.card.demoProject.title">Demo project</Ui>
5. <Ui i18n="welcome.recent.title">Recent projects</Ui>
6. <Ui i18n="welcome.whatsNew">What's new</Ui>، <Ui i18n="feature.documentation">Documentation</Ui>، <Ui i18n="welcome.support">Support</Ui>.

</ShotLegend>

## المشاريع الأخيرة {#recent}

| الإجراء | الأثر |
|---|---|
| <Ui i18n="welcome.recent.pin">Pin</Ui> | يحمي المدخل من <Ui i18n="welcome.recent.clear">Clear history (keeps pinned)</Ui>. |
| <Ui i18n="welcome.recent.reveal">Show in folder</Ui> | يُظهر الملف في مستكشف الملفات. |
| <Ui i18n="welcome.recent.forget">Remove from list</Ui> | يحذف المدخل. |

القائمة بلا حدّ. المدخل الذي اختفى ملفه يُحذف عند النقر عليه. يبيّن عمود الإصدار إصدار LSDE الذي كتب الملف.

## مشاريع العرض {#demo-projects}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="welcome-screen/demo-projects" alt="نافذة مشاريع العرض" />
</template>

1. البحث <Zone for="welcome-screen/demo-projects" n="1" />، في الاسم والوصف.
2. عوامل التصفية حسب التقنية <Zone for="welcome-screen/demo-projects" n="2" />، ويمكن الجمع بينها.
3. بطاقة المشروع <Zone for="welcome-screen/demo-projects" n="3" />: التقنية، والمحتوى، واللغات، والإصدار.

لا يُعدَّل المشروع المرفق أبدًا: يسأل الحفظ الأول عن مكان حفظ نسختك.

</SideBySide>

لإضافة مشروع عرض، ضع ملف `.lsde` في المجلد المبيّن أسفل النافذة (<Ui i18n="common.revealFolder">Show folder</Ui>).

## صفحات ذات صلة {#related}

<PageCards pages="getting-started/first-project getting-started/project-file getting-started/license settings/app-settings" />
