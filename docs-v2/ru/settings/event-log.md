---
title: "Журнал событий"
description: "Ошибки, предупреждения и сведения за сеанс: счётчики, фильтры, коды, объяснение сообщения."
outline: [2, 3]
verified: "2.9.1"
---

# Журнал событий

Журнал хранит каждое сообщение, показанное внизу справа, с его кодом и подробностями. Он живёт в течение сеанса и хранит последние 500 строк.

## Счётчики {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="event-log/footer" alt="Счётчики предупреждений и ошибок в нижней панели окна" />
</template>

<ShotLegend for="event-log/footer">

1. Предупреждения: действие выполнено, но с оговоркой.
2. Ошибки: запрошенное действие не выполнено.

</ShotLegend>

Щелчок открывает журнал с этим видом сообщений. Счётчики обнуляются, когда журнал очищают или меняют проект.

</SideBySide>

## Журнал {#log}

<DocShot id="event-log/log" alt="Окно журнала: фильтры по виду, поиск, строки с кодами" />

<ShotLegend for="event-log/log">

1. Фильтры: <Ui i18n="common.errors" en="Errors">Ошибки</Ui>, <Ui i18n="common.warnings" en="Warnings">Предупреждения</Ui>, <Ui i18n="common.information" en="Information">Сведения</Ui>.
2. <Ui i18n="eventLog.search" en="Search an event or a code">Поиск события или кода</Ui>.
3. <Ui i18n="eventLog.copyAll" en="Copy everything shown">Копировать всё показанное</Ui>, <Ui i18n="eventLog.clear" en="Clear the log">Очистить журнал</Ui>.
4. Код сообщения. Щелчок копирует его: именно его передают в поддержку.

</ShotLegend>

Строка раскрывается на подробности, например точный ответ провайдера. Повторяющееся сообщение суммируется в одной строке.

| Кнопка строки | Действие |
|---|---|
| <Ui i18n="eventLog.explain" en="Ask the assistant what this message means">Спросить у ассистента, что означает это сообщение</Ui> | Готовит вопрос об этом сообщении в [Помощнике](/ru/ai/assistant#explain) |
| <Ui i18n="eventLog.copyEntry" en="Copy this line">Копировать эту строку</Ui> | Копирует сообщение и его код |
| <Ui i18n="eventLog.reveal" en="Show in the file explorer">Показать в проводнике</Ui> | Открывает папку, названную в сообщении, например после экспорта |

Длительность показа сообщения на экране задаётся в <Ui i18n="appSettings.messages" en="On-screen messages">Сообщения на экране</Ui>, в настройках приложения.

## Связанные страницы {#related}

<PageCards pages="ai/assistant settings/app-settings ai/mcp translation/localization resources/faq" />
