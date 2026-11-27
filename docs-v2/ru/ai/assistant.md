---
title: "Помощник"
description: "Вопросы о LSDE к LLM, который читает встроенную документацию: главы, контекст проекта, модель."
outline: [2, 3]
verified: "2.9.1"
---

# Помощник

Помощник отвечает на вопросы о программе на основе встроенной документации. Он никогда не меняет проект. Открывается через <Ui i18n="common.help" en="Help">Справка</Ui> → <Ui i18n="panel.assistant.title" en="Assistant">Помощник</Ui>.

## Начальный экран {#home}

<DocShot id="assistant/home" alt="Окно помощника: подсказки, предыдущие разговоры, поле вопроса" />

<ShotLegend for="assistant/home">

1. <Ui i18n="assistant.suggestionsTitle" en="Start here">Для начала</Ui>: готовые вопросы.
2. <Ui i18n="assistant.addChapterLabel" en="Chapters">Главы</Ui> закрепляет главу на весь разговор; <Ui i18n="assistant.addProjectContextLabel" en="Project">Проект</Ui> прикладывает контекст проекта.
3. Модель, которая отвечает. Щелчок меняет её.
4. Оценка числа токенов, которые уйдут.

</ShotLegend>

<kbd>Enter</kbd> отправляет вопрос; <kbd>Shift</kbd> + <kbd>Enter</kbd> переносит строку.

## Разговор {#conversation}

<DocShot id="assistant/conversation" alt="Вопрос и ответ, приложенные главы над вопросом" />

<ShotLegend for="assistant/conversation">

1. Приложенные главы, выбранные по словам вопроса.
2. Ответ.
3. Токены обмена.

</ShotLegend>

Каждый вопрос уходит с оглавлением документации, не более чем тремя главами и закреплёнными главами.

## Контекст проекта {#project}

Без щелчка по <Ui i18n="assistant.addProjectContextLabel" en="Project">Проект</Ui> ничего из проекта не уходит.

| Контекст | Содержимое |
|---|---|
| Имена | Название, языки, дерево ключей, карточки, словари и сцены |
| Описания | Текст ключей на основном языке, их поля, заметки и указания карточек |

Эти контексты уходят заново с каждым вопросом разговора.

## Модель {#responder}

| Вариант | Действие |
|---|---|
| <Ui i18n="assistant.responderAuto" en="Same as tasks">Тот же, что у задач</Ui> | Использует провайдера, выбранного для текста. Это вариант по умолчанию. |
| <Ui i18n="assistant.responderFreeOnly" en="Always the free service">Всегда бесплатный сервис</Ui> | Никаких платных запросов, даже при настроенном ключе. |
| Указанный провайдер | Вопросы идут к этой модели, задачи к другой. |

Через бесплатный сервис токены не подсчитываются. См. [Провайдеры LLM](/ru/ai/llm-providers#fallback).

## Объяснить сообщение {#explain}

В [журнале событий](/ru/settings/event-log) кнопка <Ui i18n="eventLog.explain" en="Ask the assistant what this message means">Спросить у ассистента, что означает это сообщение</Ui> готовит в Помощнике вопрос об этом сообщении. Без вас ничего не отправляется.

## Связанные страницы {#related}

<PageCards pages="settings/event-log ai/llm-providers ai/mcp resources/faq getting-started/workspace" />
