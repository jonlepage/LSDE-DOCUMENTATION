---
title: "Edytor dialogów"
description: "Pisanie i tłumaczenie kwestii we wszystkich językach: bloki, tokeny, dekoratory i narzędzia."
outline: [2, 3]
verified: "2.9.1"
---

# Edytor dialogów

Edytor pokazuje jeden blok na zaznaczony klucz i jeden wiersz na język. Zaznaczony folder otwiera wszystkie swoje klucze.

## Panel {#panel}

<DocShot id="dialog-editor/panel" alt="Edytor dialogów z dwoma blokami" />

<ShotLegend for="dialog-editor/panel">

1. Poziom renderowania: <Ui i18n="panel.dialogEditor.renderDecorated" en="Full rendering">Pełne renderowanie</Ui>, <Ui i18n="panel.dialogEditor.renderTokens" en="Readable tokens, coloured decorators">Czytelne tokeny, kolorowe dekoratory</Ui>, <Ui i18n="panel.dialogEditor.renderPlain" en="Plain text, no decoration">Czysty tekst, bez ozdób</Ui>.
2. Filtry kontekstów, które pokazują tylko warianty jednej grupy. Zobacz [Konteksty](/pl/writing/contexts).
3. Wyświetlane języki. Kliknięcie pokazuje lub ukrywa język; kliknięcie prawym przyciskiem pokazuje tylko ten jeden.
4. Blok: klucz i jego języki.

</ShotLegend>

## Blok {#block}

<DocShot id="dialog-editor/block" alt="Blok klucza i jego narzędzia" />

<ShotLegend for="dialog-editor/block">

1. <Ui i18n="panel.dialogEditor.selectKey" en="Work on this key">Pracuj nad tym kluczem</Ui>: zaznacza ten klucz w drzewie.
2. [Historia](/pl/writing/text-history) tekstu.
3. <Ui i18n="panel.dialogEditor.openMirror" en="Open this block in the block mirror">Otwórz ten blok w lustrze bloku</Ui>: sam blok, we własnym oknie.
4. <Ui i18n="panel.dialogEditor.padlock" en="Keep this block on screen">Zatrzymaj ten blok na ekranie</Ui>: blok pozostaje widoczny, gdy zaznaczenie się zmienia.
5. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">Podsumuj ten tekst we właściwościach klucza</Ui>. Zobacz [Podsumowania](/pl/writing/key-summary).
6. <Ui i18n="panel.dialogEditor.tasks" en="AI tasks on this key">Zadania AI dla tego klucza</Ui>. Zobacz [Zadania LLM](/pl/ai/llm-tasks).
7. [Notatka](/pl/writing/notes) dodana do klucza.
8. Kod języka. Jego etykietka podaje datę ostatniej zmiany.
9. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">Oznacz to tłumaczenie jako zatwierdzone</Ui>: wiersz staje się tylko do odczytu. Zobacz [Zatwierdzanie](/pl/translation/translation-status).

</ShotLegend>

## Tokeny i dekoratory {#tokens}

| Element | Rola |
|---|---|
| Token | Zmienna część kwestii, na przykład `{{count}}`. Nie psuje się przy poprawianiu zdania. |
| Dekorator | Wzorzec właściwy dla projektu, na przykład znacznik silnika, zdefiniowany w [ustawieniach projektu](/pl/settings/project-settings). |

<Ui i18n="panel.dialogEditor.renderPlain">Czysty tekst, bez ozdób</Ui> pokazuje dokładnie ten tekst, który otrzyma gra.

## Prawy przycisk w tekście {#text-menu}

<SideBySide media="right" width="320px">
<template #media>
<DocShot id="dialog-editor/text-menu" alt="Menu prawego przycisku w tekście" />
</template>

<ShotLegend for="dialog-editor/text-menu">

1. <Ui i18n="panel.notes.addNote" en="Add a note">Dodaj notatkę</Ui> do klucza, z zaznaczonym fragmentem jako cytatem.
2. <Ui i18n="common.aiTasks" en="AI tasks">Zadania AI</Ui>: tłumaczenie, korekta lub przeredagowanie tekstu. Zobacz [Zadania LLM](/pl/ai/llm-tasks).

</ShotLegend>
</SideBySide>

## Przed i po {#diff}

Propozycja (zadanie LLM, agent MCP, zamiana) wyświetla się w swoim wierszu słowo po słowie. Można zaakceptować lub odrzucić fragment albo cały wiersz. Zobacz [Oczekujące zmiany](/pl/translation/pending-changes).

## Powiązane strony {#related}

<PageCards pages="writing/keys-tree writing/properties writing/notes translation/translation-status translation/pending-changes ai/llm-tasks" />
