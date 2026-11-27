---
title: "المشروع الأول"
description: "إنشاء مشروع، والتحقق من لغاته، وإنشاء مفاتيح، وتصدير ملفات اللعبة."
outline: [2, 3]
verified: "2.9.1"
---

# المشروع الأول

الخطوات من شاشة الترحيب إلى ملفات اللعبة. لا يُكتب أي شيء في مجلد اللعبة قبل التصدير.

## 1. إنشاء المشروع {#create}

<DocShot id="first-project/new-project" alt="نافذة إنشاء مشروع" />

<Ui i18n="welcome.card.newProject.title">New project</Ui> في شاشة الترحيب، ثم:

<Steps>

1. <Ui i18n="modal.newProject.nameLabel">Project name</Ui> <Zone for="first-project/new-project" n="1" />.
2. <Ui i18n="modal.newProject.popularLocales">Start with the most widely used languages</Ui> <Zone for="first-project/new-project" n="2" />: اختياري.
3. تقنية اللعبة <Zone for="first-project/new-project" n="3" />: تحدد صيغة الملفات.
4. <Ui i18n="modal.newProject.genresTitle">Project template</Ui> <Zone for="first-project/new-project" n="4" />: إعدادات البداية حسب نوع اللعبة.
5. <Ui i18n="modal.newProject.variantTitle">Text format</Ui> <Zone for="first-project/new-project" n="5" />، إن كانت التقنية تقترح أكثر من صيغة.
6. <Ui i18n="common.create">Create</Ui> <Zone for="first-project/new-project" n="6" />.

</Steps>

يأخذ المشروع لغتي العمل من شاشة الترحيب. تصبح اللغة رقم 1 لغة المرجع.

## 2. التحقق من اللغات {#languages}

<DocShot id="first-project/languages" alt="لغات المشروع في لوحة Localization" />

لوحة <Ui i18n="panel.localization.title">Localization</Ui>:

1. <Ui i18n="panel.localization.referenceLocale">Main language</Ui> <Zone for="first-project/languages" n="1" />: لغة المرجع، التي يُترجَم منها.
2. <Ui i18n="panel.localization.addLocale">Install a language</Ui> <Zone for="first-project/languages" n="2" />.
3. لغات المشروع <Zone for="first-project/languages" n="3" />: اسحبها لإعادة ترتيبها. ترتيبها هو ترتيب أسطر المحرر.

## 3. إنشاء المفاتيح {#keys}

[شجرة المفاتيح](/ar/writing/keys-tree) ← <Ui i18n="common.newKey">New key…</Ui>. مسار مثل `menu.options.audio` ينشئ المجلدات الناقصة.

::: warning التسمية قبل الإنشاء
يستدعي كود اللعبة المفتاح بمساره. راجع [تسمية المفاتيح](/ar/writing/key-naming).
:::

## 4. الكتابة {#write}

اختر مفتاحًا: يعرض [محرر الحوار](/ar/writing/dialog-editor) سطرًا لكل لغة.

## 5. التصدير {#export}

<DocShot id="first-project/export" alt="مساحة الأسماء، والملفات لكل لغة، والتصدير" />

1. لكل namespace <Zone for="first-project/export" n="1" />، أدخل مسار ملف كل لغة <Zone for="first-project/export" n="2" />.
2. <Ui i18n="panel.localization.export">Export files</Ui> <Zone for="first-project/export" n="3" />.

هل للعبة ملفات من قبل؟ يقرؤها <Ui i18n="panel.localization.smartImport">Smart import</Ui>. راجع [التوطين](/ar/translation/localization).

## 6. الحفظ {#save}

<kbd>Ctrl</kbd> + <kbd>S</kbd>. يسأل الحفظ الأول عن مكان ملف `.lsde`. راجع [ملف المشروع](/ar/getting-started/project-file).

## صفحات ذات صلة {#related}

<PageCards pages="writing/keys-tree writing/key-naming writing/dialog-editor translation/localization" />
