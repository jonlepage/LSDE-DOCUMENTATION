---
title: "Zatwierdzanie"
description: "Zatwierdzanie i blokowanie tłumaczenia, oznaczanie celowo pustego pola i wykrywanie nieaktualnych tłumaczeń."
outline: [2, 3]
verified: "2.9.1"
---

# Zatwierdzanie

Każdy wiersz pokazuje, czy jego tłumaczenie zostało zatwierdzone i czy nadal odpowiada tekstowi w języku głównym.

## W edytorze {#row}

<DocShot id="translation-status/row" alt="Blok edytora: zatwierdzony wiersz francuski, trzy tłumaczenia oznaczone jako nieaktualne" />

<ShotLegend for="translation-status/row">

1. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">Oznacz to tłumaczenie jako zatwierdzone</Ui>: wiersz staje się tylko do odczytu. Drugie kliknięcie ponownie go otwiera.
2. <Ui i18n="panel.dialogEditor.translationOutdated" en="The source text changed after this translation">Tekst źródłowy zmienił się po tym tłumaczeniu</Ui>: bursztynowy zegar nieaktualnego tłumaczenia.
3. Kod języka. Jego etykietka podaje datę ostatniej zmiany.

</ShotLegend>

## Zatwierdzenie {#reset}

- Każda zmiana tekstu znosi zatwierdzenie: wpisywanie, zaakceptowane zadanie, zamiana, import, agent MCP.
- Ponowne wpisanie dokładnie tego samego tekstu go nie znosi.
- W zatwierdzonym wierszu nadal można użyć <Ui i18n="panel.notes.addNote" en="Add a note">Dodaj notatkę</Ui>.
- Eksporter może zapisywać tylko zatwierdzone tłumaczenia. Zobacz [Eksport scen](/pl/scenes/graph-export).

## Celowo puste pole {#empty}

Znacznik w pustym wierszu oznacza <Ui i18n="panel.dialogEditor.approveEmpty" en="Nothing to translate in this language">Nic do tłumaczenia w tym języku</Ui>: pole nie liczy się już jako brakujące tłumaczenie.

## Nieaktualne tłumaczenia {#outdated}

Bursztynowy zegar sygnalizuje tłumaczenie wykonane z tekstu w języku głównym, który się od tego czasu zmienił.

- Powrót do pierwotnego tekstu go wyłącza.
- Poprawka wielkości liter, interpunkcji lub spacji niczego nie dezaktualizuje.
- Drzewo kluczy filtruje te klucze: <Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">Nieaktualne tłumaczenia</Ui>.
- Przy pierwszym otwarciu projektu wszystkie tłumaczenia uznaje się za aktualne.

## Powiązane strony {#related}

<PageCards pages="writing/dialog-editor translation/cross-language-checks translation/pending-changes writing/keys-tree scenes/graph-export" />
