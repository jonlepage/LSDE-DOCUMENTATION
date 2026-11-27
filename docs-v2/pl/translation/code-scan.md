---
title: "Skaner kodu"
description: "Skanowanie kodu gry: wywołania kluczy, brakujące klucze, nieużywane klucze i tekst na sztywno."
outline: [2, 3]
verified: "2.9.1"
---

# Skaner kodu

Skaner odczytuje kod źródłowy gry za pomocą wyrażeń regularnych i porównuje go z kluczami projektu. Nigdy nie modyfikuje kodu. Wchodzi w skład planów Profesjonalny, Firmowy i Edukacyjny.

## Ustawienia {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ustawienia projektu</Ui> → <Ui i18n="feature.codeScan" en="Code scanner">Skaner kodu</Ui> → <Ui i18n="codeScanSettings.sourceTitle" en="Source folder">Folder źródłowy</Ui>:

| Ustawienie | Wartość |
|---|---|
| <Ui i18n="codeScanSettings.root" en="Folder path">Ścieżka folderu</Ui> | Katalog główny kodu gry |
| <Ui i18n="codeScanSettings.exclude" en="Excluded folders">Wykluczone foldery</Ui> | Domyślnie `node_modules`, `.git`, `dist` i inne |
| <Ui i18n="codeScanSettings.extensions" en="Scanned extensions">Skanowane rozszerzenia</Ui> | Ogranicz je do języków, w których napisano grę |

Skanowanie rusza sekundę po każdej zmianie ustawień. Po zmianie kodu <Ui i18n="codeScan.rescan" en="Rescan now">Skanuj ponownie teraz</Ui> ponownie odczytuje dysk.

<DocShot id="code-scan/patterns" alt="Edytor wyrażeń skanera: lista po lewej, wyrażenie i18next po prawej" />

<ShotLegend for="code-scan/patterns">

1. Wyrażenia projektu. Plakietka `I18N` szuka kluczy, a `RAW` tekstu na sztywno; wyszarzone wyrażenie jest wyłączone.
2. <Ui i18n="common.regularExpression" en="Regular expression">Wyrażenie regularne</Ui>, pokolorowane grupa po grupie.
3. <Ui i18n="codeScanSettings.reject" en="Reject when the line">Odrzuć, gdy wiersz</Ui>: odrzuca dopasowanie na podstawie jego wiersza, domyślnie komentarze.
4. <Ui i18n="codeScanSettings.groupsTitle" en="Group assignment">Przypisanie grup</Ui>: która grupa zawiera klucz, tekst domyślny i przestrzeń nazw. Grupy nazwane `?<key>`, `?<value>` i `?<namespace>` opisują się same.
5. <Ui i18n="codeScanSettings.testTitle" en="Test">Próba</Ui>: wklej kod, aby sprawdzić wyrażenie.

</ShotLegend>

`+` dodaje puste wyrażenie lub szablon: i18next, Godot, C#, Lua, Roblox, JSX.

## Odwołania {#references}

<DocShot id="code-scan/references" alt="Panel skanera w trybie odwołań: wywołania czterech kluczy w jednym pliku" />

<ShotLegend for="code-scan/references">

1. Cztery tryby: <Ui i18n="codeScan.modeReferences" en="References in code">Odwołania w kodzie</Ui>, <Ui i18n="codeScan.modeMissing" en="Keys missing from the project">Klucze brakujące w projekcie</Ui>, <Ui i18n="codeScan.modeOrphans" en="Keys no code calls">Klucze, których nie wywołuje żaden kod</Ui>, <Ui i18n="common.hardcodedText" en="Hardcoded text">Tekst na sztywno</Ui>.
2. Zakres: <Ui i18n="codeScan.scopeCurrentKey" en="Current key and its descendants">Bieżący klucz i jego potomkowie</Ui>, <Ui i18n="codeScan.scopeWholeProject" en="Whole project">Cały projekt</Ui>.
3. Podsumowanie ostatniego skanowania i <Ui i18n="codeScan.rescan" en="Rescan now">Skanuj ponownie teraz</Ui>.
4. Wiersz kodu i znaleziony klucz. Kliknięcie zaznacza klucz w drzewie.
5. <Ui i18n="codeScan.ignore" en="Stop showing this">Nie pokazuj więcej</Ui>: odrzuca fałszywy alarm.
6. <Ui i18n="codeScan.revealFile" en="Reveal file">Pokaż plik</Ui> w Eksploratorze Windows.

</ShotLegend>

- Wywołanie bez przestrzeni nazw, `t('menu.main.start')`, odnajduje klucz `ui.menu.main.start`.
- Kliknięcie wiersza kodu otwiera plik w zewnętrznym edytorze ustawionym w ustawieniach aplikacji.

## Brakujące klucze {#missing}

<DocShot id="code-scan/missing" alt="Tryb brakujących kluczy: dwa klucze wywoływane przez kod, gotowe do utworzenia w przestrzeni ui" />

<ShotLegend for="code-scan/missing">

1. <Ui i18n="codeScan.selectAll" en="Select all">Zaznacz wszystko</Ui>. Każdy klucz ma też własne pole wyboru.
2. <Ui i18n="codeScan.createUnder" en="Create under">Utwórz pod</Ui>: przestrzeń nazw dodawana przed ścieżką znalezioną w kodzie.
3. <Ui i18n="codeScan.createSelected" en="Create 2 key(s)">Utwórz klucze (2)</Ui> tworzy zaznaczone klucze.
4. Ścieżka, która zostanie utworzona.

</ShotLegend>

Tekst domyślny wywołania, `t('menu.main.credits', 'Credits')`, zostaje zapisany w języku referencyjnym.

::: warning Porównanie z projektem, nie z plikami gry
Jeśli projekt jest nieaktualny względem plików tłumaczeń gry, najpierw zaimportuj je ponownie ([Lokalizacja](/pl/translation/localization)). W przeciwnym razie klucze zostaną utworzone puste.
:::

Klucz budowany w czasie działania, `` t(`${id}.description`) ``, nigdy nie jest proponowany. Jego wyrażenie ustawia się w polu <Ui i18n="codeScanSettings.dynamicKeyTemplate" en="Keys built at runtime">Klucze budowane w czasie działania</Ui>.

## Nieużywane klucze {#orphans}

Klucze, których skanowanie nigdzie nie znalazło. Filtr <Ui i18n="panel.keysTree.filterDeadKeys" en="Dead keys">Martwe klucze</Ui> w drzewie pokazuje tę samą listę.

- Kwestie scen, nazwy kart i warianty wywoływanego klucza nigdy się na niej nie pojawiają.
- Klucz wywoływany tylko przez konstrukcję w czasie działania i tak się na niej pojawia: sprawdź przed usunięciem.

## Tekst na sztywno {#hardcoded}

Tekst wyświetlany bez użycia klucza, na przykład atrybut `title`. Ten tryb wymaga aktywnego wyrażenia `RAW`. <Ui i18n="codeScanSettings.skipHardcodedText" en="Hardcoded text to skip">Tekst na sztywno do pominięcia</Ui> usuwa teksty, które nigdy nie będą tłumaczone.

## Szczegóły {#good-to-know}

- Limity skanowania (pliki, rozmiar, czas) ustawia się w ustawieniach aplikacji.
- Zaszumiony raport poprawia się najpierw przez ograniczenie rozszerzeń i wyrażeń.

## Powiązane strony {#related}

<PageCards pages="translation/localization writing/keys-tree writing/key-naming settings/project-settings ai/mcp" />
