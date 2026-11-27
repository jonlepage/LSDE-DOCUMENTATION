---
title: "Wprowadzenie"
description: "LSDE: edytor desktopowy do kluczy tłumaczeń, dialogów, scen i dubbingu gry."
outline: [2, 3]
verified: "2.9.1"
---

# Wprowadzenie

LSDE to edytor desktopowy do tekstów gry: kluczy tłumaczeń, dialogów, rozgałęzionych scen i dubbingu. Odczytuje i zapisuje pliki, których używa silnik gry.

- Projekt mieści się w jednym pliku `.lsde`, który można wersjonować.
- LLM działają z twoimi własnymi kluczami API.
- LSDE działa w systemie Windows.

<DocShot id="blueprints/scene" alt="Scena na kanwie: kwestia, wybór z dwiema opcjami, dwie odpowiedzi i notatka" />

## Funkcje {#scope}

| Funkcja | Strony |
|---|---|
| Klucze i kwestie | [Drzewo kluczy](/pl/writing/keys-tree), [Edytor dialogów](/pl/writing/dialog-editor) |
| Postacie, przedmioty, miejsca | [Karty](/pl/writing/variables) |
| Liczba mnoga, rodzaje, warianty | [Konteksty](/pl/writing/contexts) |
| Rozgałęzione sceny | [Blueprinty](/pl/scenes/blueprints), [Czytnik scen](/pl/scenes/blueprint-reader) |
| Pliki gry | [Lokalizacja](/pl/translation/localization), [Eksport scen](/pl/scenes/graph-export) |
| Tłumaczenie i zatwierdzanie | [Tłumaczenie przez LLM](/pl/translation/translate-with-llm), [Zatwierdzanie](/pl/translation/translation-status) |
| Dubbing | [Dubbing](/pl/voice/voices), [Synchronizacja ust](/pl/voice/lipsync) |
| Sterowanie przez agenta | [MCP](/pl/ai/mcp) |

## Na początek {#next}

<PageCards pages="getting-started/installation getting-started/first-project getting-started/workspace writing/keys-tree" />
