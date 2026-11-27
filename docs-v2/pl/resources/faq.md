---
title: "FAQ"
description: "Krótkie odpowiedzi: plik projektu, pliki gry, LLM, głosy, interfejs i licencja."
outline: [2, 3]
verified: "2.9.1"
---

# FAQ

## Projekt {#project}

### Co zawiera plik `.lsde`? {#lsde-file}

Cały projekt: klucze, teksty, właściwości, sceny, ustawienia projektu, obrazy i ujęcia głosowe. Preferencje osobiste i klucze API nigdy się w nim nie znajdują. Zobacz [Plik projektu](/pl/getting-started/project-file).

### Czy projekt można śledzić w Gicie? {#git}

Tak. <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">Rozpakowana kopia</Ui> przy każdym zapisie zapisuje projekt także jako folder plików. Zobacz [Plik projektu](/pl/getting-started/project-file#git).

### Czy projekty z V1 się otwierają? {#v1}

Tak, są konwertowane przy otwarciu; oryginalny plik nigdy nie jest modyfikowany. Zobacz [Projekty V1](/pl/getting-started/v1-projects).

### Czy LSDE zapisuje pliki gry bez ostrzeżenia? {#game-files}

Nie. Zapisuje je tylko przy eksporcie: kliknięciem, skrótem <kbd>Ctrl</kbd> + <kbd>E</kbd> lub przez eksporter ustawiony na zapis projektu. Zobacz [Lokalizacja](/pl/translation/localization).

## LLM {#llm}

### Którzy dostawcy LLM są obsługiwani? {#providers}

OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek i Ollama. Bez klucza API odpowiada darmowa usługa czatu. Zobacz [Dostawcy LLM](/pl/ai/llm-providers).

### Gdzie trafiają moje klucze API? {#api-keys}

Do sejfu systemu Windows na twoim komputerze. Nigdy nie są przenoszone w pliku `.lsde`.

### Czy odpowiedź LLM może nadpisać tekst? {#llm-writes}

Nie. Staje się propozycją, która zostaje zapisana dopiero po kliknięciu <Ui i18n="common.accept" en="Accept">Akceptuj</Ui>. Zobacz [Oczekujące zmiany](/pl/translation/pending-changes).

### Jak chronić sprawdzone tłumaczenie? {#protect}

Zatwierdź je: wiersz staje się tylko do odczytu, a zadania LLM go pomijają. Zobacz [Zatwierdzanie](/pl/translation/translation-status).

## Głosy {#voices}

### Którzy dostawcy głosu są obsługiwani? {#voice-providers}

ElevenLabs oraz dowolny serwer zgodny z API syntezy mowy OpenAI. Zobacz [Dubbing](/pl/voice/voices).

### Czy kilka postaci może wypowiadać tę samą kwestię? {#cast}

Tak. Każda przypisana postać ma własne ujęcia, a gra wybiera, kto mówi.

## Interfejs {#interface}

### Jak zmienić język interfejsu? {#ui-language}

Interfejs używa języka roboczego nr 1. <kbd>F1</kbd> zamienia miejscami oba języki robocze.

### Gdzie znaleźć wszystkie skróty? {#shortcuts}

<Ui i18n="common.help" en="Help">Pomoc</Ui> → <Ui i18n="feature.shortcuts" en="Keyboard shortcuts">Skróty klawiszowe</Ui> lub strona [Skróty](/pl/resources/shortcuts).

## Licencja {#license}

### Czy można wypróbować LSDE? {#trial}

Tak: bezpłatny okres próbny trwa 20 dni, jeden na komputer. Zobacz [Licencja](/pl/getting-started/license).

### Co się dzieje po zakończeniu okresu aktualizacji? {#updates-end}

Wersje opublikowane w tym okresie pozostają dostępne dożywotnio. Nowsza wersja wymaga odnowienia.

### W jakich systemach działa LSDE? {#platforms}

Windows.

## Powiązane strony {#related}

<PageCards pages="getting-started/introduction getting-started/project-file getting-started/license resources/good-practices resources/shortcuts" />
