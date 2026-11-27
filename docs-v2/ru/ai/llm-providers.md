---
title: "Провайдеры LLM"
description: "API-ключи, модели, выбранный провайдер для текста и голоса, LLM по умолчанию без ключа."
outline: [2, 3]
verified: "2.9.1"
---

# Провайдеры LLM

Ваши API-ключи действуют для всех проектов. Они настраиваются в <Ui i18n="panel.appSettings.title" en="App settings">Настройки приложения</Ui> → <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">Провайдеры ИИ</Ui>.

| Назначение | Провайдеры |
|---|---|
| Текст | OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek, Ollama |
| Голос | ElevenLabs, любой совместимый с OpenAI сервер |

Ключи шифруются в хранилище Windows, вне проектов, и после сохранения больше не показываются.

## Провайдеры {#providers}

<DocShot id="llm-providers/providers" alt="Экран провайдеров ИИ: список провайдеров текста и голоса, затем выбранный провайдер для каждого назначения" />

<ShotLegend for="llm-providers/providers">

1. Провайдеры текста. <Ui i18n="common.byDefault" en="Default">По умолчанию</Ui> отмечает того, кто отвечает.
2. Провайдеры голоса.
3. <Ui i18n="panel.appSettings.activeTitle" en="Active provider">Выбранный провайдер</Ui> для текста: он отвечает задачам и Помощнику. Строка ниже говорит, чего не хватает.
4. Выбранный провайдер для голосов.

</ShotLegend>

## Карточка {#card}

<DocShot id="llm-providers/card" alt="Раскрытая карточка OpenAI: API-ключи, ротация ключей, модель, расход" />

<ShotLegend for="llm-providers/card">

1. <Ui i18n="panel.appSettings.keysTitle" en="API keys">Ключи API</Ui>: вставьте ключ и нажмите <kbd>Enter</kbd>. Карточка может хранить несколько ключей.
2. <Ui i18n="panel.appSettings.rotationEnable" en="Switch to the next key on error">Переключаться на следующий ключ при ошибке</Ui>, с параметрами <Ui i18n="panel.appSettings.rotationCycles" en="Maximum passes">Максимум проходов</Ui> и <Ui i18n="panel.appSettings.rotationDelay" en="Wait between passes">Ожидание между проходами</Ui>.
3. <Ui i18n="panel.appSettings.model" en="Model">Модель</Ui>: список приходит от провайдера после проверки ключа. Сердечко добавляет модель в избранное.
4. <Ui i18n="panel.appSettings.checkUsage" en="Check my usage">Проверить расход</Ui> открывает страницу расхода у провайдера.

</ShotLegend>

- Ollama и совместимый голосовой сервер требуют адрес; ключ необязателен.
- LSDE не подсчитывает расходы: их смотрят у провайдера.

## Нижняя панель окна {#footer}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="llm-providers/footer" alt="Значки провайдеров в нижней панели окна" />
</template>

<ShotLegend for="llm-providers/footer">

1. Значок провайдера текста.
2. Значок провайдера голоса.

</ShotLegend>

</SideBySide>

| Действие | Результат |
|---|---|
| Щелчок | Выбирает провайдера или снимает выбор. Без ключа открывает его настройки. |
| Правый щелчок | Показывает избранные модели. |

Меню <Ui i18n="menu.llm" en="LLM">LLM</Ui> в строке заголовка делает то же самое.

## LLM по умолчанию {#fallback}

Если для текста нет активного ключа, LSDE передаёт запросы бесплатной версии чат-сервиса в окне программы.

<DocShot id="llm-providers/fallback" alt="Блок LLM по умолчанию: сервис, окно, кнопки «Открыть» и «Проверить запасной вариант»" />

<ShotLegend for="llm-providers/fallback">

1. <Ui i18n="panel.appSettings.fallbackService" en="Service">Сервис</Ui>: ChatGPT, Google Gemini, Mistral Le Chat, DeepSeek.
2. <Ui i18n="panel.appSettings.fallbackVisibleHint" en="Show the window while it works">Показывать окно во время работы</Ui>, <Ui i18n="panel.appSettings.fallbackFreshHint" en="Start each request in a fresh conversation">Начинать каждый запрос в новом разговоре</Ui>.
3. <Ui i18n="panel.appSettings.fallbackOpen" en="Open">Открыть</Ui> окно, чтобы войти в сервис; <Ui i18n="common.reset" en="Reset">Сбросить</Ui> удаляет его сеанс.
4. <Ui i18n="panel.appSettings.fallbackTest" en="Test the fallback">Проверить запасной вариант</Ui>: полный обмен с сервисом туда и обратно.

</ShotLegend>

У бесплатной версии остаются ограничения её провайдера, в том числе почасовая квота.

<Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">Скрыть ИИ</Ui> в разделе <Ui i18n="panel.appSettings.sectionGeneral" en="General">Общее</Ui> убирает всё, что связано с LLM.

## Связанные страницы {#related}

<PageCards pages="translation/translate-with-llm ai/llm-tasks ai/assistant voice/voices ai/mcp" />
