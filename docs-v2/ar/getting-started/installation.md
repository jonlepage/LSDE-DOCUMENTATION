---
title: "التثبيت"
description: "تنزيل LSDE وتثبيته وتحديثه."
outline: [2, 3]
verified: "2.9.1"
---

# التثبيت

يعمل LSDE على Windows.

## التثبيت {#install}

<Steps>

1. نزّل المثبّت من [lepasoft.com](https://lepasoft.com/en/software/ls-dialog-editor#download).
2. شغّله واختر مجلد التثبيت.

</Steps>

لفتح ملفات `.lsde` بنقرة مزدوجة وقبول روابط `lsde://`: <Ui i18n="common.help">Help</Ui> ← <Ui i18n="menuItem.windowsIntegration">Windows integration</Ui>.

يطلب التشغيل الأول ترخيصًا أو فترة تجربة. راجع [الترخيص](/ar/getting-started/license).

## التحديث {#update}

عند صدور إصدار جديد تظهر شارة في تذييل النافذة. يفتح <Ui i18n="common.help">Help</Ui> ← <Ui i18n="menuItem.checkUpdates">Check for updates</Ui> الشاشة نفسها.

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="installation/update-screen" alt="شاشة تحديث البرنامج" />
</template>

<ShotLegend for="installation/update-screen">

1. <Ui i18n="update.installedVersion">Installed version</Ui> و<Ui i18n="update.newVersion">New version</Ui>.
2. الإصدارات المنشورة مع ملاحظاتها وتاريخها وحجمها.
3. <Ui i18n="update.option.checkAtStartup">Check on startup</Ui> و<Ui i18n="update.option.offerPrereleases">Offer prereleases</Ui>.

</ShotLegend>

</SideBySide>

| الزر | الأثر |
|---|---|
| <Ui i18n="update.installNow">Update now</Ui> | ينزّل الإصدار، ويستبدل الملفات في نافذة طرفية، ثم يعيد تشغيل LSDE. |
| <Ui i18n="update.ignoreThisVersion">Skip this version</Ui> | لن يُقترح هذا الإصدار بعد ذلك. |
| <Ui i18n="common.later">Later</Ui> | سيُقترح الإصدار عند التشغيل التالي. |

::: warning الترخيص
لا تُثبَّت إلا الإصدارات الصادرة خلال فترة تحديثات الترخيص. بعدها يصبح الزر <Ui i18n="update.renewToUpdate">Renew to update</Ui>.
:::

## صفحات ذات صلة {#related}

<PageCards pages="getting-started/license getting-started/first-project getting-started/project-file integration/deep-links" />
