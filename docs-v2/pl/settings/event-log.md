---
title: "Dziennik zdarzeń"
description: "Błędy, ostrzeżenia i informacje z sesji: liczniki, filtry, kody i wyjaśnienie komunikatu."
outline: [2, 3]
verified: "2.9.1"
---

# Dziennik zdarzeń

Dziennik przechowuje każdy komunikat wyświetlony w prawym dolnym rogu, z jego kodem i szczegółami. Istnieje przez czas trwania sesji i zachowuje 500 ostatnich wierszy.

## Liczniki {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="event-log/footer" alt="Liczniki ostrzeżeń i błędów w stopce okna" />
</template>

<ShotLegend for="event-log/footer">

1. Ostrzeżenia: operacja została wykonana, ale z zastrzeżeniem.
2. Błędy: żądana operacja nie została wykonana.

</ShotLegend>

Kliknięcie otwiera dziennik z filtrem tego rodzaju. Liczniki wracają do zera po wyczyszczeniu dziennika lub zmianie projektu.

</SideBySide>

## Dziennik {#log}

<DocShot id="event-log/log" alt="Okno dziennika: filtry według rodzaju, wyszukiwanie, wiersze z kodami" />

<ShotLegend for="event-log/log">

1. Filtry: <Ui i18n="common.errors" en="Errors">Błędy</Ui>, <Ui i18n="common.warnings" en="Warnings">Ostrzeżenia</Ui>, <Ui i18n="common.information" en="Information">Informacje</Ui>.
2. <Ui i18n="eventLog.search" en="Search an event or a code">Szukaj zdarzenia lub kodu</Ui>.
3. <Ui i18n="eventLog.copyAll" en="Copy everything shown">Kopiuj wszystko, co jest wyświetlone</Ui>, <Ui i18n="eventLog.clear" en="Clear the log">Wyczyść dziennik</Ui>.
4. Kod komunikatu. Kliknięcie go kopiuje: to ten kod przekazuje się pomocy technicznej.

</ShotLegend>

Wiersz rozwija się, pokazując szczegóły, na przykład dokładną odpowiedź dostawcy. Powtarzający się komunikat sumuje się w jednym wierszu.

| Przycisk wiersza | Działanie |
|---|---|
| <Ui i18n="eventLog.explain" en="Ask the assistant what this message means">Zapytaj asystenta, co oznacza ten komunikat</Ui> | Przygotowuje pytanie o ten komunikat w panelu [Asystent](/pl/ai/assistant#explain) |
| <Ui i18n="eventLog.copyEntry" en="Copy this line">Kopiuj tę linię</Ui> | Kopiuje komunikat i jego kod |
| <Ui i18n="eventLog.reveal" en="Show in the file explorer">Pokaż w eksploratorze plików</Ui> | Otwiera folder wskazany w komunikacie, na przykład po eksporcie |

Czas wyświetlania komunikatu na ekranie ustawia się w grupie <Ui i18n="appSettings.messages" en="On-screen messages">Komunikaty na ekranie</Ui>, w ustawieniach aplikacji.

## Powiązane strony {#related}

<PageCards pages="ai/assistant settings/app-settings ai/mcp translation/localization resources/faq" />
