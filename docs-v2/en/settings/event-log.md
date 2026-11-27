---
title: "Event log"
description: "The session's errors, warnings and information: counters, filters, codes, explanation of a message."
outline: [2, 3]
verified: "2.9.1"
---

# Event log

The log keeps each message shown at the bottom right, with its code and its detail. It lasts for the session and keeps the last 500 rows.

## Counters {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="event-log/footer" alt="Warning and error counters in the window footer" />
</template>

<ShotLegend for="event-log/footer">

1. The warnings: the action took place, with a reservation.
2. The errors: the requested action did not take place.

</ShotLegend>

A click opens the log on that kind of message. The counters go back to zero when you clear the log or change project.

</SideBySide>

## Log {#log}

<DocShot id="event-log/log" alt="Log window: filters by kind, search, rows with their code" />

<ShotLegend for="event-log/log">

1. The filters: <Ui i18n="common.errors">Errors</Ui>, <Ui i18n="common.warnings">Warnings</Ui>, <Ui i18n="common.information">Information</Ui>.
2. <Ui i18n="eventLog.search">Search an event or a code</Ui>.
3. <Ui i18n="eventLog.copyAll">Copy everything shown</Ui>, <Ui i18n="eventLog.clear">Clear the log</Ui>.
4. The message code. A click copies it: it is what you send to support.

</ShotLegend>

A row expands to show its detail, for example the exact response of a provider. A repeated message adds up on a single row.

| Row button | Effect |
|---|---|
| <Ui i18n="eventLog.explain">Ask the assistant what this message means</Ui> | Prepares a question about this message in the [Assistant](/en/ai/assistant#explain) |
| <Ui i18n="eventLog.copyEntry">Copy this line</Ui> | Copies the message and its code |
| <Ui i18n="eventLog.reveal">Show in the file explorer</Ui> | Opens the folder the message names, after an export for example |

How long a message stays on screen is set in <Ui i18n="appSettings.messages">On-screen messages</Ui>, in the app settings.

## Related pages {#related}

<PageCards pages="ai/assistant settings/app-settings ai/mcp translation/localization resources/faq" />
