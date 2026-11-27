---
title: "Ustawienia aplikacji"
description: "Ustawienia komputera, wspólne dla wszystkich projektów, sekcja po sekcji, oraz przenoszenie konfiguracji."
outline: [2, 3]
verified: "2.9.1"
---

# Ustawienia aplikacji

Ustawienia przypisane do osoby, przechowywane na tym komputerze, nigdy w pliku `.lsde`. Nie dotyczą żadnych danych projektu.

<DocShot id="app-settings/screen" alt="Ekran Ustawienia aplikacji: lista sekcji" />

<ShotLegend for="app-settings/screen">

1. Sekcje. Ostatnio otwarta sekcja jest zapamiętywana między sesjami.

</ShotLegend>

## Sekcje {#sections}

| Sekcja | Zawartość | Strona |
|---|---|---|
| <Ui i18n="panel.appSettings.sectionGeneral" en="General">Ogólne</Ui> | Kompaktowanie, czas wyświetlania komunikatów, liczniki w stopce, most MCP, ukrywanie LLM | [MCP](/pl/ai/mcp#settings) |
| <Ui i18n="common.appearance" en="Appearance">Wygląd</Ui> | Motyw, kolory, gęstość | [Obszar roboczy](/pl/getting-started/workspace) |
| <Ui i18n="panel.appSettings.sectionTypography" en="Typography">Typografia</Ui> | Czcionki, rozmiary, grubości, interlinia | |
| <Ui i18n="common.languages" en="Languages">Języki</Ui> | Dwa języki robocze; język nr 1 to język interfejsu, <kbd>F1</kbd> zamienia je miejscami | [Pierwszy projekt](/pl/getting-started/first-project) |
| <Ui i18n="panel.appSettings.sectionExternalEditor" en="External editor">Edytor zewnętrzny</Ui> | Program otwierany ze skanera | [Skaner kodu](/pl/translation/code-scan) |
| <Ui i18n="feature.codeScan" en="Code scanner">Skaner kodu</Ui> | Limity skanowania | [Skaner kodu](/pl/translation/code-scan) |
| <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">Dostawcy AI</Ui> | Klucze API, modele, domyślny LLM | [Dostawcy LLM](/pl/ai/llm-providers) |
| <Ui i18n="common.aiTasks" en="AI tasks">Zadania AI</Ui> | Instrukcje, komunikat systemowy | [Zadania LLM](/pl/ai/llm-tasks) |
| <Ui i18n="panel.appSettings.sectionSpelling" en="Spelling">Pisownia</Ui> | Sprawdzane języki, zaakceptowane słowa | |
| <Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> | Rozpakowana kopia | [Plik projektu](/pl/getting-started/project-file#git) |
| <Ui i18n="panel.appSettings.sectionBackup" en="Backup">Kopia zapasowa</Ui> | Kopie zapasowe, przenoszenie konfiguracji | [Plik projektu](/pl/getting-started/project-file) |

## Przenoszenie {#transfer}

<Ui i18n="panel.appSettings.sectionBackup" en="Backup">Kopia zapasowa</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">Konfiguracja programu</Ui> zapisuje ustawienia w pliku JSON, który można czytać i edytować.

- Jedno pole wyboru na temat: to, co nie jest zaznaczone, pozostaje nietknięte, zarówno przy eksporcie, jak i przy imporcie.
- Klucze API pozostają w sejfie komputera.
- Import przyjmuje też plik wyeksportowany przez V1.

## Powiązane strony {#related}

<PageCards pages="settings/project-settings ai/llm-providers getting-started/workspace getting-started/project-file settings/event-log" />
