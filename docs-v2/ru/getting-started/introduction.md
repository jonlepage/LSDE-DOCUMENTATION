---
title: "Введение"
description: "LSDE: настольный редактор ключей локализации, диалогов, сцен и озвучки игры."
outline: [2, 3]
verified: "2.9.1"
---

# Введение

Настольный редактор LSDE работает со всем текстом игры: ключами локализации, диалогами, ветвящимися сценами и озвучкой. Он читает и записывает файлы, которые уже использует движок игры.

- Проект хранится в одном файле `.lsde`, который можно держать под контролем версий.
- LLM работают с вашими собственными API-ключами.
- LSDE работает в Windows.

<DocShot id="blueprints/scene" alt="Сцена на холсте: реплика, выбор из двух вариантов, два ответа и заметка" />

## Возможности {#scope}

| Возможность | Страницы |
|---|---|
| Ключи и реплики | [Дерево ключей](/ru/writing/keys-tree), [Редактор диалогов](/ru/writing/dialog-editor) |
| Персонажи, предметы, места | [Карточки](/ru/writing/variables) |
| Множественное число, род, варианты | [Контексты](/ru/writing/contexts) |
| Ветвящиеся сцены | [Blueprints](/ru/scenes/blueprints), [Просмотр сцены](/ru/scenes/blueprint-reader) |
| Файлы игры | [Локализация](/ru/translation/localization), [Экспорт сцен](/ru/scenes/graph-export) |
| Перевод и утверждение | [Перевод с LLM](/ru/translation/translate-with-llm), [Утверждение](/ru/translation/translation-status) |
| Озвучка | [Озвучка](/ru/voice/voices), [Синхронизация губ](/ru/voice/lipsync) |
| Управление через агента | [MCP](/ru/ai/mcp) |

## С чего начать {#next}

<PageCards pages="getting-started/installation getting-started/first-project getting-started/workspace writing/keys-tree" />
