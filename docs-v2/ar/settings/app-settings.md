---
title: "إعدادات التطبيق"
description: "إعدادات الجهاز، المشتركة بين كل المشاريع، قسمًا قسمًا، ونقل الإعدادات."
outline: [2, 3]
verified: "2.9.1"
---

# إعدادات التطبيق

الإعدادات التي تتبع الشخص، على هذا الجهاز، ولا تكون أبدًا في ملف `.lsde`. ولا تمسّ أي بيانات مشروع.

<DocShot id="app-settings/screen" alt="شاشة الإعدادات العامة: قائمة الأقسام" />

<ShotLegend for="app-settings/screen">

1. الأقسام. يُحتفظ بآخر قسم مفتوح من جلسة إلى أخرى.

</ShotLegend>

## الأقسام {#sections}

| القسم | المحتوى | الصفحة |
|---|---|---|
| <Ui i18n="panel.appSettings.sectionGeneral">General</Ui> | الضغط، ومدة الرسائل، وعدّادات التذييل، وجسر MCP، وإخفاء LLM | [MCP](/ar/ai/mcp#settings) |
| <Ui i18n="common.appearance">Appearance</Ui> | السمة، والألوان، والكثافة | [مساحة العمل](/ar/getting-started/workspace) |
| <Ui i18n="panel.appSettings.sectionTypography">Typography</Ui> | الخطوط، والأحجام، والسماكات، وتباعد الأسطر | |
| <Ui i18n="common.languages">Languages</Ui> | لغتا العمل؛ اللغة رقم 1 هي لغة الواجهة، و<kbd>F1</kbd> يبدّل بينهما | [المشروع الأول](/ar/getting-started/first-project) |
| <Ui i18n="panel.appSettings.sectionExternalEditor">External editor</Ui> | البرنامج الذي يُفتح من الماسح | [ماسح الكود](/ar/translation/code-scan) |
| <Ui i18n="feature.codeScan">Code scanner</Ui> | حدود الفحص | [ماسح الكود](/ar/translation/code-scan) |
| <Ui i18n="panel.appSettings.sectionProviders">AI providers</Ui> | مفاتيح API، والنماذج، وLLM الافتراضي | [مزوّدو LLM](/ar/ai/llm-providers) |
| <Ui i18n="common.aiTasks">AI tasks</Ui> | التعليمات، ورسالة النظام | [مهام LLM](/ar/ai/llm-tasks) |
| <Ui i18n="panel.appSettings.sectionSpelling">Spelling</Ui> | اللغات المدققة، والكلمات المقبولة | |
| <Ui i18n="panel.appSettings.sectionGit">Git</Ui> | النسخة غير المضغوطة | [ملف المشروع](/ar/getting-started/project-file#git) |
| <Ui i18n="panel.appSettings.sectionBackup">Backup</Ui> | النسخ الاحتياطية، ونقل الإعدادات | [ملف المشروع](/ar/getting-started/project-file) |

## النقل {#transfer}

يكتب <Ui i18n="panel.appSettings.sectionBackup">Backup</Ui> ← <Ui i18n="appSettings.configurationTransfer">Application configuration</Ui> الإعدادات في ملف JSON، قابل للقراءة والتعديل.

- خانة لكل موضوع: ما ليس محددًا لا يُمسّ، عند التصدير كما عند الاستيراد.
- تبقى مفاتيح API في خزنة الجهاز.
- يقبل الاستيراد أيضًا الملف الذي صدّرته V1.

## صفحات ذات صلة {#related}

<PageCards pages="settings/project-settings ai/llm-providers getting-started/workspace getting-started/project-file settings/event-log" />
