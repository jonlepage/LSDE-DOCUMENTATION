---
title: "Настройки приложения"
description: "Настройки компьютера, общие для всех проектов, по разделам, и перенос конфигурации."
outline: [2, 3]
verified: "2.9.1"
---

# Настройки приложения

Настройки пользователя на этом компьютере, никогда не в `.lsde`. Они не затрагивают данные проектов.

<DocShot id="app-settings/screen" alt="Экран настроек приложения: список разделов" />

<ShotLegend for="app-settings/screen">

1. Разделы. Последний открытый запоминается между сеансами.

</ShotLegend>

## Разделы {#sections}

| Раздел | Содержимое | Страница |
|---|---|---|
| <Ui i18n="panel.appSettings.sectionGeneral" en="General">Общее</Ui> | Компактность, длительность сообщений, счётчики нижней панели, мост MCP, скрытие LLM | [MCP](/ru/ai/mcp#settings) |
| <Ui i18n="common.appearance" en="Appearance">Внешний вид</Ui> | Тема, цвета, плотность | [Рабочая область](/ru/getting-started/workspace) |
| <Ui i18n="panel.appSettings.sectionTypography" en="Typography">Типографика</Ui> | Шрифты, размеры, насыщенность, межстрочный интервал | |
| <Ui i18n="common.languages" en="Languages">Языки</Ui> | Два рабочих языка; язык № 1 задаёт интерфейс, <kbd>F1</kbd> меняет их местами | [Первый проект](/ru/getting-started/first-project) |
| <Ui i18n="panel.appSettings.sectionExternalEditor" en="External editor">Внешний редактор</Ui> | Программа, которую открывает сканер | [Сканер кода](/ru/translation/code-scan) |
| <Ui i18n="feature.codeScan" en="Code scanner">Сканер кода</Ui> | Пределы сканирования | [Сканер кода](/ru/translation/code-scan) |
| <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">Провайдеры ИИ</Ui> | API-ключи, модели, LLM по умолчанию | [Провайдеры LLM](/ru/ai/llm-providers) |
| <Ui i18n="common.aiTasks" en="AI tasks">Задачи ИИ</Ui> | Указания, системное сообщение | [Задачи LLM](/ru/ai/llm-tasks) |
| <Ui i18n="panel.appSettings.sectionSpelling" en="Spelling">Орфография</Ui> | Проверяемые языки, принятые слова | |
| <Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> | Распакованная копия | [Файл проекта](/ru/getting-started/project-file#git) |
| <Ui i18n="panel.appSettings.sectionBackup" en="Backup">Резервное копирование</Ui> | Резервные копии, перенос конфигурации | [Файл проекта](/ru/getting-started/project-file) |

## Перенос {#transfer}

<Ui i18n="panel.appSettings.sectionBackup" en="Backup">Резервное копирование</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">Конфигурация программы</Ui> записывает настройки в файл JSON, который можно читать и править.

- По флажку на тему: то, что не отмечено, не затрагивается ни при экспорте, ни при импорте.
- API-ключи остаются в хранилище компьютера.
- Импорт принимает и файл, экспортированный из V1.

## Связанные страницы {#related}

<PageCards pages="settings/project-settings ai/llm-providers getting-started/workspace getting-started/project-file settings/event-log" />
