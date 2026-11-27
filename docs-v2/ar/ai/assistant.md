---
title: "المساعدة"
description: "أسئلة عن LSDE يجيب عنها LLM يقرأ التوثيق المدمج: الفصول، وسياق المشروع، والنموذج."
outline: [2, 3]
verified: "2.9.1"
---

# المساعدة

تجيب المساعدة عن أسئلة البرنامج انطلاقًا من التوثيق المدمج. ولا تعدّل المشروع أبدًا. تُفتح عبر <Ui i18n="common.help">Help</Ui> ← <Ui i18n="panel.assistant.title">Assistant</Ui>.

## الاستقبال {#home}

<DocShot id="assistant/home" alt="نافذة المساعدة: الاقتراحات، والمحادثات السابقة، وحقل السؤال" />

<ShotLegend for="assistant/home">

1. <Ui i18n="assistant.suggestionsTitle">Start here</Ui>: أسئلة جاهزة للإرسال.
2. يثبّت <Ui i18n="assistant.addChapterLabel">Chapters</Ui> فصلًا للمحادثة كلها، ويرفق <Ui i18n="assistant.addProjectContextLabel">Project</Ui> سياق المشروع.
3. النموذج الذي يجيب. النقرة تغيّره.
4. تقدير الرموز (tokens) التي ستُرسل.

</ShotLegend>

يرسل <kbd>Enter</kbd> السؤال، وينتقل <kbd>Shift</kbd> + <kbd>Enter</kbd> إلى سطر جديد.

## المحادثة {#conversation}

<DocShot id="assistant/conversation" alt="سؤال وجوابه، مع الفصول المرفقة فوق السؤال" />

<ShotLegend for="assistant/conversation">

1. الفصول المرفقة، مختارة حسب كلمات السؤال.
2. الجواب.
3. رموز التبادل.

</ShotLegend>

يُرسل كل سؤال مع فهرس التوثيق، وثلاثة فصول على الأكثر، والفصول المثبتة.

## سياق المشروع {#project}

لا يُرسل شيء من المشروع دون نقرة على <Ui i18n="assistant.addProjectContextLabel">Project</Ui>.

| السياق | المحتوى |
|---|---|
| الأسماء | العنوان، واللغات، وشجرة المفاتيح، والبطاقات، والقواميس، والمشاهد |
| الأوصاف | النص المرجعي للمفاتيح، وحقولها، والملاحظات، وتعليمات البطاقات |

تُرسل هذه السياقات مجددًا مع كل سؤال في المحادثة.

## النموذج {#responder}

| الخيار | الأثر |
|---|---|
| <Ui i18n="assistant.responderAuto">Same as tasks</Ui> | يتبع المزوّد المختار للنص. وهو الافتراضي. |
| <Ui i18n="assistant.responderFreeOnly">Always the free service</Ui> | لا استدعاء مدفوع، حتى مع مفتاح مضبوط. |
| مزوّد محدد بالاسم | تذهب الأسئلة إلى هذا النموذج، والمهام إلى نموذج آخر. |

عبر الخدمة المجانية لا تُحسب الرموز. راجع [مزوّدو LLM](/ar/ai/llm-providers#fallback).

## شرح رسالة {#explain}

في [سجل الأحداث](/ar/settings/event-log)، يجهّز <Ui i18n="eventLog.explain">Ask the assistant what this message means</Ui> سؤالًا عن هذه الرسالة في المساعدة. لا يُرسل شيء من دونك.

## صفحات ذات صلة {#related}

<PageCards pages="settings/event-log ai/llm-providers ai/mcp resources/faq getting-started/workspace" />
