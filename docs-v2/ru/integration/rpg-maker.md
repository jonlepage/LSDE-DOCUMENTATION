---
title: "RPG Maker"
description: "RPG Maker MZ и MV: тексты из данных игры или файлы перевода для плагина i18n от LEPASOFT."
outline: [2, 3]
verified: "2.9.1"
---

# RPG Maker

LSDE переводит игры на RPG Maker MZ и MV. VX Ace и более ранние версии не поддерживаются: их данные хранятся не в JSON.

| Вариант | Что записывает |
|---|---|
| `MZ [I18N-LEPASOFT]` | Файлы в `data/i18n/<language>/`; данные игры остаются нетронутыми |
| <Ui i18n="project.variant.rpgMakerMzGameData" en="MZ [GAME DATA]">MZ [ДАННЫЕ ИГРЫ]</Ui>, <Ui i18n="project.variant.rpgMakerMvGameData" en="MV [GAME DATA]">MV [ДАННЫЕ ИГРЫ]</Ui> | Тексты прямо в `data/` |

## Что читается {#read}

Импорт указывает на папку проекта RPG Maker и извлекает из неё:

- карты (`Map001.json`…), отряды и общие события;
- базу данных: героев, классы, навыки, предметы, оружие, броню, врагов, состояния;
- термины из `System.json`;
- в MZ: имя, показанное над окном диалога.

## С плагином {#plugin}

`MZ [I18N-LEPASOFT]` записывает по папке на язык, повторяя структуру данных только с текстами. Основной язык не перезаписывается. Плагин [LSDE_i18n.js](https://raw.githubusercontent.com/jonlepage/LSDE-RMMZ-I18N/refs/heads/main/dist/LSDE_i18n.js) добавляет выбор языка в игру.

Повторный импорт читает данные игры и переводы вместе.

## Без плагина {#game-data}

Тексты перезаписываются на своих местах в `data/`, с сохранением разметки. Тогда игра содержит только один язык. Чтобы попробовать, не трогая игру: <Ui i18n="common.exportAs" en="Export as…">Экспортировать как…</Ui>.

## Связанные страницы {#related}

<PageCards pages="translation/localization getting-started/first-project translation/translate-with-llm translation/code-scan" />
