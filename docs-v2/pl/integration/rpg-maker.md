---
title: "RPG Maker"
description: "RPG Maker MZ i MV: teksty z danych gry lub pliki tłumaczeń pluginu i18n od LEPASOFT."
outline: [2, 3]
verified: "2.9.1"
---

# RPG Maker

LSDE tłumaczy gry RPG Maker MZ i MV. VX Ace i wcześniejsze wersje nie są obsługiwane: ich dane nie są zapisane w JSON.

| Wariant | Zapisuje |
|---|---|
| `MZ [I18N-LEPASOFT]` | Pliki w `data/i18n/<język>/`; dane gry pozostają nienaruszone |
| <Ui i18n="project.variant.rpgMakerMzGameData" en="MZ [GAME DATA]">MZ [DANE GRY]</Ui>, <Ui i18n="project.variant.rpgMakerMvGameData" en="MV [GAME DATA]">MV [DANE GRY]</Ui> | Teksty bezpośrednio w `data/` |

## Odczytywane dane {#read}

Import wskazuje folder projektu RPG Maker i wyodrębnia z niego:

- mapy (`Map001.json`…), oddziały i zdarzenia wspólne;
- bazę danych: bohaterów, klasy, umiejętności, przedmioty, bronie, pancerze, wrogów, stany;
- terminy z `System.json`;
- w MZ nazwę wyświetlaną nad oknem dialogowym.

## Z pluginem {#plugin}

`MZ [I18N-LEPASOFT]` zapisuje jeden folder na język, który odwzorowuje strukturę danych ograniczoną do tekstów. Język referencyjny nie jest zapisywany ponownie. Plugin: [LSDE_i18n.js](https://raw.githubusercontent.com/jonlepage/LSDE-RMMZ-I18N/refs/heads/main/dist/LSDE_i18n.js), który dodaje wybór języka w grze.

Ponowny import odczytuje razem dane gry i tłumaczenia.

## Bez pluginu {#game-data}

Teksty są zapisywane w miejscu oryginałów w `data/`, z zachowaniem układu. Gra zawiera wtedy tylko jeden język naraz. Aby wypróbować bez zmieniania gry: <Ui i18n="common.exportAs" en="Export as…">Eksportuj jako…</Ui>.

## Powiązane strony {#related}

<PageCards pages="translation/localization getting-started/first-project translation/translate-with-llm translation/code-scan" />
