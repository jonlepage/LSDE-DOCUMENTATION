---
title: "Задачи LLM"
description: "Встроенные задачи, системное сообщение, пользовательские задачи проекта и прилагаемый контекст."
outline: [2, 3]
verified: "2.9.1"
---

# Задачи LLM

Задача отправляет LLM указание вместе с текстом игры; ответ возвращается в виде предложения. Текст на экране точно совпадает с тем, что уходит.

## Встроенные задачи {#built-in}

| Задача | Действие |
|---|---|
| <Ui i18n="task.translate" en="Translate">Перевести</Ui> | Пишет язык строки на основе основного языка |
| <Ui i18n="task.correct" en="Correct">Исправить</Ui> | Исправляет орфографию, грамматику и пунктуацию |
| <Ui i18n="task.rewrite" en="Rewrite">Переписать</Ui> | Сохраняет смысл, меняет формулировку |
| <Ui i18n="task.lengthen" en="Lengthen">Удлинить</Ui> · <Ui i18n="task.shorten" en="Shorten">Сократить</Ui> | Расширяет или сжимает текст в выбранной пропорции |
| <Ui i18n="task.continue" en="Continue">Продолжить</Ui> | Берёт существующий текст и продолжает его |
| <Ui i18n="task.fill" en="Fill in">Заполнить</Ui> | Пишет текст, на который указывает путь ключа |
| <Ui i18n="task.compose" en="Compose">Написать</Ui> | Пишет текст на основе содержимого проекта |
| <Ui i18n="task.annotate" en="Annotate">Аннотировать</Ui> | Пишет заметку к реплике там, где её нет |

У двух задач своя кнопка: [краткие изложения](/ru/writing/key-summary) и <Ui i18n="task.improveSpeech" en="Improve for TTS">Улучшить для TTS</Ui> ([Озвучка](/ru/voice/voices)).

## Настройки {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">Настройки приложения</Ui> → <Ui i18n="common.aiTasks" en="AI tasks">Задачи ИИ</Ui>. Эти настройки действуют для всех проектов.

<DocShot id="llm-tasks/built-in" alt="Экран задач ИИ: системное сообщение, список задач, раскрытое указание задачи «Перевести»" />

<ShotLegend for="llm-tasks/built-in">

1. <Ui i18n="panel.appSettings.rulesTitle" en="System message">Системное сообщение</Ui>: правила, отправляемые с каждой задачей.
2. Указание задачи, которое можно изменить, с числом слов и токенов.
3. <Ui i18n="panel.appSettings.taskCopyRequest" en="Copy request">Копировать запрос</Ui> копирует весь вызов вместе с системным сообщением.
4. <Ui i18n="common.reset" en="Reset">Сбросить</Ui> возвращает встроенное указание. Треугольник отмечает изменённое указание.
5. <Ui i18n="panel.appSettings.taskEnabled" en="Offer this task">Предлагать эту задачу</Ui>: если флажок снят, задача исчезает из меню.

</ShotLegend>

Встроенные указания написаны на французском; модель отвечает на языке строки.

## Пользовательские задачи {#custom}

<Ui i18n="panel.projectSettings.title" en="Project settings">Настройки проекта</Ui> → <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">Свои задачи</Ui> → <Ui i18n="common.aiTask" en="AI task">Задача ИИ</Ui>. Они сохраняются в `.lsde`.

<DocShot id="llm-tasks/custom" alt="Пользовательская задача: имя, описание, указание с токенами, прилагаемый контекст" />

<ShotLegend for="llm-tasks/custom">

1. Имя в меню и флажок, который включает задачу.
2. <Ui i18n="panel.projectSettings.customTaskRowNote" en="What it does">Что она делает</Ui>: всплывающая подсказка задачи в меню.
3. <Ui i18n="panel.projectSettings.customTaskRowInstruction" en="Instruction">Указание</Ui> с токенами: `$key`, `$speaker`, `$sourceLang`, `$targetLang`, `$project`, `$note`.
4. <Ui i18n="panel.projectSettings.customTaskRowContext" en="Attached context">Прилагаемый контекст</Ui>: что уходит вместе с текстом, и оценка числа токенов.

</ShotLegend>

| Контекст | Вес |
|---|---|
| <Ui i18n="customTask.contextKeyPath" en="The key path">Путь ключа</Ui>, <Ui i18n="customTask.contextMarkers" en="The text markers">Маркеры текста</Ui> | лёгкий |
| <Ui i18n="customTask.contextKeyProperties" en="The key properties">Свойства ключа</Ui>, <Ui i18n="customTask.contextSpeakerCard" en="The speaker's card">Карточка говорящего</Ui>, <Ui i18n="customTask.contextKeySummary" en="The key summary">Краткое изложение ключа</Ui> | средний |
| <Ui i18n="customTask.contextOtherLocales" en="The other languages">Другие языки</Ui>, <Ui i18n="customTask.contextSiblingTexts" en="The neighbouring texts">Соседние тексты</Ui> | тяжёлый |
| <Ui i18n="customTask.contextProjectKeyPaths" en="The project key paths">Пути ключей проекта</Ui>, <Ui i18n="customTask.contextAllCards" en="Every card">Все карточки</Ui> | очень тяжёлый |

- Контекст, который проект не может предоставить (нет персонажа, нет краткого изложения), пропускается.
- Задача без имени или без указания не появляется ни в одном меню; на её карточке это отмечает треугольник.

## Связанные страницы {#related}

<PageCards pages="translation/translate-with-llm translation/pending-changes ai/llm-providers writing/key-summary voice/voices" />
