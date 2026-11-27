---
title: "Niespójności"
description: "Tokeny zgubione lub nadmiarowe w tłumaczeniu w porównaniu z językiem głównym: ustawienie, oznaczenia i filtr."
outline: [2, 3]
verified: "2.9.1"
---

# Niespójności

LSDE porównuje każde tłumaczenie z językiem głównym i sygnalizuje tokeny zgubione lub nadmiarowe. Porównywane są tylko tokeny dekoratorów, które wskazują klucz lub kartę.

## Ustawienie {#setting}

<Ui i18n="panel.appSettings.title" en="App settings">Ustawienia aplikacji</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">Ogólne</Ui> → <Ui i18n="appSettings.divergenceWatch" en="Cross-language inconsistencies">Niespójności między językami</Ui>. Monitorowanie jest domyślnie wyłączone.

<DocShot id="cross-language-checks/setting" alt="Grupa Niespójności między językami w ustawieniach aplikacji" />

<ShotLegend for="cross-language-checks/setting">

1. <Ui i18n="appSettings.divergenceWatchTokens" en="Flag tokens lost in translation">Zgłaszaj tokeny zgubione w tłumaczeniu</Ui> włącza monitorowanie.
2. <Ui i18n="appSettings.divergenceLetterCase" en="Distinguish letter case">Rozróżniaj wielkie litery</Ui>: `(lia)` i `(Lia)` stają się dwoma różnymi tokenami.

</ShotLegend>

## Edytor {#editor}

<DocShot id="cross-language-checks/editor" alt="Blok zabarwiony na czerwono: francuskie tłumaczenie zgubiło token obecny w angielskim" />

<ShotLegend for="cross-language-checks/editor">

1. Nagłówek bloku zmienia kolor na czerwony.
2. Błędny wiersz. Jego etykietka nazywa rozbieżność: <Ui i18n="panel.divergence.missing" en="fr — amount is missing">fr — brakuje amount</Ui>.
3. Token, którego dotyczy problem, wyróżniony w języku głównym.

</ShotLegend>

## Drzewo kluczy {#tree}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="cross-language-checks/tree" alt="Drzewo kluczy: trójkąt przy błędnym kluczu" />
</template>

<ShotLegend for="cross-language-checks/tree">

1. Trójkąt błędnego klucza. Jego etykietka nazywa rozbieżności.

</ShotLegend>

Filtr <Ui i18n="panel.keysTree.filterDivergent" en="Language mismatch">Niezgodne języki</Ui> pokazuje tylko te klucze.

</SideBySide>

## Szczegóły {#good-to-know}

- Puste tłumaczenie nigdy nie jest sygnalizowane: to brakujące tłumaczenie.
- Wyłączony dekorator nie podlega monitorowaniu.
- Jeśli oznaczone są wszystkie języki, to język główny zgubił token.

## Powiązane strony {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/translation-status settings/app-settings settings/project-settings" />
