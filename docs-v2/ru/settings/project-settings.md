---
title: "Настройки проекта"
description: "Настройки, сохраняемые в .lsde, по разделам, и перенос конфигурации."
outline: [2, 3]
verified: "2.9.1"
---

# Настройки проекта

Настройки, которые принадлежат проекту и сохраняются в `.lsde`. Личные настройки находятся в [настройках приложения](/ru/settings/app-settings).

<DocShot id="project-settings/screen" alt="Экран настроек проекта: поиск и список разделов" />

<ShotLegend for="project-settings/screen">

1. Поиск находит настройку по имени во всех разделах.
2. Разделы; каждый описан на странице своей системы.

</ShotLegend>

## Разделы {#sections}

| Раздел | Содержимое | Страница |
|---|---|---|
| <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">Переменные</Ui> | Категории карточек, поля | [Карточки](/ru/writing/variables) |
| <Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">Декораторы</Ui> | Текстовые шаблоны, цвета, упоминание карточки | [Редактор диалогов](/ru/writing/dialog-editor) |
| <Ui i18n="feature.properties" en="Properties">Свойства</Ui> | Поля ключей | [Свойства](/ru/writing/properties) |
| <Ui i18n="feature.blueprints" en="Blueprints">Blueprints</Ui> | Словарь движка, свойства блоков, функции | [Blueprints](/ru/scenes/blueprints) |
| <Ui i18n="feature.voices" en="Voices">Голоса</Ui> | Голоса персонажей, рты | [Озвучка](/ru/voice/voices), [Синхронизация губ](/ru/voice/lipsync) |
| <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">Контексты</Ui> | Множественное число, род, порядковые | [Контексты](/ru/writing/contexts) |
| <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">Подсказки</Ui> | Триггеры | [Подсказки](/ru/writing/suggestions) |
| <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">Свои задачи</Ui> | Задачи LLM проекта | [Задачи LLM](/ru/ai/llm-tasks#custom) |
| <Ui i18n="feature.codeScan" en="Code scanner">Сканер кода</Ui> | Папка с кодом, выражения | [Сканер кода](/ru/translation/code-scan) |
| <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">Экспортёры</Ui> | Места назначения экспорта | [Экспорт сцен](/ru/scenes/graph-export) |
| <Ui i18n="common.dictionary" en="Dictionary">Словарь</Ui> | Словарь, обязательный для текстов | |
| <Ui i18n="common.images" en="Images">Изображения</Ui> | Качество и размер скриншотов | [Свойства](/ru/writing/properties) |
| <Ui i18n="panel.projectSettings.sectionHistory" en="History">История</Ui> | Число хранимых версий текста | [История](/ru/writing/text-history) |

## Перенос {#transfer}

<Ui i18n="panel.appSettings.title" en="App settings">Настройки приложения</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">Резервное копирование</Ui> → <Ui i18n="appSettings.projectConfigurationTransfer" en="Project configuration">Конфигурация проекта</Ui> сохраняет настройки проекта без его содержимого, чтобы применить их к другому проекту.

- По флажку на тему: уходят и возвращаются только отмеченные темы.
- Ключи, тексты, сцены, дубли и изображения никогда не переносятся.

## Связанные страницы {#related}

<PageCards pages="settings/app-settings getting-started/project-file writing/variables scenes/graph-export translation/localization" />
