---
title: "Zadania LLM"
description: "Wbudowane zadania, komunikat systemowy, zadania własne projektu i dołączony kontekst."
outline: [2, 3]
verified: "2.9.1"
---

# Zadania LLM

Zadanie to instrukcja wysyłana do LLM razem z tekstem gry; odpowiedź wraca jako propozycja. Tekst wyświetlany na ekranie to dokładnie ten, który zostaje wysłany.

## Wbudowane zadania {#built-in}

| Zadanie | Działanie |
|---|---|
| <Ui i18n="task.translate" en="Translate">Przetłumacz</Ui> | Zapisuje język wiersza na podstawie języka referencyjnego |
| <Ui i18n="task.correct" en="Correct">Popraw</Ui> | Poprawia ortografię, gramatykę i interpunkcję |
| <Ui i18n="task.rewrite" en="Rewrite">Przeredaguj</Ui> | Zachowuje sens, zmienia sformułowanie |
| <Ui i18n="task.lengthen" en="Lengthen">Wydłuż</Ui> · <Ui i18n="task.shorten" en="Shorten">Skróć</Ui> | Rozwija lub skraca tekst w wybranej proporcji |
| <Ui i18n="task.continue" en="Continue">Kontynuuj</Ui> | Podejmuje istniejący tekst i go przedłuża |
| <Ui i18n="task.fill" en="Fill in">Wypełnij</Ui> | Pisze tekst wskazany przez ścieżkę klucza |
| <Ui i18n="task.compose" en="Compose">Zredaguj</Ui> | Pisze tekst na podstawie zawartości projektu |
| <Ui i18n="task.annotate" en="Annotate">Dodaj notatkę</Ui> | Pisze notatkę do kwestii tam, gdzie jej nie ma |

Dwa zadania mają własny przycisk: [podsumowania](/pl/writing/key-summary) i <Ui i18n="task.improveSpeech" en="Improve for TTS">Popraw pod TTS</Ui> ([Dubbing](/pl/voice/voices)).

## Ustawienia {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">Ustawienia aplikacji</Ui> → <Ui i18n="common.aiTasks" en="AI tasks">Zadania AI</Ui>. Te ustawienia obowiązują we wszystkich projektach.

<DocShot id="llm-tasks/built-in" alt="Ekran Zadania AI: komunikat systemowy, lista zadań, rozwinięta instrukcja zadania Przetłumacz" />

<ShotLegend for="llm-tasks/built-in">

1. <Ui i18n="panel.appSettings.rulesTitle" en="System message">Komunikat systemowy</Ui>: reguły wysyłane z każdym zadaniem.
2. Instrukcja zadania, edytowalna, z liczbą słów i tokenów.
3. <Ui i18n="panel.appSettings.taskCopyRequest" en="Copy request">Kopiuj zapytanie</Ui> kopiuje pełne wywołanie, łącznie z komunikatem systemowym.
4. <Ui i18n="common.reset" en="Reset">Resetuj</Ui> przywraca dostarczoną instrukcję. Trójkąt oznacza zmienioną instrukcję.
5. <Ui i18n="panel.appSettings.taskEnabled" en="Offer this task">Proponuj to zadanie</Ui>: po odznaczeniu zadanie znika z menu.

</ShotLegend>

Dostarczone instrukcje są po francusku; model odpowiada w języku wiersza.

## Zadania własne {#custom}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ustawienia projektu</Ui> → <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">Zadania własne</Ui> → <Ui i18n="common.aiTask" en="AI task">Zadanie AI</Ui>. Zadania własne są zapisywane w pliku `.lsde`.

<DocShot id="llm-tasks/custom" alt="Zadanie własne: nazwa, opis, instrukcja z tokenami, dołączony kontekst" />

<ShotLegend for="llm-tasks/custom">

1. Nazwa wyświetlana w menu i pole wyboru, które włącza zadanie.
2. <Ui i18n="panel.projectSettings.customTaskRowNote" en="What it does">Co robi</Ui>: etykietka zadania w menu.
3. <Ui i18n="panel.projectSettings.customTaskRowInstruction" en="Instruction">Instrukcja</Ui> z tokenami: `$key`, `$speaker`, `$sourceLang`, `$targetLang`, `$project`, `$note`.
4. <Ui i18n="panel.projectSettings.customTaskRowContext" en="Attached context">Dołączony kontekst</Ui>: to, co zostaje wysłane z tekstem, i szacunkowa liczba tokenów.

</ShotLegend>

| Kontekst | Waga |
|---|---|
| <Ui i18n="customTask.contextKeyPath" en="The key path">Ścieżka klucza</Ui>, <Ui i18n="customTask.contextMarkers" en="The text markers">Znaczniki tekstu</Ui> | lekki |
| <Ui i18n="customTask.contextKeyProperties" en="The key properties">Właściwości klucza</Ui>, <Ui i18n="customTask.contextSpeakerCard" en="The speaker's card">Karta mówiącego</Ui>, <Ui i18n="customTask.contextKeySummary" en="The key summary">Streszczenie klucza</Ui> | średni |
| <Ui i18n="customTask.contextOtherLocales" en="The other languages">Pozostałe języki</Ui>, <Ui i18n="customTask.contextSiblingTexts" en="The neighbouring texts">Sąsiednie teksty</Ui> | ciężki |
| <Ui i18n="customTask.contextProjectKeyPaths" en="The project key paths">Ścieżki projektu</Ui>, <Ui i18n="customTask.contextAllCards" en="Every card">Wszystkie karty</Ui> | bardzo ciężki |

- Kontekst, którego projekt nie może dostarczyć (brak postaci, brak podsumowania), jest pomijany.
- Zadanie bez nazwy lub bez instrukcji nie pojawia się w żadnym menu; sygnalizuje to trójkąt na jego karcie.

## Powiązane strony {#related}

<PageCards pages="translation/translate-with-llm translation/pending-changes ai/llm-providers writing/key-summary voice/voices" />
