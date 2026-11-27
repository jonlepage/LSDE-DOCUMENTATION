---
title: "Проекты V1"
description: "Открытие проекта V1: что конвертируется, что не переносится, исходный файл не меняется."
outline: [2, 3]
verified: "2.9.1"
---

# Проекты V1

Файл `.lsde` из V1 открывается как обычный проект и конвертируется. Исходный файл никогда не изменяется.

## Открыть {#open}

<Steps>

1. <Ui i18n="menuItem.openProject" en="Open project…">Открыть проект…</Ui> или <Ui i18n="welcome.card.loadProject.title" en="Load a project">Загрузить проект</Ui>.
2. Сообщение подтверждает перенос и перечисляет то, что не перенеслось.
3. <kbd>Ctrl</kbd> + <kbd>S</kbd> спрашивает, куда сохранить новый файл V2.

</Steps>

::: warning Минимальная версия: 1.2
Более старый файл не принимается: сначала откройте и пересохраните его в V1.
:::

## Конвертация {#converted}

| V1 | LSDE 2 |
|---|---|
| Ключи, тексты, порядок дерева | Без изменений |
| Метаданные | [Свойства](/ru/writing/properties) |
| Текстовые шаблоны | Декораторы |
| Переменные | [Карточки](/ru/writing/variables); их тип становится категорией |
| Группы контекстов | [Контексты](/ru/writing/contexts) |
| Языки | [Локализация](/ru/translation/localization) |
| Утверждения, даты | [Утверждение](/ru/translation/translation-status) |
| История текстов | [История](/ru/writing/text-history), без дат: V1 их не хранила |
| Словарь проверки орфографии | Словарь проекта |
| Сканер кода | [Сканер кода](/ru/translation/code-scan) |
| Blueprints, сигнатуры | [Blueprints](/ru/scenes/blueprints); сигнатуры становятся функциями |

## Не переносится {#not-converted}

- Голоса и их аудиофайлы.
- Шаблоны блоков и пресеты генерации.
- Скриншоты, прикреплённые к блоку.
- Скрипты импорта и экспорта на JavaScript: проект открывается с технологией «пользовательский формат».

## Конфигурация V1 {#configuration}

Типографика, проверка орфографии и учётные записи LLM переносятся отдельно. <Ui i18n="panel.appSettings.title" en="App settings">Настройки приложения</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">Конфигурация программы</Ui> → <Ui i18n="appSettings.configurationImport" en="Import…">Импортировать…</Ui>: выберите файл, экспортированный из V1.

## Связанные страницы {#related}

<PageCards pages="getting-started/project-file getting-started/welcome-screen settings/app-settings" />
