---
title: "Eksport scen"
description: "Eksportery: folder, zawartość (języki, audio, sceny, klucze typowane), uruchamianie i format JSON scen."
outline: [2, 3]
verified: "2.9.1"
---

# Eksport scen

Eksporter zapisuje pliki gry w folderze: teksty, audio, sceny i klucze typowane. Projekt może mieć ich kilka, a każdy system zapisuje do własnego podfolderu: `localization/`, `voices/`, `blueprints/`.

<Ui i18n="panel.projectSettings.title" en="Project settings">Ustawienia projektu</Ui> → <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">Eksportery</Ui>. <kbd>Ctrl</kbd> + <kbd>E</kbd> uruchamia wszystkie gotowe eksportery.

## Eksporter {#exporter}

<DocShot id="graph-export/exporter" alt="Rozwinięta karta eksportera: folder, zawartość eksportu, moment eksportu i wytwarzane pliki" />

<ShotLegend for="graph-export/exporter">

1. Zielony znacznik oznacza, że eksporter jest gotowy; pole wyboru go włącza. Po prawej: przenieś wyżej, przenieś niżej, duplikuj, usuń.
2. <Ui i18n="common.folder" en="Folder">Folder</Ui> docelowy w repozytorium gry.
3. <Ui i18n="panel.projectSettings.exporterApprovedOnly" en="Approved translations only">Tylko zatwierdzone tłumaczenia</Ui>: eksportuje wyłącznie zatwierdzone tłumaczenia.
4. <Ui i18n="panel.projectSettings.exporterBlueprintGraphFiles" en="Scenes">Sceny</Ui>: graf scen; blok rozwija się, pokazując swoje ustawienia.
5. <Ui i18n="panel.projectSettings.exporterTypedKeys" en="Typed keys">Klucze typowane</Ui>: plik stałych, jedna na klucz, dla kodu gry.
6. <Ui i18n="common.onEverySave" en="On every save">Przy każdym zapisie</Ui>: eksportuje przy każdym zapisie projektu.
7. <Ui i18n="panel.projectSettings.exporterRunsWithHeaderButton" en="With the Export button">Z przyciskiem Eksportuj</Ui>: przycisk w nagłówku uruchamia ten eksporter.
8. <Ui i18n="panel.projectSettings.exporterPreview" en="Files produced">Wytwarzane pliki</Ui>: to, co zapisze eksport, jeszcze przed jego uruchomieniem.
9. <Ui i18n="common.export" en="Export">Eksportuj</Ui> zapisuje zaznaczone elementy bez zapisywania projektu. <Ui i18n="common.exportAs" en="Export as…">Eksportuj jako…</Ui> zapisuje do innego folderu, na próbę.

</ShotLegend>

Pozostałe treści zaznacza się w ten sam sposób: <Ui i18n="panel.projectSettings.exporterLocalizationFiles" en="Language files">Pliki językowe</Ui> ([Lokalizacja](/pl/translation/localization)), <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">Pliki audio</Ui> ([Dubbing](/pl/voice/voices)).

## Ustawienia scen {#scenes}

<DocShot id="graph-export/scenes-block" alt="Rozwinięty blok Sceny: podział, format, konwencja nazewnictwa, zawartość, typowany interfejs" width="380px" />

| Ustawienie | Wartości |
|---|---|
| <Ui i18n="panel.projectSettings.exporterFileMode" en="File split">Podział</Ui> | <Ui i18n="panel.projectSettings.exporterFileModeSingle" en="A single file">Jeden plik</Ui>, <Ui i18n="panel.projectSettings.exporterFileModePerScene" en="One file per scene">Jeden plik na scenę</Ui> |
| <Ui i18n="panel.projectSettings.exporterConvention" en="Naming convention">Konwencja nazewnictwa</Ui> | <Ui i18n="panel.projectSettings.exporterConventionAsIs" en="As is">Bez zmian</Ui> zachowuje ścieżki drzewa; pozostałe narzucają wielkość liter |
| <Ui i18n="panel.projectSettings.exporterBpContent" en="Content">Zawartość</Ui> | Teksty kwestii, nazwy, właściwości bloków, notatki zespołu, JSON Schema |
| Pliki | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">Zapisuj teksty osobno</Ui>, <Ui i18n="panel.projectSettings.exporterBpMinified" en="Minified">Zminifikowany</Ui> |
| <Ui i18n="panel.projectSettings.exporterBpInterface" en="Typed interface">Typowany interfejs</Ui> | TypeScript, C#, GDScript, C++ lub Luau: kompilator gry sprawdza przywoływane sceny |

## Format {#format}

Plik scen to JSON w formacie `lsde-blueprints`:

```json
{
  "format": "lsde-blueprints",
  "version": 1,
  "locales": ["en", "fr"],
  "referenceLocale": "en",
  "cards": [{ "id": "var1", "name": "a1", "role": "characters" }],
  "scenes": [{
    "scene": "intro",
    "id": "sc_x1y2z3",
    "start": "DIALOG-001",
    "blocks": [{
      "id": "DIALOG-001",
      "key": "__blueprints__.intro.DIALOG-001",
      "type": "dialog",
      "actors": ["var1"],
      "text": { "en": "Hello.", "fr": "Bonjour." },
      "next": [{ "port": "out", "to": "CHOICE-001", "toPort": "in" }]
    }]
  }]
}
```

| Pole | Zawartość |
|---|---|
| `cards` | Przywoływane karty z nazwą eksportową i rolą |
| `scenes[].id` | Identyfikator sceny, niezmienny przy zmianie nazwy: to on zostaje zapamiętany w kodzie |
| `blocks[]` | Każdy blok: klucz, typ, obsada, tekst w każdym języku i wyjścia `next` |

Teksty scen trafiają też do plików językowych, do przestrzeni nazw `__blueprints__`.

## Powiązane strony {#related}

<PageCards pages="scenes/blueprints translation/localization voice/voices settings/project-settings integration/runtime" />
