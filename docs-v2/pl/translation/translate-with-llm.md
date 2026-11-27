---
title: "Tłumaczenie przez LLM"
description: "Tłumaczenie klucza, folderu lub fragmentu tekstu przez LLM, a potem przegląd każdej propozycji."
outline: [2, 3]
verified: "2.9.1"
---

# Tłumaczenie przez LLM

<Ui i18n="task.translate" en="Translate">Przetłumacz</Ui> zapisuje każdy język na podstawie języka referencyjnego. Nic nie trafia do projektu przed kliknięciem <Ui i18n="common.accept" en="Accept">Akceptuj</Ui>.

## Dla klucza {#key}

<SideBySide media="right" width="340px">
<template #media>
<DocShot id="translate-with-llm/menu" alt="Menu zadań otwarte z nagłówka bloku edytora" />
</template>

<ShotLegend for="translate-with-llm/menu">

1. Iskra w nagłówku bloku, widoczna po najechaniu kursorem.
2. <Ui i18n="task.translate" en="Translate">Przetłumacz</Ui>. Pozostałe zadania opisuje strona [Zadania LLM](/pl/ai/llm-tasks).

</ShotLegend>

Menu dotyczy całego klucza, we wszystkich jego językach.

</SideBySide>

## Potwierdzenie {#confirm}

<DocShot id="translate-with-llm/confirm" alt="Okno Potwierdź zadanie: cztery wiersze, po jednym na język, zaznaczony tylko jeden" />

<ShotLegend for="translate-with-llm/confirm">

1. Pominięte wiersze: język referencyjny (strzałka) i już napisane tłumaczenia (znacznik).
2. Zaznaczony wiersz jest wysyłany jako jedno żądanie. Pominięty wiersz można zaznaczyć ręcznie.
3. <Ui i18n="modal.confirmTask.note" en="Instruction for this run (optional)">Wskazówka dla tej serii (opcjonalnie)</Ui>: dodaje się do instrukcji zadania.
4. <Ui i18n="modal.confirmTask.grouped" en="Grouped sending">Wysyłanie grupowe</Ui>: do 20 kluczy na żądanie, każdy z własną propozycją.
5. <Ui i18n="modal.confirmTask.run" en="Run 1 task(s)">Uruchom zadania (1)</Ui>: przycisk podaje liczbę zadań, które zostaną wysłane.

</ShotLegend>

## Dla folderu lub sceny {#folder}

Kliknij folder prawym przyciskiem → <Ui i18n="keyMenu.batchTasks" en="Batch tasks">Zadania wsadowe</Ui>. Scenę tłumaczy się tak samo, przez jej folder w `__blueprints__`.

<DocShot id="translate-with-llm/batch" alt="Potwierdzenie tłumaczenia wsadowego z rozwiniętymi regułami filtrowania" />

<ShotLegend for="translate-with-llm/batch">

1. Reguły pomijające wiersze, wstępnie zaznaczone zależnie od zadania.
2. <Ui i18n="modal.confirmTask.maxDepth" en="Maximum nesting level">Maksymalny poziom zagnieżdżenia</Ui>: `0` obejmuje całe poddrzewo.
3. <Ui i18n="modal.confirmTask.ignorePattern" en="Exclusion pattern">Wzorzec wykluczenia</Ui>: pomija pasujące ścieżki. `|` rozdziela kilka wzorców; `*` każe je czytać jako wyrażenie regularne.
4. Liczba zaznaczonych wierszy względem łącznej liczby.

</ShotLegend>

| Opcja | Działanie |
|---|---|
| <Ui i18n="modal.confirmTask.rule.skipKeysHiddenByTreeFilter" en="Skip keys hidden by the tree">Pomijaj klucze ukryte przez drzewo</Ui> | Wysyłane są tylko klucze wyświetlane w drzewie. Z filtrem <Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">Nieaktualne tłumaczenia</Ui> tłumaczone ponownie są tylko one. |
| <Ui i18n="modal.confirmTask.applyToAllTasks" en="Apply these rules to every task">Zastosuj te reguły do wszystkich zadań</Ui> | Bieżące reguły obowiązują we wszystkich zadaniach. |
| <Ui i18n="modal.confirmTask.restoreDefaults" en="Factory settings">Ustawienia fabryczne</Ui> | Przywraca domyślne reguły zadania. |

## Dla fragmentu tekstu {#range}

Zaznacz fragment w wierszu, a potem kliknij prawym przyciskiem → <Ui i18n="common.aiTasks" en="AI tasks">Zadania AI</Ui>. Wysyłany jest tylko ten fragment, w tym języku, a odpowiedź wraca na jego miejsce (<Ui i18n="modal.confirmTask.range" en="Range 9 to 34">Zakres od 9 do 34</Ui>).

## Kolejka {#queue}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="translate-with-llm/running" alt="Drzewo kluczy: tłumaczony klucz i jego foldery oznaczone na żółto" />
</template>

<ShotLegend for="translate-with-llm/running">

1. Klucz w trakcie tłumaczenia, zablokowany do czasu decyzji.
2. Jego foldery mają to samo oznaczenie, nawet zwinięte.

</ShotLegend>

</SideBySide>

Zadania są wysyłane pojedynczo, po kolei. Zobacz [Oczekujące zmiany](/pl/translation/pending-changes).

## Propozycja {#compare}

<DocShot id="translate-with-llm/compare" alt="Wiersz japoński: angielskie źródło po lewej, proponowane tłumaczenie po prawej" />

<ShotLegend for="translate-with-llm/compare">

1. Źródło. Jego strzałki prowadzą do poprzednich propozycji.
2. Propozycja z dodanymi i usuniętymi słowami.
3. Wskazówka, a potem <Ui i18n="panel.dialogEditor.taskRetry" en="Retry">Uruchom ponownie</Ui>: to samo zadanie rusza ponownie z tym doprecyzowaniem.
4. Czas trwania i tokeny żądania: wejście, wyjście, pamięć podręczna, łącznie.
5. <Ui i18n="common.refuse" en="Refuse">Odrzuć</Ui>, <Ui i18n="common.accept" en="Accept">Akceptuj</Ui>.

</ShotLegend>

Kliknięcie zmiany ją pomija przed zaakceptowaniem reszty.

## Szczegóły {#good-to-know}

- Dostawcę wybiera się na stronie [Dostawcy LLM](/pl/ai/llm-providers). Bez klucza API domyślny LLM odpowiada w oknie usługi internetowej.
- Propozycja, która wróciła, pozostaje po zamknięciu projektu.
- Zatwierdzone tłumaczenia pomija opcja <Ui i18n="modal.confirmTask.rule.skipApprovedOutput" en="Skip approved translations">Pomiń zatwierdzone tłumaczenia</Ui>.
- <Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">Ukryj AI</Ui> w ustawieniach aplikacji usuwa te menu.

## Powiązane strony {#related}

<PageCards pages="translation/pending-changes ai/llm-tasks ai/llm-providers translation/translation-status writing/keys-tree" />
