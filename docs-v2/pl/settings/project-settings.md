---
title: "Ustawienia projektu"
description: "Ustawienia zapisywane w pliku .lsde, sekcja po sekcji, oraz przenoszenie konfiguracji."
outline: [2, 3]
verified: "2.9.1"
---

# Ustawienia projektu

Ustawienia, które należą do projektu i są zapisywane w pliku `.lsde`. Ustawienia osobiste znajdują się w [ustawieniach aplikacji](/pl/settings/app-settings).

<DocShot id="project-settings/screen" alt="Ekran Ustawienia projektu: wyszukiwanie i lista sekcji" />

<ShotLegend for="project-settings/screen">

1. Wyszukiwanie znajduje ustawienie po nazwie we wszystkich sekcjach.
2. Sekcje, opisane na stronach ich systemów.

</ShotLegend>

## Sekcje {#sections}

| Sekcja | Zawartość | Strona |
|---|---|---|
| <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">Zmienne</Ui> | Kategorie kart, pola | [Karty](/pl/writing/variables) |
| <Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">Dekoratory</Ui> | Wzorce tekstu, kolory, przywoływana karta | [Edytor dialogów](/pl/writing/dialog-editor) |
| <Ui i18n="feature.properties" en="Properties">Właściwości</Ui> | Pola kluczy | [Właściwości](/pl/writing/properties) |
| <Ui i18n="feature.blueprints" en="Blueprints">Blueprinty</Ui> | Słownictwo silnika, właściwości bloków, funkcje | [Blueprinty](/pl/scenes/blueprints) |
| <Ui i18n="feature.voices" en="Voices">Głosy</Ui> | Głosy postaci, usta | [Dubbing](/pl/voice/voices), [Synchronizacja ust](/pl/voice/lipsync) |
| <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">Konteksty</Ui> | Liczba mnoga, rodzaje, liczebniki porządkowe | [Konteksty](/pl/writing/contexts) |
| <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">Podpowiedzi</Ui> | Wyzwalacze | [Podpowiedzi](/pl/writing/suggestions) |
| <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">Zadania własne</Ui> | Zadania LLM projektu | [Zadania LLM](/pl/ai/llm-tasks#custom) |
| <Ui i18n="feature.codeScan" en="Code scanner">Skaner kodu</Ui> | Folder źródłowy, wyrażenia | [Skaner kodu](/pl/translation/code-scan) |
| <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">Eksportery</Ui> | Miejsca docelowe eksportu | [Eksport scen](/pl/scenes/graph-export) |
| <Ui i18n="common.dictionary" en="Dictionary">Słownik</Ui> | Słownictwo narzucone tekstom | |
| <Ui i18n="common.images" en="Images">Obrazy</Ui> | Jakość i rozmiar zrzutów ekranu | [Właściwości](/pl/writing/properties) |
| <Ui i18n="panel.projectSettings.sectionHistory" en="History">Historia</Ui> | Wersje zachowywane dla każdego tekstu | [Historia](/pl/writing/text-history) |

## Przenoszenie {#transfer}

<Ui i18n="panel.appSettings.title" en="App settings">Ustawienia aplikacji</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">Kopia zapasowa</Ui> → <Ui i18n="appSettings.projectConfigurationTransfer" en="Project configuration">Konfiguracja projektu</Ui> zapisuje ustawienia projektu, bez jego zawartości, aby przenieść je do innego projektu.

- Jedno pole wyboru na temat: przenoszone są tylko zaznaczone tematy.
- Klucze, teksty, sceny, ujęcia i obrazy nigdy nie są przenoszone.

## Powiązane strony {#related}

<PageCards pages="settings/app-settings getting-started/project-file writing/variables scenes/graph-export translation/localization" />
