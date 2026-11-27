---
title: "Unity"
description: "Unity Localization (CSV, XLIFF), sceny i interfejs C# oraz linki z edytora Unity."
outline: [2, 3]
verified: "2.9.1"
---

# Unity

LSDE odczytuje i zapisuje pliki pakietu [Unity Localization](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/index.html). Tabela Unity odpowiada przestrzeni nazw.

## Pliki językowe {#localization}

| Wariant | Pliki | Szczegóły |
|---|---|---|
| `Unity [CSV]` | Jeden na tabelę, języki w kolumnach | Zapisywany z BOM i CRLF. Kolumna `Id` jest przechowywana we właściwościach klucza |
| `Unity [XLIFF 2.0]` | Jeden na język | Atrybut `id` jest zachowywany |
| `Unity [XLIFF 1.2]` | Jeden na język | Wersja, którą odczytuje większość biur tłumaczeń |

Numer wpisu jest zachowywany: klucz o zmienionej nazwie pozostaje tym samym wpisem w Unity. Ustawienia: [Lokalizacja](/pl/translation/localization).

## Sceny {#scenes}

Sceny są eksportowane jako JSON `lsde-blueprints` z interfejsem C#, który zawiera jedną stałą na scenę. Runtime LSDEDE dla C# odtwarza je w grze. Zobacz [Eksport scen](/pl/scenes/graph-export), [Runtime LSDEDE](/pl/integration/runtime).

## Linki {#deep-links}

`Application.OpenURL("lsde://scene/" + sceneId)` otwiera scenę w LSDE; `lsde://play/…` uruchamia czytnik. Pełne narzędzie: [Linki lsde://](/pl/integration/deep-links).

## Głosy {#voices}

Wybrane ujęcia są eksportowane jako pliki audio, wraz z plikiem `.lipsync.json`, gdy synchronizacja jest obliczona. Zobacz [Dubbing](/pl/voice/voices).

## Powiązane strony {#related}

<PageCards pages="translation/localization scenes/graph-export integration/runtime integration/deep-links voice/voices" />
