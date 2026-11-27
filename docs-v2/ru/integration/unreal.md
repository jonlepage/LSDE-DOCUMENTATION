---
title: "Unreal Engine"
description: "Easy Localization, String Tables или Gettext PO, сцены и интерфейс C++."
outline: [2, 3]
verified: "2.9.1"
---

# Unreal Engine

LSDE предлагает три варианта, по одному на каждый текстовый формат Unreal.

## Файлы языков {#localization}

| Вариант | Файлы | Подробности |
|---|---|---|
| `Unreal Engine [Easy Localization]` | Один на все языки | Столбец `Namespace` идёт первым, языки записываются как `lang-fr`, в CRLF. Плагин [UE4EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool) |
| `Unreal Engine [STRING TABLE CSV]` | `<language>/<namespace>.csv` | Встроенные [String Tables](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-string-tables-for-text-in-unreal-engine). Переводы строк записываются как `\n` |
| `Unreal Engine [GETTEXT PO]` | `<language>/<namespace>.po` | [Localization Dashboard](https://dev.epicgames.com/documentation/en-us/unreal-engine/localization-overview-for-unreal-engine). Ключ хранится в `msgctxt` (`UI,menu.file`); формы множественного числа из файла игнорируются |

Импорт и экспорт настраиваются в разделе [Локализация](/ru/translation/localization).

## Сцены {#scenes}

Сцены экспортируются в JSON `lsde-blueprints` вместе с интерфейсом C++, где на каждую сцену есть константа. Runtime LSDEDE для C++ воспроизводит их в игре. См. [Экспорт сцен](/ru/scenes/graph-export), [Runtime LSDEDE](/ru/integration/runtime).

## Ссылки {#deep-links}

```cpp
FPlatformProcess::LaunchURL(*(TEXT("lsde://scene/") + SceneId), nullptr, nullptr);
```

Остальные действия описаны в разделе [Ссылки lsde://](/ru/integration/deep-links).

## Связанные страницы {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
