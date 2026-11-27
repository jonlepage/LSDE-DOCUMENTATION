---
title: "ماسح الكود"
description: "فحص كود اللعبة: استدعاءات المفاتيح، والمفاتيح الناقصة، والمفاتيح غير المستخدمة، والنص المكتوب مباشرة."
outline: [2, 3]
verified: "2.9.1"
---

# ماسح الكود

يقرأ الماسح الكود المصدري للعبة بتعبيرات نمطية ويقارنه بمفاتيح المشروع. ولا يعدّل الكود أبدًا. وهو جزء من خطط Professional وEnterprise وEducation.

## الإعدادات {#settings}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> ← <Ui i18n="feature.codeScan">Code scanner</Ui> ← <Ui i18n="codeScanSettings.sourceTitle">Source folder</Ui>:

| الإعداد | القيمة |
|---|---|
| <Ui i18n="codeScanSettings.root">Folder path</Ui> | جذر كود اللعبة |
| <Ui i18n="codeScanSettings.exclude">Excluded folders</Ui> | `node_modules`، `.git`، `dist` وغيرها، افتراضيًا |
| <Ui i18n="codeScanSettings.extensions">Scanned extensions</Ui> | يُقتصر فيها على لغات اللعبة |

ينطلق الفحص بعد ثانية من كل تغيير في الإعدادات. وبعد تعديل الكود، يعيد <Ui i18n="codeScan.rescan">Rescan now</Ui> قراءة القرص.

<DocShot id="code-scan/patterns" alt="محرر تعبيرات الماسح: القائمة على اليسار، وتعبير i18next على اليمين" />

<ShotLegend for="code-scan/patterns">

1. تعبيرات المشروع. تبحث الشارة `I18N` عن مفاتيح، و`RAW` عن نص مكتوب مباشرة؛ والتعبير الرمادي معطّل.
2. <Ui i18n="common.regularExpression">Regular expression</Ui>، ملوّن مجموعةً بمجموعة.
3. <Ui i18n="codeScanSettings.reject">Reject when the line</Ui>: يستبعد تطابقًا حسب سطره، والتعليقات افتراضيًا.
4. <Ui i18n="codeScanSettings.groupsTitle">Group assignment</Ui>: أي مجموعة تحمل المفتاح، والنص الافتراضي، ومساحة الأسماء. المجموعات المسماة `?<key>` و`?<value>` و`?<namespace>` تصف نفسها.
5. <Ui i18n="codeScanSettings.testTitle">Test</Ui>: الصق كودًا لاختبار التعبير.

</ShotLegend>

يضيف `+` تعبيرًا فارغًا أو قالبًا: i18next، Godot، C#، Lua، Roblox، JSX.

## المراجع {#references}

<DocShot id="code-scan/references" alt="لوحة الماسح في وضع المراجع: استدعاءات أربعة مفاتيح في ملف" />

<ShotLegend for="code-scan/references">

1. الأوضاع الأربعة: <Ui i18n="codeScan.modeReferences">References in code</Ui>، <Ui i18n="codeScan.modeMissing">Keys missing from the project</Ui>، <Ui i18n="codeScan.modeOrphans">Keys no code calls</Ui>، <Ui i18n="common.hardcodedText">Hardcoded text</Ui>.
2. النطاق: <Ui i18n="codeScan.scopeCurrentKey">Current key and its descendants</Ui>، <Ui i18n="codeScan.scopeWholeProject">Whole project</Ui>.
3. حصيلة آخر فحص، و<Ui i18n="codeScan.rescan">Rescan now</Ui>.
4. سطر الكود والمفتاح الذي عُثر عليه. النقرة تحدد المفتاح في الشجرة.
5. <Ui i18n="codeScan.ignore">Stop showing this</Ui>: يستبعد إيجابيًا كاذبًا.
6. <Ui i18n="codeScan.revealFile">Reveal file</Ui> في مستكشف Windows.

</ShotLegend>

- الاستدعاء بلا مساحة أسماء، `t('menu.main.start')`، يجد المفتاح `ui.menu.main.start`.
- النقر على سطر الكود يفتح الملف في المحرر الخارجي المضبوط في إعدادات التطبيق.

## المفاتيح الناقصة {#missing}

<DocShot id="code-scan/missing" alt="وضع المفاتيح الناقصة: مفتاحان يستدعيهما الكود، جاهزان للإنشاء تحت ui" />

<ShotLegend for="code-scan/missing">

1. <Ui i18n="codeScan.selectAll">Select all</Ui>. ولكل مفتاح خانته أيضًا.
2. <Ui i18n="codeScan.createUnder">Create under</Ui>: مساحة الأسماء التي توضع قبل المسار الموجود في الكود.
3. ينشئ <Ui i18n="codeScan.createSelected">Create 2 key(s)</Ui> المفاتيح المختارة.
4. المسار الذي سيُنشأ.

</ShotLegend>

النص الافتراضي للاستدعاء، `t('menu.main.credits', 'Credits')`، يُكتب بلغة المرجع.

::: warning المقارنة مع المشروع، لا مع ملفات اللعبة
إن كان المشروع متأخرًا عن ملفات ترجمة اللعبة، فأعد الاستيراد أولًا ([التوطين](/ar/translation/localization))، وإلا فستُنشأ المفاتيح فارغة.
:::

المفتاح الذي يُبنى وقت التنفيذ، `` t(`${id}.description`) ``، لا يُقترح أبدًا. ويُضبط تعبيره في <Ui i18n="codeScanSettings.dynamicKeyTemplate">Keys built at runtime</Ui>.

## المفاتيح غير المستخدمة {#orphans}

المفاتيح التي لم يجدها الفحص في أي مكان. يُظهر عامل التصفية <Ui i18n="panel.keysTree.filterDeadKeys">Dead keys</Ui> في الشجرة القائمة نفسها.

- سطور حوار المشاهد، وأسماء البطاقات، ومتغيرات مفتاح مستدعًى لا تظهر فيها أبدًا.
- المفتاح الذي لا يُستدعى إلا عبر بناء وقت التنفيذ يظهر فيها مع ذلك: تحقّق قبل الحذف.

## النص المكتوب مباشرة {#hardcoded}

النص المعروض دون المرور بمفتاح، مثل خاصية `title`. يتطلب هذا الوضع تعبير `RAW` نشطًا. يزيل <Ui i18n="codeScanSettings.skipHardcodedText">Hardcoded text to skip</Ui> النصوص التي لن تُترجم أبدًا.

## تفاصيل {#good-to-know}

- تُضبط حدود الفحص (الملفات، والحجم، والمهلة) في إعدادات التطبيق.
- التقرير المزدحم يُصحَّح أولًا بتقليص الامتدادات والتعبيرات.

## صفحات ذات صلة {#related}

<PageCards pages="translation/localization writing/keys-tree writing/key-naming settings/project-settings ai/mcp" />
