---
title: "Drzewo kluczy"
description: "Tworzenie, zmiana nazw, przenoszenie i filtrowanie kluczy projektu."
outline: [2, 3]
verified: "2.9.1"
---

# Drzewo kluczy

Drzewo porządkuje teksty projektu w folderach.

- **Klucz** to tekst wskazywany ścieżką z kropkami: `menu.options.audio`.
- Segmenty przed ostatnim to **foldery**. Foldery pierwszego poziomu to **przestrzenie nazw**.

<DocShot id="keys-tree/in-window" dim alt="Okno LSDE, drzewo kluczy po lewej" />

## Panel {#anatomy}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/overview" alt="Panel drzewa kluczy, jedenaście ponumerowanych stref" />
</template>

<ShotLegend for="keys-tree/overview">

1. <Ui i18n="panel.keysTree.filters" icon="FILTER" en="Filters">Filtry</Ui>
2. <Ui i18n="panel.keysTree.flatPaths" icon="FLAT_LIST" en="Show full paths, without folders">Pokaż pełne ścieżki, bez folderów</Ui>
3. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">Nowy klucz…</Ui>
4. <Ui i18n="panel.keysTree.newFolder" icon="FOLDER_COMPACT" en="New folder…">Nowy folder…</Ui>
5. <Ui i18n="panel.keysTree.collapseAll" icon="COLLAPSE_ALL" en="Collapse around the selection">Zwiń wokół zaznaczenia</Ui>. Kliknięcie prawym przyciskiem zwija całe drzewo.
6. Pole wyszukiwania.
7. <Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES" en="Search inside key texts, not their names">Szukaj w tekstach kluczy, nie w ich nazwach</Ui>
8. <Ui i18n="common.matchCase" icon="MATCH_CASE" en="Match case">Uwzględniaj wielkość liter</Ui> i <Ui i18n="common.regularExpression" icon="USE_REGEX" en="Regular expression">Wyrażenie regularne</Ui>
9. Gwiazdka oznacza przestrzeń nazw.
10. Zielony znacznik: tłumaczenie jest zatwierdzone we wszystkich językach. Zobacz [Zatwierdzanie](/pl/translation/translation-status).
11. Zaznaczony klucz.

</ShotLegend>
</SideBySide>

Pasek narzędzi pojawia się tylko po najechaniu kursorem na panel.

## Tworzenie klucza lub folderu {#create}

<DocShot id="keys-tree/create-key" alt="Okno Nowy klucz" />

<Steps>

1. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">Nowy klucz…</Ui> lub kliknięcie wiersza prawym przyciskiem. Okno startuje od zaznaczonego wiersza.
2. <Ui i18n="common.key" en="Key">Klucz</Ui> lub <Ui i18n="common.folder" en="Folder">Folder</Ui> <Zone for="keys-tree/create-key" n="1" />.
3. <Ui i18n="modal.newKey.domain" en="Domain">Domena</Ui> <Zone for="keys-tree/create-key" n="2" />: przestrzeń nazw, do której trafia klucz.
4. <Ui i18n="modal.newKey.path" en="Structure path">Ścieżka struktury</Ui> <Zone for="keys-tree/create-key" n="3" />. Brakujące foldery zostają utworzone.
5. <Ui i18n="common.create" en="Create">Utwórz</Ui> <Zone for="keys-tree/create-key" n="5" /> lub <kbd>Enter</kbd>.

</Steps>

<Ui i18n="modal.newKey.keepOpen" en="Keep going">Kontynuuj</Ui> <Zone for="keys-tree/create-key" n="4" /> pozostawia okno otwarte, aby utworzyć kilka kluczy z rzędu. Zasady ścieżki opisuje strona [Nazewnictwo kluczy](/pl/writing/key-naming).

### Szablony {#templates}

Ścieżka może zawierać zmienne `${nazwa}` <Zone for="keys-tree/create-template" n="1" /> z wartościami rozdzielonymi przecinkami <Zone for="keys-tree/create-template" n="2" />. Dla każdej kombinacji powstaje jeden klucz <Zone for="keys-tree/create-template" n="3" />.

<DocShot id="keys-tree/create-template" alt="Szablon z dwiema zmiennymi, cztery klucze do utworzenia" />

```text
ui.${screen}.${action}     screen = title,pause     action = open,close

→ ui.title.open   ui.title.close   ui.pause.open   ui.pause.close
```

## Wyszukiwanie {#search}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/search" alt="Wyszukiwanie po nazwie w drzewie kluczy" />
</template>

Drzewo zachowuje znalezione wiersze <Zone for="keys-tree/search" n="1" /> i ich foldery nadrzędne. Znaleziony folder pokazuje swoją zawartość.

<Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">Szukaj w tekstach kluczy, nie w ich nazwach</Ui> przeszukuje wszystkie języki projektu.

</SideBySide>

## Filtrowanie {#filters}

<SideBySide media="right" width="330px">
<template #media>
<DocShot id="keys-tree/filters" alt="Lista filtrów drzewa kluczy" />
</template>

Zaznaczone filtry działają łącznie. Kliknięcie lejka <Zone for="keys-tree/filters" n="1" /> prawym przyciskiem wyłącza je wszystkie; drugie takie kliknięcie włącza je ponownie.

</SideBySide>

| Filtr | Zachowane klucze |
|---|---|
| <Ui i18n="panel.keysTree.filterMissing" icon="GLOBE">Brak tłumaczenia</Ui> | Jeden z języków jest pusty. Kody pustych języków wyświetlają się na końcu wiersza. |
| <Ui i18n="panel.keysTree.filterTasks" icon="RUNNING">Zadanie w toku</Ui> | Dotyczy ich zadanie LLM: oczekujące, w toku lub z gotowym wynikiem. |
| <Ui i18n="panel.keysTree.filterDeadKeys" icon="KEY_UNUSED">Martwe klucze</Ui> | Kod gry ich nie wywołuje według ostatniego [skanowania](/pl/translation/code-scan). |
| <Ui i18n="panel.keysTree.filterOutdated" icon="HISTORY">Nieaktualne tłumaczenia</Ui> | Tekst referencyjny zmienił się od czasu tłumaczenia. |
| <Ui i18n="panel.keysTree.filterDivergent" icon="WARNING">Niezgodne języki</Ui> | Języki nie zawierają tych samych tokenów. |
| <Ui i18n="panel.keysTree.filterDuplicateNames" icon="BLUEPRINT_NAMING">Zduplikowane nazwy</Ui> | Ostatni segment istnieje w innym miejscu drzewa. |

## Klawiatura {#keyboard}

| Klawisz | Działanie |
|---|---|
| <kbd>→</kbd> | Rozwija folder, a potem wchodzi do niego |
| <kbd>←</kbd> | Zwija folder lub przechodzi do folderu nadrzędnego |
| <kbd>F2</kbd> | Zmienia nazwę wiersza |
| <kbd>Del</kbd> | Usuwa zaznaczenie po potwierdzeniu |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | Kopiuje ścieżkę klucza |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> | Zaznacza wyświetlone klucze, bez folderów |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> · <kbd>Ctrl</kbd> + <kbd>Y</kbd> | Cofa lub ponawia operację w drzewie |
| <kbd>Shift</kbd> + kliknięcie | Zaznacza zakres wierszy |

## Przenoszenie {#move}

| Upuszczony na | Klucz trafia |
|---|---|
| środek folderu | do tego folderu, na koniec |
| górną lub dolną krawędź wiersza | w to miejsce, w tym samym folderze |
| środek klucza | tuż za niego |
| puste miejsce pod drzewem | na najwyższy poziom |

Jeśli nazwa już istnieje w miejscu docelowym, przeniesiony klucz otrzymuje nową nazwę.

## Menu kontekstowe {#context-menu}

<SideBySide media="left" width="380px">
<template #media>
<DocShot id="keys-tree/context-menu" alt="Menu kontekstowe klucza" />
</template>

<ShotLegend for="keys-tree/context-menu">

1. <Ui i18n="common.rename" en="Rename">Zmień nazwę</Ui>. Na folderze zmienia ścieżkę całej jego zawartości.
2. <Ui i18n="keyMenu.createVariants" en="Create contexts…">Utwórz konteksty…</Ui> Zobacz [Konteksty](/pl/writing/contexts).
3. <Ui i18n="common.copyKey" en="Copy key">Kopiuj klucz</Ui>: kopiuje pełną ścieżkę.
4. <Ui i18n="keyMenu.batchTasks" en="Batch tasks">Zadania wsadowe</Ui>: tłumaczenie, korekta lub podsumowanie zaznaczenia. Zobacz [Zadania LLM](/pl/ai/llm-tasks).
5. <Ui i18n="common.delete" en="Delete">Usuń</Ui>, po potwierdzeniu. <kbd>Ctrl</kbd> + <kbd>Z</kbd> cofa usunięcie.

</ShotLegend>
</SideBySide>

::: warning Zmiana nazwy nie zmienia kodu gry
Kod zachowuje starą ścieżkę. [Skaner kodu](/pl/translation/code-scan) pokazuje, gdzie klucz jest wywoływany.
:::

## Powiązane strony {#related}

<PageCards pages="writing/key-naming writing/dialog-editor writing/contexts translation/translation-status translation/code-scan ai/llm-tasks" />
