---
title: "Pierwszy projekt"
description: "Utworzenie projektu, sprawdzenie jego języków, utworzenie kluczy i eksport plików gry."
outline: [2, 3]
verified: "2.9.1"
---

# Pierwszy projekt

Kroki od ekranu powitalnego do plików gry. Nic nie trafia do folderu gry przed eksportem.

## 1. Utworzenie projektu {#create}

<DocShot id="first-project/new-project" alt="Okno Utwórz projekt" />

<Ui i18n="welcome.card.newProject.title" en="New project">Nowy projekt</Ui> na ekranie powitalnym, a następnie:

<Steps>

1. <Ui i18n="modal.newProject.nameLabel" en="Project name">Nazwa projektu</Ui> <Zone for="first-project/new-project" n="1" />.
2. <Ui i18n="modal.newProject.popularLocales" en="Start with the most widely used languages">Zacznij od najpopularniejszych języków</Ui> <Zone for="first-project/new-project" n="2" />: opcjonalnie.
3. Technologia gry <Zone for="first-project/new-project" n="3" />: określa format plików.
4. <Ui i18n="modal.newProject.genresTitle" en="Project template">Szablon projektu</Ui> <Zone for="first-project/new-project" n="4" />: ustawienia początkowe zależne od typu gry.
5. <Ui i18n="modal.newProject.variantTitle" en="Text format">Format tekstów</Ui> <Zone for="first-project/new-project" n="5" />, jeśli technologia oferuje kilka.
6. <Ui i18n="common.create" en="Create">Utwórz</Ui> <Zone for="first-project/new-project" n="6" />.

</Steps>

Projekt otrzymuje dwa języki robocze z ekranu powitalnego. Język nr 1 staje się językiem referencyjnym.

## 2. Sprawdzenie języków {#languages}

<DocShot id="first-project/languages" alt="Języki projektu w panelu Lokalizacje" />

Panel <Ui i18n="panel.localization.title" en="Localization">Lokalizacje</Ui>:

1. <Ui i18n="panel.localization.referenceLocale" en="Main language">Język główny</Ui> <Zone for="first-project/languages" n="1" />: język referencyjny, z którego się tłumaczy.
2. <Ui i18n="panel.localization.addLocale" en="Install a language">Zainstaluj język</Ui> <Zone for="first-project/languages" n="2" />.
3. Języki projektu <Zone for="first-project/languages" n="3" />: przeciągnij, aby zmienić kolejność. Ta kolejność to kolejność wierszy w edytorze.

## 3. Utworzenie kluczy {#keys}

[Drzewo kluczy](/pl/writing/keys-tree) → <Ui i18n="common.newKey" en="New key…">Nowy klucz…</Ui>. Ścieżka taka jak `menu.options.audio` tworzy brakujące foldery.

::: warning Nazwa przed utworzeniem
Kod gry wywołuje klucz po jego ścieżce. Zobacz [Nazewnictwo kluczy](/pl/writing/key-naming).
:::

## 4. Pisanie {#write}

Zaznacz klucz: [edytor dialogów](/pl/writing/dialog-editor) pokazuje jeden wiersz na język.

## 5. Eksport {#export}

<DocShot id="first-project/export" alt="Przestrzeń nazw, pliki dla każdego języka i eksport" />

1. Dla każdej przestrzeni nazw <Zone for="first-project/export" n="1" /> wpisz ścieżkę pliku każdego języka <Zone for="first-project/export" n="2" />.
2. <Ui i18n="panel.localization.export" en="Export files">Eksportuj pliki</Ui> <Zone for="first-project/export" n="3" />.

Gra ma już pliki? <Ui i18n="panel.localization.smartImport" en="Smart import">Import inteligentny</Ui> je odczytuje. Zobacz [Lokalizacja](/pl/translation/localization).

## 6. Zapis {#save}

<kbd>Ctrl</kbd> + <kbd>S</kbd>. Pierwszy zapis pyta, gdzie umieścić plik `.lsde`. Zobacz [Plik projektu](/pl/getting-started/project-file).

## Powiązane strony {#related}

<PageCards pages="writing/keys-tree writing/key-naming writing/dialog-editor translation/localization" />
