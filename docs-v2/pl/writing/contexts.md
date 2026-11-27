---
title: "Konteksty"
description: "Odmiana klucza według liczby, rodzaju lub innej danej gry, z sufiksami silnika."
outline: [2, 3]
verified: "2.9.1"
---

# Konteksty

Wariant to klucz, którego ostatni segment kończy się afiksem: `menu.save_one`, `menu.save_female`. LSDE odczytuje te afiksy tak jak silnik i18n gry.

Nowy projekt otrzymuje trzy grupy: rodzaj, wartość logiczna i liczba mnoga. Ustawia się je w sekcji <Ui i18n="panel.projectSettings.title" en="Project settings">Ustawienia projektu</Ui> → <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">Konteksty</Ui>.

## Grupy {#groups}

<DocShot id="contexts/settings" alt="Sekcja Konteksty: podgląd odmienionego klucza i trzy grupy" />

<ShotLegend for="contexts/settings">

1. Podgląd klucza złożonego z każdą grupą i liczba kluczy z kontekstem w projekcie.
2. <Ui i18n="contextSettings.add" en="Add a group">Dodaj grupę</Ui>: pusta grupa lub szablon (liczba mnoga, liczebniki porządkowe, rodzaj…).
3. <Ui i18n="contextSettings.enabled" en="Read this affix in keys">Czytaj ten afiks w kluczach</Ui>: po odznaczeniu te klucze są odczytywane jak zwykłe klucze.
4. Nazwa skrócona, wyświetlana na plakietkach, i nazwa grupy.
5. Kolor grupy, powtórzony na jej plakietkach.
6. Przenieś wyżej, przenieś niżej, duplikuj, usuń. Usunięcie grupy nie usuwa żadnego klucza.
7. Wartości: rozpoznawane afiksy.
8. Liczba kluczy z afiksem tej grupy.
9. <Ui i18n="contextSettings.llmDescription" en="Description for the LLM">Opis dla LLM</Ui>: co grupa oznacza w tym projekcie. Nigdy nie trafia do gry.
10. <Ui i18n="common.advanced" en="Advanced">Zaawansowane</Ui>: źródło wartości, separator, wariant bez afiksu.

</ShotLegend>

Kolejność grup to kolejność afiksów w kluczu. i18next oczekuje liczby mnogiej na końcu: `klucz_male_one`.

### Zaawansowane {#advanced}

<DocShot id="contexts/advanced" alt="Grupa liczby mnogiej z rozwiniętymi ustawieniami zaawansowanymi" />

<ShotLegend for="contexts/advanced">

1. Wartości grupy CLDR wyznaczone na podstawie języków projektu.
2. <Ui i18n="common.values" en="Values">Wartości</Ui>: <Ui i18n="contextSettings.sourceList" en="List written here">Lista zapisana tutaj</Ui>, <Ui i18n="contextSettings.sourceCldrCardinal" en="Language plurals (CLDR)">Liczba mnoga języka (CLDR)</Ui>, <Ui i18n="contextSettings.sourceCldrOrdinal" en="Language ordinals (CLDR)">Liczebniki porządkowe języka (CLDR)</Ui>.
3. <Ui i18n="common.separator" en="Separator">Separator</Ui>: znak przed afiksem, `_` w i18next. Kropka jest odrzucana.
4. <Ui i18n="contextSettings.allowsAbsentValue" en="The variant without this affix is legitimate">Wariant bez tego afiksu jest prawidłowy</Ui>: klucz bez afiksu służy silnikowi jako wartość zapasowa.

</ShotLegend>

## Odmiana klucza {#decline}

Kliknij klucz prawym przyciskiem → <Ui i18n="keyMenu.createVariants" en="Create contexts…">Utwórz konteksty…</Ui>.

<DocShot id="contexts/modal" alt="Okno Utwórz konteksty: jedna kolumna na grupę i podgląd kluczy" />

<ShotLegend for="contexts/modal">

1. Pole wyboru grupy zaznacza lub odznacza wszystkie jej wartości.
2. <Ui i18n="contextVariants.absentValue" en="(none)">(żadna)</Ui>: tworzy też klucz bez tego afiksu.
3. Podgląd kluczy utworzonych, istniejących i usuniętych.
4. Przycisk podaje, co faktycznie zostanie utworzone i usunięte.

</ShotLegend>

Zaznaczenie tworzy wariant, odznaczenie go usuwa. Warianty zawierające tekst są sygnalizowane przed usunięciem.

## Drzewo i edytor {#display}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="contexts/tree" alt="Drzewo kluczy: klucz bazowy i jego rozwinięte warianty liczby mnogiej" />
</template>

<ShotLegend for="contexts/tree">

1. Plakietka klucza bazowego: litera grupy i liczba wariantów. Kliknięcie je rozwija.
2. Warianty umieszczone pod swoim kluczem bazowym.
3. Inny klucz bazowy ze zwiniętymi wariantami.

</ShotLegend>

Kliknięcie plakietki prawym przyciskiem rozwija lub zwija wszystkie klucze.

</SideBySide>

<DocShot id="contexts/editor" alt="Edytor dialogów: klucz i jego warianty liczby mnogiej ułożone w jednym bloku" />

<ShotLegend for="contexts/editor">

1. Grupy, których warianty wyświetlają się w blokach.
2. Warianty i grupy klucza.
3. Afiks każdego wiersza.

</ShotLegend>

## Zasady odczytu {#good-to-know}

- Liczy się tylko ostatni segment: w `menu.one.save` segment `one` nie oznacza liczby mnogiej.
- `menu.other` jest odczytywany jako liczba mnoga, tak jak odczyta go silnik.
- Grupa CLDR proponuje tylko kategorie języków projektu: dla angielskiego i francuskiego `one`, `many` i `other`.

## Powiązane strony {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-naming translation/localization settings/project-settings" />
