---
title: "مشاريع V1"
description: "فتح مشروع من V1: التحويل، والعناصر غير المنقولة، والملف الأصلي سليم."
outline: [2, 3]
verified: "2.9.1"
---

# مشاريع V1

يُفتح ملف `.lsde` من V1 كأي مشروع عادي ويُحوَّل. لا يُعدَّل الملف الأصلي أبدًا.

## الفتح {#open}

<Steps>

1. <Ui i18n="menuItem.openProject">Open project…</Ui> أو <Ui i18n="welcome.card.loadProject.title">Load a project</Ui>.
2. تؤكد رسالةٌ النقلَ وتسرد ما لم يُنقل.
3. يسأل <kbd>Ctrl</kbd> + <kbd>S</kbd> عن مكان حفظ ملف V2 الجديد.

</Steps>

::: warning الإصدار الأدنى: 1.2
يُرفض الملف الأقدم: افتحه وأعد حفظه في V1 أولًا.
:::

## التحويل {#converted}

| V1 | LSDE 2 |
|---|---|
| المفاتيح، والنصوص، وترتيب الشجرة | كما هي |
| البيانات الوصفية | [الخصائص](/ar/writing/properties) |
| أنماط النص | المزخرفات (decorators) |
| المتغيرات | [البطاقات](/ar/writing/variables)؛ يصبح نوعها فئة |
| مجموعات السياقات | [السياقات](/ar/writing/contexts) |
| اللغات | [التوطين](/ar/translation/localization) |
| الاعتمادات، والتواريخ | [الاعتماد](/ar/translation/translation-status) |
| سجل النصوص | [السجل](/ar/writing/text-history)، بلا تواريخ: لم تكن V1 تحفظها |
| قاموس المدقق الإملائي | قاموس المشروع |
| ماسح الكود | [ماسح الكود](/ar/translation/code-scan) |
| Blueprints، والتوقيعات | [Blueprints](/ar/scenes/blueprints)؛ تصبح التوقيعات دوالّ |

## غير المنقول {#not-converted}

- الأصوات وملفاتها الصوتية.
- قوالب الكتل والإعدادات المسبقة للتوليد.
- الصور الملتقطة المرفقة بكتلة.
- سكربتات الاستيراد والتصدير بلغة JavaScript: يُفتح المشروع بتقنية «الصيغة المخصصة».

## إعدادات V1 {#configuration}

تُنقل الطباعة، والمدقق الإملائي، وحسابات LLM على حدة. <Ui i18n="panel.appSettings.title">App settings</Ui> ← <Ui i18n="appSettings.configurationTransfer">Application configuration</Ui> ← <Ui i18n="appSettings.configurationImport">Import…</Ui>: اختر الملف الذي صدّرته V1.

## صفحات ذات صلة {#related}

<PageCards pages="getting-started/project-file getting-started/welcome-screen settings/app-settings" />
