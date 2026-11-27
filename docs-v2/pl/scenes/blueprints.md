---
title: "Blueprinty"
description: "Scena z połączonych bloków: typy bloków, gesty na kanwie i automatyczne rozmieszczanie."
outline: [2, 3]
verified: "2.9.1"
---

# Blueprinty

Scena to graf bloków powiązanych połączeniami. Każda scena to folder w `__blueprints__`, a każdy blok to klucz (`DIALOG-001`).

## Ekran {#window}

Układ <Ui i18n="layouts.factoryBlueprint" en="BLUEPRINT">BLUEPRINT</Ui> łączy wszystko, czego potrzeba do budowy sceny.

<DocShot id="blueprints/window" alt="Układ BLUEPRINT: drzewo scen, kanwa, właściwości i edytor dialogów" />

<ShotLegend for="blueprints/window">

1. Sceny projektu i ich bloki.
2. Kolumna akcji: <Ui i18n="panel.blueprints.actionTemplate" en="Create from a block template">Utwórz z szablonu bloku</Ui>, <Ui i18n="common.undo" en="Undo">Cofnij</Ui>, <Ui i18n="common.redo" en="Redo">Ponów</Ui>, <Ui i18n="panel.blueprints.actionAi" en="Generate with AI">Generuj z AI</Ui>, <Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">Otwórz czytnik</Ui>.
3. Liczba bloków sceny według typu.
4. Ściąga skrótów zależna od zaznaczenia. <kbd>H</kbd> ją ukrywa.
5. <Ui i18n="panel.blueprints.settingsTitle" en="Graph settings">Ustawienia grafu</Ui>: siatka, przyciąganie, bezwładność, połączenia, minimapa i eksport do obrazu.
6. <Ui i18n="panel.blueprints.layoutsTitle" en="Auto layouts">Automatyczne rozmieszczanie</Ui> sceny.
7. Właściwości i tekst zaznaczonego bloku we wszystkich językach.

</ShotLegend>

## Bloki {#blocks}

<DocShot id="blueprints/scene" alt="Scena z pięcioma blokami: kwestia, wybór z dwiema opcjami, dwie odpowiedzi i notatka" />

| Klawisz | Typ | Zawartość | Wyjścia |
|---|---|---|---|
| <kbd>D</kbd> | <Ui i18n="panel.blueprints.kindDialog" en="Dialogue">Dialog</Ui> | Przetłumaczona kwestia i postać, która ją wypowiada | Jedno |
| <kbd>C</kbd> | <Ui i18n="panel.blueprints.kindChoice" en="Choice">Wybór</Ui> | Opcje gracza, każda przetłumaczona | Jedno na opcję |
| <kbd>B</kbd> | <Ui i18n="panel.blueprints.kindCondition" en="Condition">Warunek</Ui> | Przypadki sprawdzane po kolei: wygrywa pierwszy prawdziwy | Jedno na przypadek + domyślne |
| <kbd>R</kbd> | <Ui i18n="panel.blueprints.kindRouter" en="Router">Router</Ui> | Sprawdzane są wszystkie przypadki: każdy prawdziwy uruchamia swój tor | Jedno na przypadek + `then`, `catch` |
| <kbd>A</kbd> | <Ui i18n="panel.blueprints.kindAction" en="Action">Akcja</Ui> | Wywołania funkcji silnika gry | `then`, `catch` |
| <kbd>N</kbd> | <Ui i18n="panel.blueprints.kindNote" en="Note">Notatka</Ui> | Tekst dla zespołu, nigdy nieeksportowany | Brak |

- Gdy blok jest zaznaczony, nowy blok zostaje połączony z jego aktywnym wyjściem. Bez zaznaczenia nowy blok pojawia się niepołączony na środku widoku.
- Numer usuniętego bloku nigdy nie jest używany ponownie.
- Zmiana nazwy sceny zmienia nazwy kluczy jej bloków.
- Kwestie wyświetlają się w drzewie kluczy jako przygaszone: tam się je tłumaczy, ale tworzy i usuwa się je z kanwy.

