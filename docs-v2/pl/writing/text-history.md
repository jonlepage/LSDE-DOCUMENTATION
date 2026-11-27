---
title: "Historia"
description: "Wcześniejsze wersje tekstu dla każdego języka: porównanie i przywrócenie w całości lub części."
outline: [2, 3]
verified: "2.9.1"
---

# Historia

Każdy tekst zachowuje swoje wcześniejsze wersje, język po języku. Są one zapisywane w projekcie.

## Porównanie i przywracanie {#compare}

<DocShot id="text-history/compare" alt="Porównanie bieżącego tekstu z wcześniejszą wersją, przyciski Zamknij i Przywróć" />

<ShotLegend for="text-history/compare">

1. Plakietka: język tekstu, w którym jest kursor, i liczba jego wersji. Każde kliknięcie cofa o jedną wersję.
2. <Ui i18n="common.close" en="Close">Zamknij</Ui> kończy porównanie bez zapisywania czegokolwiek.
3. <Ui i18n="common.restore" en="Restore">Przywróć</Ui> przywraca porównywaną wersję.

</ShotLegend>

Na zielono to, co przywrócenie by dodało, na czerwono to, co by usunęło. Kliknięcie zmiany ją pomija: przywracana jest wtedy tylko część wersji.

| Plakietka | Stan |
|---|---|
| Wygaszona | <Ui i18n="panel.dialogEditor.historyNone" en="No earlier version for this text">Brak wcześniejszej wersji tego tekstu</Ui> |
| `en 3` | Tekst angielski ma trzy wcześniejsze wersje |
| `en 2/3` | Porównanie jest otwarte na drugiej |

## Zapisywanie wersji {#when}

- Po opuszczeniu zmienionego tekstu: całe wpisywanie tworzy jedną wersję.
- Przy zapisie spoza klawiatury (zaakceptowana propozycja, scena): po minucie bez zmian.
- Tekst identyczny z wersją już zachowaną nie jest zapisywany drugi raz.
- Przywrócenie także tworzy wersję, którą można cofnąć jak pozostałe.

## Ustawienia {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ustawienia projektu</Ui> → <Ui i18n="panel.projectSettings.sectionHistory" en="History">Historia</Ui>.

<DocShot id="text-history/settings" alt="Sekcja Historia w ustawieniach projektu" />

<ShotLegend for="text-history/settings">

1. <Ui i18n="historySettings.keep" en="Keep text history">Zachowuj historię tekstów</Ui>: po wyłączeniu nic nie jest już zapamiętywane; istniejąca historia zostaje.
2. <Ui i18n="historySettings.maxPerText" en="Versions per text">Wersje na tekst</Ui>: domyślnie 20, na klucz i na język. Zmniejszenie tej liczby od razu usuwa najstarsze wersje.
3. <Ui i18n="historySettings.weightTitle" en="Weight">Ile to waży</Ui> i <Ui i18n="historySettings.clearAll" en="Forget everything">Zapomnij wszystko</Ui>: ten drugi przycisk bez potwierdzenia czyści historię projektu.

</ShotLegend>

## Powiązane strony {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/pending-changes settings/project-settings" />
