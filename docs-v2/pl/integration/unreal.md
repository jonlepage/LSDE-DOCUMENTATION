---
title: "Unreal Engine"
description: "Easy Localization, String Tables lub Gettext PO, sceny i interfejs C++."
outline: [2, 3]
verified: "2.9.1"
---

# Unreal Engine

LSDE oferuje trzy warianty, po jednym na format tekstu w Unreal.

## Pliki językowe {#localization}

| Wariant | Pliki | Szczegóły |
|---|---|---|
| `Unreal Engine [Easy Localization]` | Jeden dla wszystkich języków | Kolumna `Namespace` jest pierwsza, języki zapisuje się jako `lang-fr`, z CRLF. Wtyczka [UE4EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool) |
| `Unreal Engine [STRING TABLE CSV]` | `<język>/<przestrzeń>.csv` | Natywne [String Tables](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-string-tables-for-text-in-unreal-engine). Znaki nowej linii zapisuje się jako `\n` |
| `Unreal Engine [GETTEXT PO]` | `<język>/<przestrzeń>.po` | [Localization Dashboard](https://dev.epicgames.com/documentation/en-us/unreal-engine/localization-overview-for-unreal-engine). Klucz znajduje się w `msgctxt` (`UI,menu.file`); liczba mnoga z pliku jest ignorowana |

Ustawienia importu i eksportu opisuje strona [Lokalizacja](/pl/translation/localization).

## Sceny {#scenes}

Sceny są eksportowane jako JSON `lsde-blueprints` z interfejsem C++, który zawiera jedną stałą na scenę. Runtime LSDEDE dla C++ odtwarza je w grze. Zobacz [Eksport scen](/pl/scenes/graph-export), [Runtime LSDEDE](/pl/integration/runtime).

## Linki {#deep-links}

```cpp
FPlatformProcess::LaunchURL(*(TEXT("lsde://scene/") + SceneId), nullptr, nullptr);
```

Pozostałe akcje opisuje strona [Linki lsde://](/pl/integration/deep-links).

## Powiązane strony {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
