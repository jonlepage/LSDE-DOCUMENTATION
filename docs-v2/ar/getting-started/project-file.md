---
title: "ملف المشروع"
description: "محتوى ملف .lsde، والحفظ، والنسخ الاحتياطية، ونسخة لـ Git."
outline: [2, 3]
verified: "2.9.1"
---

# ملف المشروع

يُحفظ المشروع في ملف `.lsde` واحد: المفاتيح، ونصوص كل اللغات، والخصائص، والمشاهد، وإعدادات المشروع، والصور، والتسجيلات الصوتية.

تبقى على الجهاز: التفضيلات (السمة، والخط، والتخطيط، واللغة)، ومفاتيح API، والمفتاح الحالي، والتبويبات المفتوحة.

## قائمة File {#file-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="project-file/file-menu" alt="قائمة File" />
</template>

<ShotLegend for="project-file/file-menu">

1. <Ui i18n="menuItem.newProject">New project</Ui> <kbd>Ctrl</kbd> + <kbd>N</kbd>
2. <Ui i18n="menuItem.openProject">Open project…</Ui> <kbd>Ctrl</kbd> + <kbd>O</kbd>
3. <Ui i18n="common.save">Save</Ui> <kbd>Ctrl</kbd> + <kbd>S</kbd>
4. <Ui i18n="menuItem.saveAs">Save as…</Ui> <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>
5. <Ui i18n="menuItem.revealProject">Open the project folder</Ui>
6. <Ui i18n="menuItem.closeProject">Close project</Ui>

</ShotLegend>
</SideBySide>

الحفظ ذرّي: انقطاع الكهرباء أثناء الكتابة يترك الملف القديم سليمًا.

## التعديلات غير المحفوظة {#unsaved}

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="project-file/unsaved-changes" alt="سؤال قبل فقدان التعديلات" />
</template>

<ShotLegend for="project-file/unsaved-changes">

1. <Ui i18n="common.cancel">Cancel</Ui>: لا يتغير شيء. يفعل <kbd>Esc</kbd> وعلامة الإغلاق الشيء نفسه.
2. <Ui i18n="modal.confirm.discard">Don't save</Ui>: تضيع التعديلات.
3. <Ui i18n="common.save">Save</Ui>، ثم المتابعة. الحفظ الفاشل لا يغلق شيئًا.

</ShotLegend>
</SideBySide>

## النسخ الاحتياطية {#backups}

<Ui i18n="panel.appSettings.title">App settings</Ui> ← <Ui i18n="panel.appSettings.sectionBackup">Backup</Ui>:

| الإعداد | الأثر |
|---|---|
| <Ui i18n="appSettings.backupAutomatic">At a regular interval</Ui> | ينسخ المشروع أثناء العمل، فقط إن تغيّر. |
| <Ui i18n="appSettings.backupRoot">Location</Ui> | مجلد النسخ. من دون موقع لا تُنشأ أي نسخة. |
| <Ui i18n="appSettings.backupInterval">Interval</Ui> | المدة بين نسختين. |
| <Ui i18n="appSettings.backupKept">Copies kept</Ui> | بعد تجاوز هذا العدد تُحذف أقدم نسخة. |
| <Ui i18n="appSettings.backupCaptureNow">Back up now</Ui> | ينشئ نسخة فورًا. |

::: warning
النسخة الاحتياطية لا تحفظ المشروع: يبقى <kbd>Ctrl</kbd> + <kbd>S</kbd> ضروريًا.
:::

## Git {#git}

<Ui i18n="panel.appSettings.sectionGit">Git</Ui> ← <Ui i18n="appSettings.projectFolderMirror">Unpacked copy</Ui>: عند كل حفظ يُكتب المشروع أيضًا كمجلد من ملفات يقرؤها Git، مجلد فرعي لكل مشروع.

::: warning مجلد يديره LSDE
يُحذف منه كل ما لا ينتمي إلى المشروع، إلا الملفات والمجلدات التي يبدأ اسمها بنقطة.
:::

## النقر المزدوج {#double-click}

لفتح ملف `.lsde` بنقرة مزدوجة: <Ui i18n="common.help">Help</Ui> ← <Ui i18n="menuItem.windowsIntegration">Windows integration</Ui> ← <Ui i18n="menuItem.registerProjectFileAssociation">Associate project files</Ui>.

## صفحات ذات صلة {#related}

<PageCards pages="getting-started/welcome-screen getting-started/v1-projects settings/app-settings translation/localization" />
