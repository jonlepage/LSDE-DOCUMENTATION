---
title: "سجل الأحداث"
description: "أخطاء الجلسة وتحذيراتها ومعلوماتها: العدّادات، وعوامل التصفية، والرموز، وشرح رسالة."
outline: [2, 3]
verified: "2.9.1"
---

# سجل الأحداث

يحتفظ السجل بكل رسالة تظهر في الأسفل على اليمين، مع رمزها وتفاصيلها. يعيش مدة الجلسة ويحتفظ بآخر 500 سطر.

## العدّادات {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="event-log/footer" alt="عدّادا التحذيرات والأخطاء في تذييل النافذة" />
</template>

<ShotLegend for="event-log/footer">

1. التحذيرات: تمّ الإجراء، مع تحفّظ.
2. الأخطاء: لم يتم الإجراء المطلوب.

</ShotLegend>

النقرة تفتح السجل على هذا النوع. يعود العدّادان إلى الصفر عند تفريغ السجل أو تغيير المشروع.

</SideBySide>

## السجل {#log}

<DocShot id="event-log/log" alt="نافذة السجل: عوامل التصفية حسب النوع، والبحث، والأسطر مع رموزها" />

<ShotLegend for="event-log/log">

1. عوامل التصفية: <Ui i18n="common.errors">Errors</Ui>، <Ui i18n="common.warnings">Warnings</Ui>، <Ui i18n="common.information">Information</Ui>.
2. <Ui i18n="eventLog.search">Search an event or a code</Ui>.
3. <Ui i18n="eventLog.copyAll">Copy everything shown</Ui>، <Ui i18n="eventLog.clear">Clear the log</Ui>.
4. رمز الرسالة. النقرة تنسخه: هو ما يُرسل إلى الدعم.

</ShotLegend>

ينفتح السطر على تفاصيله، مثل الرد الدقيق لمزوّد. والرسالة المتكررة تُجمع على سطر واحد.

| زر السطر | الأثر |
|---|---|
| <Ui i18n="eventLog.explain">Ask the assistant what this message means</Ui> | يجهّز سؤالًا عن هذه الرسالة في [المساعدة](/ar/ai/assistant#explain) |
| <Ui i18n="eventLog.copyEntry">Copy this line</Ui> | ينسخ الرسالة ورمزها |
| <Ui i18n="eventLog.reveal">Show in the file explorer</Ui> | يفتح المجلد الذي تسمّيه الرسالة، بعد تصدير مثلًا |

تُضبط مدة ظهور الرسالة على الشاشة في <Ui i18n="appSettings.messages">On-screen messages</Ui>، في إعدادات التطبيق.

## صفحات ذات صلة {#related}

<PageCards pages="ai/assistant settings/app-settings ai/mcp translation/localization resources/faq" />
