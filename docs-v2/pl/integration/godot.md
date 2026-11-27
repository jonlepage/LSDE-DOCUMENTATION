---
title: "Godot"
description: "Pliki CSV tłumaczeń Godot, sceny i interfejs GDScript oraz linki z edytora Godot."
outline: [2, 3]
verified: "2.9.1"
---

# Godot

Wariant `Godot [CSV]` zapisuje plik `<przestrzeń>.csv` dla każdej przestrzeni nazw: jeden wiersz na klucz, jedna kolumna na język. Godot wczytuje go przez `TranslationServer`, a gra odczytuje klucz za pomocą `tr()`. [Format Godot](https://docs.godotengine.org/en/stable/tutorials/i18n/internationalizing_games.html).

## Pliki językowe {#localization}

- Wiersz `?pluralrule` jest ignorowany przy imporcie.
- Kolumny `?context` i `?plural` nie są zapisywane: liczba mnoga trafia do osobnych kluczy (`jabłka_one`, `jabłka_other`), po jednym wierszu na każdy. Zobacz [Konteksty](/pl/writing/contexts).
- Ustawienia importu i eksportu opisuje strona [Lokalizacja](/pl/translation/localization).

## Sceny {#scenes}

Sceny są eksportowane jako JSON `lsde-blueprints` z interfejsem GDScript, który zawiera jedną stałą na scenę. Runtime LSDEDE dla GDScript odtwarza je w grze. Zobacz [Eksport scen](/pl/scenes/graph-export), [Runtime LSDEDE](/pl/integration/runtime).

## Linki {#deep-links}

```gdscript
OS.shell_open("lsde://scene/" + scene_id)
```

Pozostałe akcje opisuje strona [Linki lsde://](/pl/integration/deep-links).

## Powiązane strony {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
