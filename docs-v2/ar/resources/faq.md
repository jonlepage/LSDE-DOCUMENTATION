---
title: "الأسئلة الشائعة"
description: "أجوبة قصيرة: ملف المشروع، وملفات اللعبة، وLLM، والأصوات، والواجهة، والترخيص."
outline: [2, 3]
verified: "2.9.1"
---

# الأسئلة الشائعة

## المشروع {#project}

### ماذا يحتوي ملف `.lsde`؟ {#lsde-file}

المشروع كله: المفاتيح، والنصوص، والخصائص، والمشاهد، وإعدادات المشروع، والصور، والتسجيلات الصوتية. ولا تكون فيه أبدًا التفضيلات الشخصية ولا مفاتيح API. راجع [ملف المشروع](/ar/getting-started/project-file).

### هل يمكن تتبّع مشروع بـ Git؟ {#git}

نعم. يكتب <Ui i18n="appSettings.projectFolderMirror">Unpacked copy</Ui> المشروع أيضًا كمجلد من الملفات عند كل حفظ. راجع [ملف المشروع](/ar/getting-started/project-file#git).

### هل تُفتح مشاريع V1؟ {#v1}

نعم، تُحوَّل عند الفتح، ولا يُعدَّل الملف الأصلي أبدًا. راجع [مشاريع V1](/ar/getting-started/v1-projects).

### هل يكتب LSDE في ملفات اللعبة دون تنبيه؟ {#game-files}

لا. لا يكتب إلا عند التصدير: بنقرة، أو بـ <kbd>Ctrl</kbd> + <kbd>E</kbd>، أو بمصدِّر مضبوط على الحفظ. راجع [التوطين](/ar/translation/localization).

## LLM {#llm}

### ما مزوّدو LLM المدعومون؟ {#providers}

OpenAI، وAnthropic، وGoogle Gemini، وMistral AI، وDeepSeek، وOllama. من دون مفتاح API، تجيب خدمة محادثة مجانية. راجع [مزوّدو LLM](/ar/ai/llm-providers).

### أين تذهب مفاتيح API الخاصة بي؟ {#api-keys}

إلى خزنة Windows، على جهازك. ولا تنتقل أبدًا داخل ملف `.lsde`.

### هل يمكن لرد LLM أن يكتب فوق نص؟ {#llm-writes}

لا. يصبح اقتراحًا، لا يُكتب إلا بعد <Ui i18n="common.accept">Accept</Ui>. راجع [التغييرات المعلّقة](/ar/translation/pending-changes).

### كيف أحمي ترجمة مراجَعة؟ {#protect}

اعتمدها: يصبح الصف للقراءة فقط وتستبعده مهام LLM. راجع [الاعتماد](/ar/translation/translation-status).

## الأصوات {#voices}

### ما مزوّدو الأصوات المدعومون؟ {#voice-providers}

ElevenLabs، وأي خادم متوافق مع واجهة التوليف الصوتي في OpenAI. راجع [الدبلجة](/ar/voice/voices).

### هل يمكن لعدة شخصيات قول سطر الحوار نفسه؟ {#cast}

نعم. لكل شخصية مسندة تسجيلاتها الخاصة، واللعبة تختار من يتكلم.

## الواجهة {#interface}

### كيف أغيّر لغة الواجهة؟ {#ui-language}

تتبع الواجهة لغة العمل رقم 1. ويبدّل <kbd>F1</kbd> بين لغتي العمل.

### أين أجد كل الاختصارات؟ {#shortcuts}

<Ui i18n="common.help">Help</Ui> ← <Ui i18n="feature.shortcuts">Keyboard shortcuts</Ui>، أو صفحة [الاختصارات](/ar/resources/shortcuts).

## الترخيص {#license}

### هل يمكن تجربة LSDE؟ {#trial}

نعم: فترة تجريبية مجانية مدتها 20 يومًا، واحدة لكل جهاز. راجع [الترخيص](/ar/getting-started/license).

### ماذا يحدث في نهاية فترة التحديثات؟ {#updates-end}

تبقى الإصدارات الصادرة خلال الفترة صالحة مدى الحياة. ويتطلب الإصدار الأحدث تجديدًا.

### على أي أنظمة يعمل LSDE؟ {#platforms}

Windows.

## صفحات ذات صلة {#related}

<PageCards pages="getting-started/introduction getting-started/project-file getting-started/license resources/good-practices resources/shortcuts" />
