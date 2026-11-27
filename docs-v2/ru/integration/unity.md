---
title: "Unity"
description: "Unity Localization (CSV, XLIFF), сцены и интерфейс C#, ссылки из редактора Unity."
outline: [2, 3]
verified: "2.9.1"
---

# Unity

LSDE читает и записывает файлы пакета [Unity Localization](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/index.html). Таблица Unity соответствует пространству имён.

## Файлы языков {#localization}

| Вариант | Файлы | Подробности |
|---|---|---|
| `Unity [CSV]` | По файлу на таблицу, языки в столбцах | Записывается с BOM и CRLF. Столбец `Id` сохраняется в свойствах ключа |
| `Unity [XLIFF 2.0]` | По файлу на язык | Атрибут `id` сохраняется |
| `Unity [XLIFF 1.2]` | По файлу на язык | Версия, которую читает большинство бюро переводов |

Номер записи сохраняется: переименованный ключ остаётся той же записью в Unity. Настройки: [Локализация](/ru/translation/localization).

## Сцены {#scenes}

Сцены экспортируются в JSON `lsde-blueprints` вместе с интерфейсом C#, где на каждую сцену есть константа. Runtime LSDEDE для C# воспроизводит их в игре. См. [Экспорт сцен](/ru/scenes/graph-export), [Runtime LSDEDE](/ru/integration/runtime).

## Ссылки {#deep-links}

`Application.OpenURL("lsde://scene/" + sceneId)` открывает сцену в LSDE; `lsde://play/…` запускает проигрыватель. Готовый вспомогательный класс: [Ссылки lsde://](/ru/integration/deep-links).

## Голоса {#voices}

Выбранные дубли экспортируются аудиофайлами, вместе с `.lipsync.json`, если синхронизация рассчитана. См. [Озвучка](/ru/voice/voices).

## Связанные страницы {#related}

<PageCards pages="translation/localization scenes/graph-export integration/runtime integration/deep-links voice/voices" />
