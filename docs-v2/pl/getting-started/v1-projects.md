---
title: "Projekty V1"
description: "Otwieranie projektu z V1: konwersja, elementy nieprzeniesione, oryginalny plik bez zmian."
outline: [2, 3]
verified: "2.9.1"
---

# Projekty V1

Plik `.lsde` z V1 otwiera się jak zwykły projekt i zostaje przekonwertowany. Oryginalny plik nigdy nie jest modyfikowany.

## Otwieranie {#open}

<Steps>

1. <Ui i18n="menuItem.openProject" en="Open project…">Otwórz projekt…</Ui> lub <Ui i18n="welcome.card.loadProject.title" en="Load a project">Wczytaj projekt</Ui>.
2. Komunikat potwierdza przeniesienie i wymienia to, czego nie przeniesiono.
3. <kbd>Ctrl</kbd> + <kbd>S</kbd> pyta, gdzie zapisać nowy plik V2.

</Steps>

::: warning Wersja minimalna: 1.2
Starszy plik zostaje odrzucony: najpierw otwórz go i zapisz ponownie w V1.
:::

## Konwersja {#converted}

| V1 | LSDE 2 |
|---|---|
| Klucze, teksty, kolejność drzewa | Bez zmian |
| Metadane | [Właściwości](/pl/writing/properties) |
| Wzorce tekstu | Dekoratory |
| Zmienne | [Karty](/pl/writing/variables); ich typ staje się kategorią |
| Grupy kontekstów | [Konteksty](/pl/writing/contexts) |
| Języki | [Lokalizacja](/pl/translation/localization) |
| Zatwierdzenia, daty | [Zatwierdzanie](/pl/translation/translation-status) |
| Historia tekstów | [Historia](/pl/writing/text-history), bez dat: V1 ich nie przechowywała |
| Słownik korektora | Słownik projektu |
| Skaner kodu | [Skaner kodu](/pl/translation/code-scan) |
| Blueprinty, sygnatury | [Blueprinty](/pl/scenes/blueprints); sygnatury stają się funkcjami |

## Elementy nieprzeniesione {#not-converted}

- Głosy i ich pliki audio.
- Szablony bloków i ustawienia wstępne generowania.
- Zrzuty ekranu dołączone do bloku.
- Skrypty importu i eksportu w JavaScripcie: projekt otwiera się z technologią „format niestandardowy”.

## Konfiguracja V1 {#configuration}

Typografię, korektor i konta LLM przenosi się osobno. <Ui i18n="panel.appSettings.title" en="App settings">Ustawienia aplikacji</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">Konfiguracja programu</Ui> → <Ui i18n="appSettings.configurationImport" en="Import…">Importuj…</Ui>: wybierz plik wyeksportowany przez V1.

## Powiązane strony {#related}

<PageCards pages="getting-started/project-file getting-started/welcome-screen settings/app-settings" />
