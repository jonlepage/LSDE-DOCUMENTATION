---
title: "Runtime LSDEDE"
description: "Среда выполнения экспортированных сцен на TypeScript, C#, C++ или GDScript."
outline: [2, 3]
verified: "2.9.1"
---

# Runtime LSDEDE

LSDEDE загружает JSON `lsde-blueprints` и проходит по графу сцен внутри игры. Игра отображает, а runtime сообщает ей через функции обратного вызова, что показать. Он существует на TypeScript, C#, C++ и GDScript, без зависимостей.

## Входные данные {#input}

| Файл | Источник |
|---|---|
| Сцены в JSON | [Экспорт сцен](/ru/scenes/graph-export) |
| Типизированный интерфейс | Параметр экспортёра |
| Тексты по языкам | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">Записывать тексты отдельно</Ui> |

Условия и действия вызывают функции, которые игра передаёт runtime.

## Роли {#roles}

| | Роль |
|---|---|
| LSDE | Пишет граф и воспроизводит его без игры ([Просмотр сцены](/ru/scenes/blueprint-reader)) |
| Runtime | Проходит тот же граф в игре, с настоящими значениями |
| Игра | Показывает окно диалога, выборы, портрет и голос |

## Ресурсы {#resources}

- [Документация runtime](https://jonlepage.github.io/LS-Dialog-Editor-Engine/)
- [Полное руководство для LLM](https://jonlepage.github.io/LS-Dialog-Editor-Engine/llm-full-guide.txt)
- [Демо на TypeScript](https://jonlepage.github.io/LSDEDE-DEMO-TS/)
- [Демо на Unity](https://jonlepage.github.io/LSDEDE-runtime/)

## Связанные страницы {#related}

<PageCards pages="scenes/graph-export scenes/blueprints scenes/blueprint-reader integration/unity integration/godot" />
