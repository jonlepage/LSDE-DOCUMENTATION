---
title: "Oczekujące zmiany"
description: "Akceptowanie lub odrzucanie propozycji LLM, zamian i agentów MCP, pojedynczo lub zbiorczo."
outline: [2, 3]
verified: "2.9.1"
---

# Oczekujące zmiany

Odpowiedź LLM, zamiana lub zapis agenta MCP nie trafia bezpośrednio do tekstu: staje się propozycją w swoim wierszu, zablokowanym do czasu decyzji.

## W wierszu {#row}

<DocShot id="pending-changes/row" alt="Propozycja w wierszu japońskim: tekst wyjściowy, tekst proponowany, przyciski Odrzuć i Akceptuj" />

<ShotLegend for="pending-changes/row">

1. <Ui i18n="common.refuse" en="Refuse">Odrzuć</Ui>: wiersz zachowuje swój tekst.
2. <Ui i18n="common.accept" en="Accept">Akceptuj</Ui>: proponowany tekst zostaje zapisany w projekcie.

</ShotLegend>

Po lewej tekst wyjściowy; w pustym wierszu tekst języka źródłowego. Po prawej propozycja, słowo po słowie. Kliknięcie zmiany ją pomija przed zaakceptowaniem reszty.

## Stopka okna {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="pending-changes/footer" alt="Licznik oczekujących zmian w stopce okna" />
</template>

<ShotLegend for="pending-changes/footer">

1. Zatwierdza wszystkie oczekujące zmiany w obecnej postaci.
2. Odrzuca wszystkie oczekujące zmiany po potwierdzeniu.
3. Liczba gotowych zmian względem łącznej liczby.

</ShotLegend>

</SideBySide>

- Zbiorcze zatwierdzenie zapisuje każdą propozycję w całości, nawet zmiany pominięte ręcznie.
- ✕ najpierw anuluje niedokończone zadania: <Ui i18n="status.tasksCancelUnfinished" en="Cancel the 3 running or failed task(s)">Anuluj zadania w toku lub zakończone błędem (3)</Ui>.
- Drugie kliknięcie ✕ odrzuca to, co już wróciło.
- Propozycja, której tekst wyjściowy zmienił się w międzyczasie, nie jest zapisywana przy zbiorczym zatwierdzeniu.
- [Generowanie scen](/pl/scenes/sequence-generation) ma własny obieg, na kanwie.

## Powiązane strony {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/translate-with-llm ai/llm-tasks ai/mcp" />
