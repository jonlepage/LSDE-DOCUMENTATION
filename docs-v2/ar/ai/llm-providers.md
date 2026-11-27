---
title: "مزوّدو LLM"
description: "مفاتيح API، والنماذج، والمزوّد المختار للنص والصوت، وLLM الافتراضي بلا مفتاح."
outline: [2, 3]
verified: "2.9.1"
---

# مزوّدو LLM

تسري مفاتيح API الخاصة بك على كل المشاريع. وتُضبط في <Ui i18n="panel.appSettings.title">App settings</Ui> ← <Ui i18n="panel.appSettings.sectionProviders">AI providers</Ui>.

| المجال | المزوّدون |
|---|---|
| النص | OpenAI، Anthropic، Google Gemini، Mistral AI، DeepSeek، Ollama |
| الصوت | ElevenLabs، وأي خادم متوافق مع OpenAI |

تُشفَّر المفاتيح في خزنة Windows، خارج المشاريع، ولا تُعرض مجددًا بعد الحفظ.

## المزوّدون {#providers}

<DocShot id="llm-providers/providers" alt="شاشة AI providers: قائمة مزوّدي النص والصوت، ثم المزوّد المختار لكل مجال" />

<ShotLegend for="llm-providers/providers">

1. مزوّدو النص. يميّز <Ui i18n="common.byDefault">Default</Ui> المزوّد الذي يجيب.
2. مزوّدو الصوت.
3. <Ui i18n="panel.appSettings.activeTitle">Active provider</Ui> للنص: يجيب عن المهام والمساعدة. يقول السطر الذي تحته ما ينقص.
4. المزوّد المختار للأصوات.

</ShotLegend>

## البطاقة {#card}

<DocShot id="llm-providers/card" alt="بطاقة OpenAI مفتوحة: مفاتيح API، وتدوير المفاتيح، والنموذج، والاستهلاك" />

<ShotLegend for="llm-providers/card">

1. <Ui i18n="panel.appSettings.keysTitle">API keys</Ui>: الصق المفتاح ثم <kbd>Enter</kbd>. يمكن أن تحمل البطاقة أكثر من مفتاح.
2. <Ui i18n="panel.appSettings.rotationEnable">Switch to the next key on error</Ui>، مع <Ui i18n="panel.appSettings.rotationCycles">Maximum passes</Ui> و<Ui i18n="panel.appSettings.rotationDelay">Wait between passes</Ui>.
3. <Ui i18n="panel.appSettings.model">Model</Ui>: تأتي القائمة من المزوّد بعد التحقق من المفتاح. القلب يضع نموذجًا في المفضلة.
4. يفتح <Ui i18n="panel.appSettings.checkUsage">Check my usage</Ui> صفحة الاستهلاك لدى المزوّد.

</ShotLegend>

- يطلب Ollama وخادم الصوت المتوافق عنوانًا، والمفتاح اختياري.
- لا يجمع LSDE أي تكلفة: يُقرأ الاستهلاك لدى المزوّد.

## تذييل النافذة {#footer}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="llm-providers/footer" alt="شارات المزوّدين في تذييل النافذة" />
</template>

<ShotLegend for="llm-providers/footer">

1. شارة مزوّد نص.
2. شارة مزوّد صوت.

</ShotLegend>

</SideBySide>

| الإجراء | الأثر |
|---|---|
| النقر | يختار المزوّد أو يلغي اختياره. من دون مفتاح، يفتح إعداداته. |
| النقر بالزر الأيمن | يسرد النماذج المفضلة. |

تفعل القائمة <Ui i18n="menu.llm">LLM</Ui> في شريط العنوان الشيء نفسه.

## LLM الافتراضي {#fallback}

من دون مفتاح نشط للنص، يحيل LSDE الطلبات إلى النسخة المجانية من خدمة محادثة، في نافذة داخل البرنامج.

<DocShot id="llm-providers/fallback" alt="كتلة LLM الافتراضي: الخدمة، والنافذة، وزرا الفتح واختبار البديل" />

<ShotLegend for="llm-providers/fallback">

1. <Ui i18n="panel.appSettings.fallbackService">Service</Ui>: ChatGPT، Google Gemini، Mistral Le Chat، DeepSeek.
2. <Ui i18n="panel.appSettings.fallbackVisibleHint">Show the window while it works</Ui>، <Ui i18n="panel.appSettings.fallbackFreshHint">Start each request in a fresh conversation</Ui>.
3. <Ui i18n="panel.appSettings.fallbackOpen">Open</Ui> النافذة لتسجيل الدخول فيها، ويمحو <Ui i18n="common.reset">Reset</Ui> جلستها.
4. <Ui i18n="panel.appSettings.fallbackTest">Test the fallback</Ui>: ذهاب وإياب كامل مع الخدمة.

</ShotLegend>

تحتفظ النسخة المجانية بحدود مزوّدها، ومنها حصة في الساعة.

يزيل <Ui i18n="appSettings.aiFeaturesHidden">Hide AI</Ui>، في قسم <Ui i18n="panel.appSettings.sectionGeneral">General</Ui>، كل ما يؤدي إلى LLM.

## صفحات ذات صلة {#related}

<PageCards pages="translation/translate-with-llm ai/llm-tasks ai/assistant voice/voices ai/mcp" />
