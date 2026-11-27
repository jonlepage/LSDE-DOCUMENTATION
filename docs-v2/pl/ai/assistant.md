---
title: "Asystent"
description: "Pytania o LSDE do LLM, który czyta wbudowaną dokumentację: rozdziały, kontekst projektu i model."
outline: [2, 3]
verified: "2.9.1"
---

# Asystent

Asystent odpowiada na pytania o program na podstawie wbudowanej dokumentacji. Nigdy nie modyfikuje projektu. Otwiera się go przez <Ui i18n="common.help" en="Help">Pomoc</Ui> → <Ui i18n="panel.assistant.title" en="Assistant">Asystent</Ui>.

## Ekran startowy {#home}

<DocShot id="assistant/home" alt="Okno Asystenta: sugerowane pytania, poprzednie rozmowy, pole pytania" />

<ShotLegend for="assistant/home">

1. <Ui i18n="assistant.suggestionsTitle" en="Start here">Na początek</Ui>: pytania gotowe do wysłania.
2. <Ui i18n="assistant.addChapterLabel" en="Chapters">Rozdziały</Ui> przypina rozdział na całą rozmowę; <Ui i18n="assistant.addProjectContextLabel" en="Project">Projekt</Ui> dołącza kontekst projektu.
3. Model, który odpowiada. Kliknięcie go zmienia.
4. Szacunkowa liczba tokenów, które zostaną wysłane.

</ShotLegend>

<kbd>Enter</kbd> wysyła pytanie; <kbd>Shift</kbd> + <kbd>Enter</kbd> przechodzi do nowego wiersza.

## Rozmowa {#conversation}

<DocShot id="assistant/conversation" alt="Pytanie i odpowiedź, z dołączonymi rozdziałami nad pytaniem" />

<ShotLegend for="assistant/conversation">

1. Dołączone rozdziały, wybrane na podstawie słów pytania.
2. Odpowiedź.
3. Tokeny wymiany.

</ShotLegend>

Każde pytanie jest wysyłane ze spisem treści dokumentacji, maksymalnie trzema rozdziałami i przypiętymi rozdziałami.

## Kontekst projektu {#project}

Nic z projektu nie jest wysyłane bez kliknięcia <Ui i18n="assistant.addProjectContextLabel" en="Project">Projekt</Ui>.

| Kontekst | Zawartość |
|---|---|
| Nazwy | Tytuł, języki, drzewo kluczy, karty, słowniki i sceny |
| Opisy | Tekst referencyjny kluczy, ich pola, notatki i wskazówki kart |

Te konteksty są wysyłane ponownie z każdym pytaniem w rozmowie.

## Model {#responder}

| Wybór | Działanie |
|---|---|
| <Ui i18n="assistant.responderAuto" en="Same as tasks">Ten od zadań</Ui> | Używa dostawcy wybranego dla tekstu. To ustawienie domyślne. |
| <Ui i18n="assistant.responderFreeOnly" en="Always the free service">Zawsze usługa darmowa</Ui> | Żadnych płatnych wywołań, nawet przy skonfigurowanym kluczu. |
| Wskazany dostawca | Pytania trafiają do tego modelu, a zadania do innego. |

W usłudze darmowej tokeny nie są liczone. Zobacz [Dostawcy LLM](/pl/ai/llm-providers#fallback).

## Wyjaśnienie komunikatu {#explain}

W [dzienniku zdarzeń](/pl/settings/event-log) <Ui i18n="eventLog.explain" en="Ask the assistant what this message means">Zapytaj asystenta, co oznacza ten komunikat</Ui> przygotowuje w Asystencie pytanie o ten komunikat. Nic nie zostaje wysłane bez twojej decyzji.

## Powiązane strony {#related}

<PageCards pages="settings/event-log ai/llm-providers ai/mcp resources/faq getting-started/workspace" />