## Gesty {#gestures}

| Gest | Działanie |
|---|---|
| Kółko myszy | Powiększa wokół kursora |
| Przeciąganie prawym lub środkowym przyciskiem | Przesuwa widok |
| Prawy przycisk | Otwiera menu wskazanego obiektu |
| Przeciąganie z wyjścia | Tworzy połączenie, które upuszcza się na bloku |
| Przeciąganie bloku | Przesuwa zaznaczenie z przyciąganiem i prowadnicami |
| Dwukrotne kliknięcie | Pozwala pisać we wskazanej kwestii lub opcji |
| <kbd>F</kbd> | <Ui i18n="panel.blueprints.fit" en="Fit to content">Dopasuj do zawartości</Ui> |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> · <kbd>Esc</kbd> · <kbd>Del</kbd> | Zaznacz wszystko · odznacz · usuń |
| <kbd>↑</kbd> <kbd>↓</kbd> | <Ui i18n="panel.blueprints.hintPort" en="Active exit">Aktywne wyjście</Ui> zaznaczonego bloku |
| <kbd>←</kbd> <kbd>→</kbd> | <Ui i18n="panel.blueprints.hintFollow" en="Follow the wires">Podążaj za połączeniami</Ui> od bloku do bloku |
| <kbd>Ctrl</kbd> + strzałka | <Ui i18n="panel.blueprints.hintNudge" en="Move the block">Przesuń blok</Ui> |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | Cofa, tylko w otwartej scenie |

## Menu kanwy {#menu}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="blueprints/menu" alt="Menu prawego przycisku na pustym miejscu kanwy, otwarte podmenu Nowy" />
</template>

<ShotLegend for="blueprints/menu">

1. <Ui i18n="panel.blueprints.newBlock" en="New">Nowy</Ui>: tworzy blok pod kursorem.
2. Sześć typów bloków z ich literami.

</ShotLegend>

To samo menu przełącza opcje <Ui i18n="panel.blueprints.snap" en="Snap to grid">Przyciągaj do siatki</Ui>, <Ui i18n="panel.blueprints.settingsMinimap" en="Minimap">Minimapa</Ui>, <Ui i18n="panel.blueprints.settingsMainTrack" en="Main track number">Numer toru głównego</Ui> i <Ui i18n="common.shortcuts" en="Shortcuts">Skróty</Ui>.

</SideBySide>

## Automatyczne rozmieszczanie {#layouts}

<SideBySide media="left" width="60px">
<template #media>
<DocShot id="blueprints/layouts" alt="Kolumna automatycznego rozmieszczania" />
</template>

| Rozmieszczenie | Działanie |
|---|---|
| <Ui i18n="panel.blueprints.layoutFlow" en="Flow">Przepływ</Ui> | Układa bloki w kolumnach według głębokości, z jak najmniejszą liczbą skrzyżowań |
| <Ui i18n="panel.blueprints.layoutTree" en="Tree">Drzewo</Ui> | Rezerwuje pas dla każdej gałęzi |
| <Ui i18n="panel.blueprints.layoutLanes" en="Lanes">Tory</Ui> | Umieszcza każdą postać w jej własnym wierszu |
| <Ui i18n="common.grid" en="Grid">Siatka</Ui> | Układa według nazwy, bez uwzględniania połączeń |
| <Ui i18n="panel.blueprints.layoutCompact" en="Compact">Zagęszczenie</Ui> | Zachowuje układ i usuwa puste miejsca |
| <Ui i18n="panel.blueprints.spaceIn" en="Tighten">Ściśnij</Ui>, <Ui i18n="panel.blueprints.spaceOut" en="Spread out">Rozsuń</Ui> | Zmienia wszystkie odległości o jeden stopień |

</SideBySide>

Zablokowany blok nigdy się nie przesuwa: pozostałe układają się wokół niego.

## Powiązane strony {#related}

<PageCards pages="scenes/blueprint-reader scenes/sequence-generation scenes/graph-export writing/variables writing/dialog-editor" />
