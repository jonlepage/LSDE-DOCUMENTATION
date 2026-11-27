---
title: "MCP"
description: "Подключение Claude Code, Cursor или другого агента MCP к открытому проекту: установка, запись, безопасность."
outline: [2, 3]
verified: "2.9.1"
---

# MCP

Агент MCP, например Claude Code или Cursor, работает в открытом проекте: читает, создаёт, настраивает и переводит.

## Установка {#setup}

Добавьте сервер в файл `.mcp.json` в корне проекта игры:

```json
{
  "mcpServers": {
    "lsde": {
      "command": "npx",
      "args": ["-y", "@lsde/mcp-server@2"]
    }
  }
}
```

Перезапустите агента при открытом LSDE. `@2` предназначен для LSDE 2; `@1` остаётся пакетом для LSDE 1.

| Инструмент | Назначение |
|---|---|
| `lsde_describe_capabilities` | Перечисляет инструменты; список приходит из открытого LSDE, а не из пакета |
| `lsde_connection_status` | Объясняет, почему инструментов нет: LSDE закрыт, мост выключен, лицензия |

## Запись {#writes}

| Действие агента | Результат |
|---|---|
| Чтение | Ничего не меняется |
| Структура: ключи, карточки, сцены, настройки | Запись в открытый проект; на диск попадает при сохранении |
| Текст игры | Становится предложением, которое нужно принять. См. [Ожидающие изменения](/ru/translation/pending-changes) |
| Экспорт, генерация голоса | Запись на диск или платный запрос |

Каждый вызов объявляется сообщением внизу справа: <Ui i18n="toast.mcpReads" en="Assistant — read">Ассистент — чтение</Ui>, <Ui i18n="toast.mcpWritesProject" en="Assistant — project changed">Ассистент — проект изменён</Ui>, <Ui i18n="toast.mcpProposes" en="Assistant — changes to review">Ассистент — изменения на проверку</Ui>, <Ui i18n="toast.mcpSpends" en="Assistant — paid generation">Ассистент — платная генерация</Ui>.

Если закрыть проект без сохранения, всё, что агент записал после последнего сохранения, отменяется.

Для целой сцены см. [Генерация сцен](/ru/scenes/sequence-generation).

## Настройки моста {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">Настройки приложения</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">Общее</Ui>:

| Настройка | По умолчанию | Действие |
|---|---|---|
| <Ui i18n="appSettings.mcpBridgeOpen" en="Open the bridge port">Открыть порт моста</Ui> | включено | Если выключено, ни один агент не достигает проекта |
| <Ui i18n="appSettings.mcpBridgePort" en="Port">Порт</Ui> | 9225 | Агент находит его сам |
| <Ui i18n="appSettings.mcpBridgeFollow" en="Follow the agent">Следить за агентом</Ui> | | Каждое изменение открывает затронутый экран, кроме моментов набора текста |

## Безопасность {#security}

- Мост слушает только сам компьютер.
- Токен длиной 32 байта генерируется при каждом запуске и записывается в `~/.lsde/mcp-bridge.json`.
- Запрос из браузера отклоняется.
- Мост входит в тарифы Professional, Enterprise и Education, а также в пробный период. См. [Лицензия](/ru/getting-started/license).

## Связанные страницы {#related}

<PageCards pages="translation/pending-changes scenes/sequence-generation integration/deep-links ai/llm-providers getting-started/license" />
