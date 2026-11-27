---
title: "Частые вопросы"
description: "Короткие ответы: файл проекта, файлы игры, LLM, голоса, интерфейс, лицензия."
outline: [2, 3]
verified: "2.9.1"
---

# Частые вопросы

## Проект {#project}

### Что содержит файл `.lsde`? {#lsde-file}

Весь проект: ключи, тексты, свойства, сцены, настройки проекта, изображения и дубли озвучки. Личных настроек и API-ключей в нём нет. См. [Файл проекта](/ru/getting-started/project-file).

### Можно ли вести проект в Git? {#git}

Да. <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">Распакованная копия</Ui> при каждом сохранении также записывает проект в папку файлов. См. [Файл проекта](/ru/getting-started/project-file#git).

### Открываются ли проекты V1? {#v1}

Да, они конвертируются при открытии; исходный файл никогда не изменяется. См. [Проекты V1](/ru/getting-started/v1-projects).

### Пишет ли LSDE в файлы игры без предупреждения? {#game-files}

Нет. Он пишет только при экспорте: по щелчку, через <kbd>Ctrl</kbd> + <kbd>E</kbd> или через экспортёр, настроенный на сохранение. См. [Локализация](/ru/translation/localization).

## LLM {#llm}

### Какие провайдеры LLM поддерживаются? {#providers}

OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek и Ollama. Без API-ключа отвечает бесплатный чат-сервис. См. [Провайдеры LLM](/ru/ai/llm-providers).

### Где хранятся мои API-ключи? {#api-keys}

В хранилище Windows на вашем компьютере. В `.lsde` они никогда не попадают.

### Может ли ответ LLM перезаписать текст? {#llm-writes}

Нет. Он становится предложением, которое записывается только после <Ui i18n="common.accept" en="Accept">Принять</Ui>. См. [Ожидающие изменения](/ru/translation/pending-changes).

### Как защитить проверенный перевод? {#protect}

Утвердите его: строка становится доступной только для чтения, а задачи LLM её пропускают. См. [Утверждение](/ru/translation/translation-status).

## Голоса {#voices}

### Какие провайдеры голоса поддерживаются? {#voice-providers}

ElevenLabs и любой сервер, совместимый с API синтеза речи OpenAI. См. [Озвучка](/ru/voice/voices).

### Могут ли несколько персонажей произносить одну реплику? {#cast}

Да. У каждого назначенного персонажа свои дубли, а игра выбирает, кто говорит.

## Интерфейс {#interface}

### Как сменить язык интерфейса? {#ui-language}

Интерфейс следует рабочему языку № 1. <kbd>F1</kbd> меняет два рабочих языка местами.

### Где найти все горячие клавиши? {#shortcuts}

<Ui i18n="common.help" en="Help">Справка</Ui> → <Ui i18n="feature.shortcuts" en="Keyboard shortcuts">Горячие клавиши</Ui> или страница [Горячие клавиши](/ru/resources/shortcuts).

## Лицензия {#license}

### Можно ли попробовать LSDE? {#trial}

Да: бесплатный пробный период на 20 дней, один на компьютер. См. [Лицензия](/ru/getting-started/license).

### Что происходит в конце периода обновлений? {#updates-end}

Версии, вышедшие за этот период, работают бессрочно. Более новая версия требует продления.

### В каких системах работает LSDE? {#platforms}

Windows.

## Связанные страницы {#related}

<PageCards pages="getting-started/introduction getting-started/project-file getting-started/license resources/good-practices resources/shortcuts" />
