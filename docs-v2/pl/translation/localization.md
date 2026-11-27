---
title: "Lokalizacja"
description: "Pliki tłumaczeń gry: technologia, import inteligentny, ścieżki według przestrzeni nazw i języka, format i eksport."
outline: [2, 3]
verified: "2.9.1"
---

# Lokalizacja

Panel <Ui i18n="panel.localization.title" en="Localization">Lokalizacje</Ui> odczytuje pliki tłumaczeń gry przy imporcie i zapisuje je ponownie przy eksporcie. Każda przestrzeń nazw ma jeden plik na język.

## Technologia i import {#import}

<DocShot id="localization/hero" alt="Górna część panelu Lokalizacje: technologia, format, dokumentacja i import inteligentny" />

<ShotLegend for="localization/hero">

1. Technologia gry: i18next, Unity, Godot, Unreal Engine, RPG Maker, GameMaker, Roblox, SugarCube 2…
2. Format tej technologii (CSV, XLIFF, JSON…), jeśli ma ich kilka.
3. Dokumentacja wybranej technologii.
4. <Ui i18n="panel.localization.smartImport" en="Smart import">Import inteligentny</Ui>: wybór folderu z plikami tłumaczeń.
5. <Ui i18n="panel.localization.advanced" en="Advanced options">Opcje zaawansowane</Ui>: wzorzec ścieżek i format plików.

</ShotLegend>

Zanim cokolwiek zapisze, import pokazuje znalezione klucze, języki i przestrzenie nazw.

::: warning Import zastępuje
<Ui i18n="panel.localization.importReplace" en="Replace and import">Zastąp i importuj</Ui> zastępuje wszystkie klucze projektu. Ekran najpierw wymienia klucze, które znikną, i te, które stracą swoje właściwości.
:::

## Ścieżki i eksport {#export}

<DocShot id="first-project/export" alt="Przestrzeń nazw, jedna ścieżka pliku na język i przycisk Eksportuj pliki" />

<ShotLegend for="first-project/export">

1. Przestrzeń nazw z liczbą przypisanych plików.
2. Jedna ścieżka na język. <Ui i18n="panel.localization.pathPlaceholder" en="No file">Brak pliku</Ui>: ten język nie zostanie zapisany. Kliknięcie prawym przyciskiem czyści ścieżkę.
3. <Ui i18n="panel.localization.export" en="Export files">Eksportuj pliki</Ui> zapisuje każdy plik pod jego ścieżką.

</ShotLegend>

| Akcja | Działanie |
|---|---|
| <Ui i18n="panel.localization.fillAll" en="Fill every namespace path from one folder">Uzupełnij ścieżki wszystkich przestrzeni nazw z jednego folderu</Ui> | Wypełnia wszystkie ścieżki według wzorca, niczego nie zapisując. |
| <Ui i18n="common.exportAs" en="Export as…">Eksportuj jako…</Ui> | Zapisuje te same pliki do innego folderu, bez zmiany ścieżek. |

Dwa pliki, które zapisywałyby w tym samym miejscu, blokują eksport.

## Format {#format}

<Ui i18n="panel.localization.advanced" en="Advanced options">Opcje zaawansowane</Ui> ustawiają format dla tego projektu:

| Ustawienie | Wartości |
|---|---|
| Wzorzec ścieżek | z tokenami `{locale}` i `{namespace}` |
| <Ui i18n="panel.localization.flag.keyNesting" en="Key structure">Struktura kluczy</Ui> | zagnieżdżone obiekty lub klucze z kropkami |
| Plik | <Ui i18n="panel.localization.flag.jsonIndentation" en="Indentation">Wcięcia</Ui>, <Ui i18n="panel.localization.flag.lineEnding" en="EOL">EOL</Ui>, <Ui i18n="panel.localization.flag.finalNewline" en="Final newline">Końcowy znak nowej linii</Ui>, <Ui i18n="panel.localization.flag.byteOrderMark" en="BOM (UTF-8)">BOM (UTF-8)</Ui> |
| Zawartość | <Ui i18n="panel.localization.flag.writeKeysWithoutTranslation" en="Write untranslated keys">Zapisuj klucze bez tłumaczenia</Ui>, <Ui i18n="panel.localization.flag.sortKeysAlphabetically" en="Sort keys">Sortuj klucze</Ui> |

Podgląd pokazuje obok siebie <Ui i18n="panel.localization.previewWrites" en="What LSDE will write">Co LSDE zapisze</Ui> i <Ui i18n="panel.localization.previewReads" en="What it understands from it">Co z tego odczytuje</Ui>, dla pliku projektu lub wklejonego pliku.

## Szczegóły {#good-to-know}

- Teksty scen trafiają do przestrzeni nazw `__blueprints__`.
- Aby eksportować do kilku miejsc docelowych lub tylko zatwierdzone tłumaczenia, użyj eksportera: [Eksport scen](/pl/scenes/graph-export).

## Powiązane strony {#related}

<PageCards pages="getting-started/first-project writing/key-naming scenes/graph-export translation/translation-status integration/unity" />
