---
title: "Godot"
description: "CSV-файлы перевода Godot, сцены и интерфейс GDScript, ссылки из редактора Godot."
outline: [2, 3]
verified: "2.9.1"
---

# Godot

Вариант `Godot [CSV]` записывает файл `<namespace>.csv` на каждое пространство имён: строка на ключ, столбец на язык. Godot загружает его через `TranslationServer`, а игра читает ключ через `tr()`. [Формат Godot](https://docs.godotengine.org/en/stable/tutorials/i18n/internationalizing_games.html).

## Файлы языков {#localization}

- Строка `?pluralrule` при импорте игнорируется.
- Столбцы `?context` и `?plural` не записываются: множественное число экспортируется отдельными ключами (`apples_one`, `apples_other`), каждый на своей строке. См. [Контексты](/ru/writing/contexts).
- Импорт и экспорт настраиваются в разделе [Локализация](/ru/translation/localization).

## Сцены {#scenes}

Сцены экспортируются в JSON `lsde-blueprints` вместе с интерфейсом GDScript, где на каждую сцену есть константа. Runtime LSDEDE для GDScript воспроизводит их в игре. См. [Экспорт сцен](/ru/scenes/graph-export), [Runtime LSDEDE](/ru/integration/runtime).

## Ссылки {#deep-links}

```gdscript
OS.shell_open("lsde://scene/" + scene_id)
```

Остальные действия описаны в разделе [Ссылки lsde://](/ru/integration/deep-links).

## Связанные страницы {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
