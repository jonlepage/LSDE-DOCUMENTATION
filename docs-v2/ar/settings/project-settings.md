---
title: "إعدادات المشروع"
description: "الإعدادات المحفوظة في ملف .lsde، قسمًا قسمًا، ونقل الإعدادات."
outline: [2, 3]
verified: "2.9.1"
---

# إعدادات المشروع

الإعدادات التي تتبع المشروع، وتُحفظ في ملف `.lsde`. أما الإعدادات الشخصية ففي [إعدادات التطبيق](/ar/settings/app-settings).

<DocShot id="project-settings/screen" alt="شاشة إعدادات المشروع: البحث وقائمة الأقسام" />

<ShotLegend for="project-settings/screen">

1. يجد البحث إعدادًا باسمه، في كل الأقسام.
2. الأقسام، موصوفة في صفحة نظامها.

</ShotLegend>

## الأقسام {#sections}

| القسم | المحتوى | الصفحة |
|---|---|---|
| <Ui i18n="panel.projectSettings.sectionVariables">Variables</Ui> | فئات البطاقات، والحقول | [البطاقات](/ar/writing/variables) |
| <Ui i18n="panel.projectSettings.sectionDecorators">Decorators</Ui> | أنماط النص، والألوان، والبطاقة المذكورة | [محرر الحوار](/ar/writing/dialog-editor) |
| <Ui i18n="feature.properties">Properties</Ui> | حقول المفاتيح | [الخصائص](/ar/writing/properties) |
| <Ui i18n="feature.blueprints">Blueprints</Ui> | مفردات المحرك، وخصائص الكتل، والدوال | [Blueprints](/ar/scenes/blueprints) |
| <Ui i18n="feature.voices">Voices</Ui> | أصوات الشخصيات، والأفواه | [الدبلجة](/ar/voice/voices)، [مزامنة الشفاه](/ar/voice/lipsync) |
| <Ui i18n="panel.projectSettings.sectionContexts">Contexts</Ui> | الجمع، والجنس، والأعداد الترتيبية | [السياقات](/ar/writing/contexts) |
| <Ui i18n="panel.projectSettings.sectionSuggestions">Suggestions</Ui> | مفاتيح التشغيل | [الاقتراحات](/ar/writing/suggestions) |
| <Ui i18n="panel.projectSettings.sectionCustomTasks">Custom tasks</Ui> | مهام LLM الخاصة بالمشروع | [مهام LLM](/ar/ai/llm-tasks#custom) |
| <Ui i18n="feature.codeScan">Code scanner</Ui> | المجلد المصدر، والتعبيرات | [ماسح الكود](/ar/translation/code-scan) |
| <Ui i18n="panel.projectSettings.sectionExporters">Exporters</Ui> | وجهات التصدير | [تصدير المشاهد](/ar/scenes/graph-export) |
| <Ui i18n="common.dictionary">Dictionary</Ui> | المفردات المفروضة على النصوص | |
| <Ui i18n="common.images">Images</Ui> | جودة الصور وحجمها | [الخصائص](/ar/writing/properties) |
| <Ui i18n="panel.projectSettings.sectionHistory">History</Ui> | النسخ المحفوظة لكل نص | [السجل](/ar/writing/text-history) |

## النقل {#transfer}

يحفظ <Ui i18n="panel.appSettings.title">App settings</Ui> ← <Ui i18n="panel.appSettings.sectionBackup">Backup</Ui> ← <Ui i18n="appSettings.projectConfigurationTransfer">Project configuration</Ui> إعدادات مشروع، دون محتواه، لتطبيقها على مشروع آخر.

- خانة لكل موضوع: لا يُصدَّر ولا يُستورد إلا ما هو محدد.
- المفاتيح، والنصوص، والمشاهد، والتسجيلات، والصور لا تُصدَّر أبدًا.

## صفحات ذات صلة {#related}

<PageCards pages="settings/app-settings getting-started/project-file writing/variables scenes/graph-export translation/localization" />
