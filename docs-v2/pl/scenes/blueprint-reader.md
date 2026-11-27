---
title: "Czytnik scen"
description: "Odtwarzanie sceny tak jak w grze: okno dialogowe, wybory, właściwości wykonania i dziennik."
outline: [2, 3]
verified: "2.9.1"
---

# Czytnik scen

Czytnik odtwarza otwartą scenę tak, jak zrobiłby to silnik gry. Nigdy nie zapisuje niczego w projekcie.

<Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">Otwórz czytnik</Ui> w kolumnie akcji kanwy otwiera czytnik. Odtwarzanie zaczyna się od zaznaczonego bloku, a bez zaznaczenia od punktu startowego sceny (gwiazdki).

## Kwestia {#line}

<DocShot id="blueprint-reader/line" alt="Czytnik scen: kwestia wyświetlona z twarzą i imieniem postaci, pod spodem dziennik" />

<ShotLegend for="blueprint-reader/line">

1. Odtwarzanie i zatrzymanie. <Ui i18n="panel.blueprintReader.pause" en="Pause">Wstrzymaj</Ui> jest tuż obok.
2. <Ui i18n="panel.blueprintReader.back" en="Back to the previous line">Wróć do poprzedniej linii</Ui>.
3. <Ui i18n="panel.blueprintReader.music" en="Load background music">Wczytaj muzykę tła</Ui>. Muzyka nie trafia do projektu.
4. <Ui i18n="panel.blueprintReader.auto" en="Auto-advance">Automatycznie</Ui>: przechodzi do następnego bloku bez czekania na kliknięcie, z wyjątkiem bloku `waitInput`.
5. <Ui i18n="panel.blueprintReader.natives" en="Native props">Natywne props</Ui>: stosuje `delay`, `timeout`, `waitInput`, `isAsync`, `debug` i `waitForBlocks`. Po odznaczeniu odtwarzanie postępuje krok po kroku.
6. <Ui i18n="panel.blueprintReader.speed" en="Reading speed, in characters per second">Szybkość czytania, w znakach na sekundę</Ui>.
7. <Ui i18n="panel.blueprintReader.language" en="Language played, in the reader only">Odtwarzany język, tylko w czytniku</Ui>.
8. Zmienne sceny: stan rozgrywki odczytywany przez warunki i routery.
9. Okno dialogowe: twarz, imię postaci i kwestia.
10. Dziennik: jeden wiersz na każdy przebyty blok, z czasem, który upłynął. Kliknięcie prowadzi do bloku na kanwie.

</ShotLegend>

| Gest | Działanie |
|---|---|
| Kliknięcie podczas wyświetlania | Pokazuje od razu całą kwestię |
| Kliknięcie pełnej kwestii | Przechodzi do następnego bloku |
| Prawy przycisk | Wraca do poprzedniej linii |

## Wybór {#choice}

<DocShot id="blueprint-reader/choice" alt="Czytnik scen na bloku wyboru: dwie opcje proponowane graczowi" />

<ShotLegend for="blueprint-reader/choice">

1. Opcja w odtwarzanym języku. Kliknięcie wybiera jej wyjście.
2. Druga opcja.
3. Bieżący blok wyboru w dzienniku.

</ShotLegend>

## Koniec i głos {#good-to-know}

- Na bloku bez podłączonego wyjścia odtwarzanie się zatrzymuje: <Ui i18n="panel.blueprintReader.hintEnd" en="No wired exit: the run stops here.">Brak podłączonego wyjścia: przebieg kończy się tutaj.</Ui>
- Scena bez punktu startowego się nie uruchamia: oznacz blok jako wejście na kanwie.
- Zdubbingowana kwestia odtwarza swoje ujęcie; twarz się porusza, jeśli ujęcie ma [synchronizację ust](/pl/voice/lipsync). Bez ujęcia: <Ui i18n="panel.blueprintReader.voiceMissing" en="No voice in fr">Brak głosu w pl</Ui>.

## Powiązane strony {#related}

<PageCards pages="scenes/blueprints scenes/graph-export voice/voices voice/lipsync" />
