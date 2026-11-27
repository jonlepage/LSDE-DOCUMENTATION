---
title: "Wyszukiwanie"
description: "Wyszukiwanie w edytorze dialogów: wielkość liter, całe słowo, wyrażenie regularne i proponowane zamiany."
outline: [2, 3]
verified: "2.9.1"
---

# Wyszukiwanie

Wyszukiwanie obejmuje to, co pokazuje edytor: zaznaczony folder i widoczne języki. Aby przeszukać cały projekt, użyj wyszukiwania w [drzewie kluczy](/pl/writing/keys-tree).

<kbd>Ctrl</kbd> + <kbd>F</kbd> otwiera wyszukiwanie; <kbd>Alt</kbd> + <kbd>F</kbd> otwiera je od razu z zamianą.

## Pole wyszukiwania {#hud}

<DocShot id="search-replace/hud" alt="Pole wyszukiwania otwarte nad edytorem, wystąpienia wyróżnione w tekstach" />

<ShotLegend for="search-replace/hud">

1. <Ui i18n="common.search" en="Search…">Szukaj…</Ui>: wystąpienia są wyróżniane w kwestiach.
2. Pozycja bieżącego wystąpienia względem łącznej liczby.
3. <Ui i18n="common.matchCase" en="Match case">Uwzględniaj wielkość liter</Ui>, <Ui i18n="panel.search.wholeWord" en="Whole word">Całe słowo</Ui>, <Ui i18n="common.regularExpression" en="Regular expression">Wyrażenie regularne</Ui>.
4. <Ui i18n="panel.search.previous" en="Previous match">Poprzednie wystąpienie</Ui>, <Ui i18n="panel.search.next" en="Next match">Następne wystąpienie</Ui>, <Ui i18n="panel.search.close" en="Close search">Zamknij wyszukiwanie</Ui>.
5. <Ui i18n="panel.search.toggleReplace" en="Show replace">Pokaż zamianę</Ui> rozwija wiersz zamiany.
6. <Ui i18n="panel.search.replacePlaceholder" en="Replace with…">Zamień na…</Ui>: tekst zastępczy.
7. <Ui i18n="panel.search.replace" en="Propose replacing this match">Zaproponuj zamianę tego wystąpienia</Ui>, <Ui i18n="panel.search.replaceAll" en="Propose replacing every match">Zaproponuj zamianę wszystkich wystąpień</Ui>.

</ShotLegend>

| Klawisz | Działanie |
|---|---|
| <kbd>Enter</kbd> | Następne wystąpienie |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | Poprzednie wystąpienie |
| <kbd>Esc</kbd> | Zamyka wyszukiwanie |

## Zamiana {#proposal}

Zamiana nie jest zapisywana bezpośrednio: każdy objęty nią tekst otrzymuje propozycję, język po języku.

<DocShot id="search-replace/proposal" alt="Propozycja zamiany: bieżący tekst, proponowana zamiana, przyciski Odrzuć i Akceptuj" />

<ShotLegend for="search-replace/proposal">

1. <Ui i18n="panel.dialogEditor.taskSource" en="Current text">Bieżący tekst</Ui>: tekst w obecnej postaci w projekcie.
2. <Ui i18n="panel.dialogEditor.replaceProposal" en="Proposed replacement">Proponowana zamiana</Ui>: na czerwono to, co znika, na zielono to, co dochodzi.
3. <Ui i18n="common.refuse" en="Refuse">Odrzuć</Ui>: tekst pozostaje bez zmian.
4. <Ui i18n="common.accept" en="Accept">Akceptuj</Ui>: zamiana zostaje zapisana w projekcie.

</ShotLegend>

Zobacz [Oczekujące zmiany](/pl/translation/pending-changes).

## Ograniczenia {#good-to-know}

- Tekst zastępczy jest brany dosłownie, także w wyrażeniu regularnym: `$1` zapisuje się jako `$1`.
- Klucz zajęty przez zadanie LLM jest pomijany i liczony osobno.
- Powyżej 2000 wystąpień licznik ma znak `+`, ale wszystkie zostają zamienione.

## Powiązane strony {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/pending-changes writing/text-history" />
