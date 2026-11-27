---
title: "Runtime LSDEDE"
description: "Silnik wykonawczy wyeksportowanych scen w TypeScript, C#, C++ lub GDScript."
outline: [2, 3]
verified: "2.9.1"
---

# Runtime LSDEDE

LSDEDE wczytuje JSON `lsde-blueprints` i przechodzi graf scen w grze. Gra wyświetla; runtime mówi jej, co wyświetlić, przez funkcje zwrotne. Istnieje w wersjach TypeScript, C#, C++ i GDScript, bez zależności.

## Dane wejściowe {#input}

| Plik | Źródło |
|---|---|
| Sceny w JSON | [Eksport scen](/pl/scenes/graph-export) |
| Typowany interfejs | Opcja eksportera |
| Teksty dla każdego języka | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">Zapisuj teksty osobno</Ui> |

Warunki i akcje wywołują funkcje, które gra przekazuje do runtime'u.

## Role {#roles}

| | Rola |
|---|---|
| LSDE | Zapisuje graf i odtwarza go bez gry ([Czytnik scen](/pl/scenes/blueprint-reader)) |
| Runtime | Przechodzi ten sam graf w grze, z prawdziwymi wartościami |
| Gra | Wyświetla okno dialogowe, wybory, portret i głos |

## Zasoby {#resources}

- [Dokumentacja runtime'u](https://jonlepage.github.io/LS-Dialog-Editor-Engine/)
- [Pełny przewodnik dla LLM](https://jonlepage.github.io/LS-Dialog-Editor-Engine/llm-full-guide.txt)
- [Demo TypeScript](https://jonlepage.github.io/LSDEDE-DEMO-TS/)
- [Demo Unity](https://jonlepage.github.io/LSDEDE-runtime/)

## Powiązane strony {#related}

<PageCards pages="scenes/graph-export scenes/blueprints scenes/blueprint-reader integration/unity integration/godot" />
