---
title: "Notatki"
description: "Pytanie lub uwaga dotycząca kwestii, poza eksportowanym tekstem, do oznaczenia jako załatwiona po rozwiązaniu."
outline: [2, 3]
verified: "2.9.1"
---

# Notatki

Notatka to pytanie dotyczące kwestii, zapisane obok tekstu. Nigdy nie trafia do gry.

## Dodawanie notatki {#add}

1. Zaznacz fragment w wierszu [edytora dialogów](/pl/writing/dialog-editor).
2. Prawy przycisk → <Ui i18n="panel.notes.addNote" en="Add a note">Dodaj notatkę</Ui>.
3. Wpisz pytanie w panelu <Ui i18n="feature.notes" en="Notes">Notatki</Ui>.

Notatka dotyczy klucza i języka danego wiersza. Można ją dodać także do zatwierdzonego tłumaczenia.

## W edytorze {#editor}

<DocShot id="notes/editor" alt="Blok edytora z notatką z właściwości i oczekującą notatką pod nagłówkiem" />

<ShotLegend for="notes/editor">

1. Ikona wskazuje, że klucz ma notatkę.
2. Właściwość <Ui i18n="common.note" en="Note">Notatka</Ui> klucza: trwały kontekst, edytowalny w panelu [Właściwości](/pl/writing/properties).
3. Oczekująca notatka. Kliknięcie otwiera ją w panelu.

</ShotLegend>

## Panel {#panel}

<DocShot id="notes/panel" alt="Panel Notatki z jedną oczekującą notatką" />

<ShotLegend for="notes/panel">

1. Liczba oczekujących notatek.
2. <Ui i18n="panel.notes.showResolved" en="Show resolved">Pokaż załatwione</Ui>
3. Ścieżka klucza. Kliknięcie zaznacza klucz.
4. Wiek notatki od jej utworzenia.
5. Cytat: fragment w postaci z chwili dodania notatki.
6. Treść notatki, edytowalna na miejscu.
7. <Ui i18n="panel.notes.resolved" en="Resolved">Załatwiona</Ui>: notatka znika z listy i z edytora.
8. <Ui i18n="panel.notes.remove" en="Delete this note">Usuń tę notatkę</Ui>, bez potwierdzenia.

</ShotLegend>

- Notatka podąża za swoim kluczem, gdy zmienia się jego nazwa lub położenie.
- Przypomnienia w blokach ustawia się w ustawieniach: <Ui i18n="appSettings.permanentNotesInBlocks" en="Permanent notes under block headers">Notatki stałe pod nagłówkiem bloków</Ui> i <Ui i18n="appSettings.transientNotesInBlocks" en="Working notes under block headers">Notatki robocze pod nagłówkiem bloków</Ui>.

## Powiązane strony {#related}

<PageCards pages="writing/dialog-editor writing/properties writing/keys-tree settings/app-settings" />
