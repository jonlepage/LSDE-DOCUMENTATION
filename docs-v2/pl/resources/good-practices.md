---
title: "Dobre praktyki"
description: "Nazewnictwo kluczy, teksty łatwe do tłumaczenia, kontekst dla tłumaczy i LLM, projekt prowadzony z repozytorium gry."
outline: [2, 3]
verified: "2.9.1"
---

# Dobre praktyki

## Klucze {#keys}

- Ścieżka, którą da się zrozumieć bez kodu: `ui.menus.new_game.label`. Zadanie <Ui i18n="task.fill" en="Fill in">Wypełnij</Ui> korzysta z niej, aby napisać tekst.
- Pierwszy segment to przestrzeń nazw: staje się plikiem językowym. Zobacz [Nazewnictwo kluczy](/pl/writing/key-naming).
- W kodzie klucz zapisuje się w pełnej postaci: `` t(`items.${id}.name`) `` umyka [skanerowi](/pl/translation/code-scan). Powiązanie zachowuje tabela, która przypisuje każdej wartości jej pełny klucz.
- Pole danych o unikalnej nazwie, takie jak `i18nKey`, odnajduje się wyrażeniem; `key` może oznaczać cokolwiek.

| Czego unikać | Wada |
|---|---|
| `game.events.001` | Zbyt ogólne: gdzie używane jest to zdarzenie? |
| `scenes.scenes_harbor.intro` | Ścieżka się powtarza |
| `ui.menus.new_game_label` | Ostatni segment skleja dwie informacje |

## Teksty {#writing}

- Jedno pełne zdanie na klucz: nigdy dwa klucze sklejone ze sobą ani tekst dzielony przez `split()`. Szyk wyrazów zmienia się między językami.
- Tekst zrozumiały poza swoim ekranem: „Przejdź do płatności” zamiast „Kliknij tutaj”.
- Nazwane znaczniki, `{{count}}` zamiast `{0}`. Znacznik HTML ma identyfikator, `<img id=1/>`, nigdy styl.
- Żadnych idiomów ani gier słów w tekście ogólnym.
- Liczba mnoga i rodzaje jako warianty (`_one`, `_female`), nie w kodzie: każdy język zapisuje wszystkie swoje formy. Zobacz [Konteksty](/pl/writing/contexts).

## Kontekst {#context}

| Nośnik | Zawartość |
|---|---|
| [Notatka](/pl/writing/notes) | Co się dzieje i jaki jest ton kwestii |
| [Właściwość](/pl/writing/properties) | Ograniczenie wyświetlania, zrzut ekranu |
| [Karta](/pl/writing/variables) | Postać i jej sposób mówienia |
| [Zadanie własne](/pl/ai/llm-tasks#custom) | Kontekst dołączany do żądania LLM |

## Projekt i repozytorium {#project}

- Trzymaj plik `.lsde` w repozytorium gry i zaznacz <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">Rozpakowana kopia</Ui>, aby czytać różnice w Gicie.
- Ustaw eksporter na zapis projektu: pliki gry nadążają za projektem. Zobacz [Eksport scen](/pl/scenes/graph-export).
- Włącz monitorowanie [niespójności](/pl/translation/cross-language-checks): zgubiony token widać przed trafieniem do gry.
- Zatwierdzaj sprawdzone tłumaczenia: nie zmienią się już przez pomyłkę. Zobacz [Zatwierdzanie](/pl/translation/translation-status).
- Zaimportuj ponownie pliki gry, zanim utworzysz klucze, które skaner zgłasza jako brakujące.

## Powiązane strony {#related}

<PageCards pages="writing/key-naming writing/contexts writing/notes translation/code-scan translation/cross-language-checks" />
