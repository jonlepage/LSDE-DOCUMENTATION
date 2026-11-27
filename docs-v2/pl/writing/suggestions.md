---
title: "Podpowiedzi"
description: "Lista wyboru przy kursorze po naciśnięciu klawisza wyzwalającego: klucze, karty, tagi audio i tekst wstawiany wokół."
outline: [2, 3]
verified: "2.9.1"
---

# Podpowiedzi

Klawisz wyzwalający otwiera listę wyboru przy kursorze; wybrany wpis zastępuje wpisany znak. Lista otwiera się w edytorze dialogów, w panelu Głosy i w blokach scen.

## Lista {#list}

<DocShot id="suggestions/list" alt="Lista otwarta klawiszem $ na końcu kwestii, z blokiem szczegółów" />

<ShotLegend for="suggestions/list">

1. <Ui i18n="suggest.search" en="Filter…">Filtruj…</Ui>: wyszukiwanie po podciągu, w którym `mnt` znajduje `menu.title`.
2. Wstawiana wartość: ścieżka klucza albo pierwszy tag karty.
3. Szczegóły wpisu: tekst klucza w języku referencyjnym albo notatka karty. <kbd>Ctrl</kbd> + <kbd>Spacja</kbd> je pokazuje lub ukrywa.

</ShotLegend>

| Klawisz | Działanie |
|---|---|
| <kbd>Enter</kbd> | Wstawia wpis. |
| <kbd>Esc</kbd> | Zamyka listę; wpisany znak pozostaje. |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | Po wstawieniu usuwa wpis i przywraca znak. |

## Wyzwalacze {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ustawienia projektu</Ui> → <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">Podpowiedzi</Ui>.

<DocShot id="suggestions/settings" alt="Sekcja Podpowiedzi w ustawieniach projektu, pierwszy wyzwalacz rozwinięty" />

<ShotLegend for="suggestions/settings">

1. <Ui i18n="panel.projectSettings.suggestEnabledHint" en="Active">Aktywny</Ui>: po odznaczeniu klawisz niczego już nie otwiera.
2. Nazwa wyzwalacza.
3. <Ui i18n="panel.projectSettings.suggestRowKeystroke" en="Keystroke">Klawisz</Ui>: znak i wymagane modyfikatory.
4. <Ui i18n="panel.projectSettings.suggestRowInsert" en="Insertion">Wstawianie</Ui>: tekst zapisywany przed wpisem i po nim.
5. <Ui i18n="panel.projectSettings.suggestRowSources" en="Sources">Źródła</Ui>: <Ui i18n="suggest.groupProjectKeys" en="Project keys">Klucze projektu</Ui>, <Ui i18n="suggest.audioTagsToken" en="Audio tags">Tagi audio</Ui> lub kategoria kart. Kolejność plakietek to kolejność grup na liście.
6. <Ui i18n="panel.projectSettings.suggestRowLocales" en="Languages">Języki</Ui>, w których klawisz otwiera listę. Kliknięcie prawym przyciskiem zostawia tylko ten język.
7. Uchwyt do zmiany kolejności i usuwanie.
8. <Ui i18n="common.trigger" en="Trigger">Wyzwalacz</Ui>: dodaje pusty wyzwalacz.

</ShotLegend>

## Zasada naciśnięcia {#matching}

- Zaznaczony modyfikator jest wymagany.
- Odznaczone <kbd>Shift</kbd> i <kbd>AltGr</kbd> są nadal tolerowane: na niektórych klawiaturach tak wpisuje się `$` i `{`.
- Sam <kbd>Ctrl</kbd> lub <kbd>Alt</kbd> nigdy nie otwiera listy: <kbd>Ctrl</kbd> + <kbd>V</kbd> pozostaje wklejaniem.
- Gdy pasuje kilka wyzwalaczy, wygrywa najbardziej wymagający, a potem pierwszy na liście.

## Nowy projekt {#defaults}

| Klawisz | Źródła | Wstawianie |
|---|---|---|
| `$` | <Ui i18n="suggest.groupProjectKeys" en="Project keys">Klucze projektu</Ui> | `$t(…)` |
| `<` | Brak | `<…/>` |
| `#` | Brak | Sam wpis |

<Ui i18n="common.restoreDefaults" en="Restore defaults">Przywróć wartości domyślne</Ui> w menu „…” przywraca te trzy wyzwalacze.

## Szczegóły {#good-to-know}

- Karta bez tagu lub wyłączona nie pojawia się na liście.
- Gdy zaznaczone są wszystkie języki, języki dodane później również zostają zaznaczone.
- Wyzwalacze są zapisywane w projekcie. Wyświetlanie szczegółów to ustawienie osobiste: <Ui i18n="appSettings.suggestionDetails" en="Details during a suggestion">Szczegóły podczas podpowiedzi</Ui> w ustawieniach aplikacji.

## Powiązane strony {#related}

<PageCards pages="writing/dialog-editor writing/variables writing/keys-tree voice/voices settings/project-settings settings/app-settings" />
