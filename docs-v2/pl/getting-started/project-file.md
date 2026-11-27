---
title: "Plik projektu"
description: "Zawartość pliku .lsde, zapis, kopie zapasowe i kopia dla Gita."
outline: [2, 3]
verified: "2.9.1"
---

# Plik projektu

Projekt mieści się w pliku `.lsde`: klucze, teksty we wszystkich językach, właściwości, sceny, ustawienia projektu, obrazy i ujęcia głosowe.

Na komputerze pozostają: preferencje (motyw, czcionka, układ, język), klucze API, bieżący klucz i otwarte zakładki.

## Menu Plik {#file-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="project-file/file-menu" alt="Menu Plik" />
</template>

<ShotLegend for="project-file/file-menu">

1. <Ui i18n="menuItem.newProject" en="New project">Nowy projekt</Ui> <kbd>Ctrl</kbd> + <kbd>N</kbd>
2. <Ui i18n="menuItem.openProject" en="Open project…">Otwórz projekt…</Ui> <kbd>Ctrl</kbd> + <kbd>O</kbd>
3. <Ui i18n="common.save" en="Save">Zapisz</Ui> <kbd>Ctrl</kbd> + <kbd>S</kbd>
4. <Ui i18n="menuItem.saveAs" en="Save as…">Zapisz jako…</Ui> <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>
5. <Ui i18n="menuItem.revealProject" en="Open the project folder">Otwórz lokalizację projektu</Ui>
6. <Ui i18n="menuItem.closeProject" en="Close project">Zamknij projekt</Ui>

</ShotLegend>
</SideBySide>

Zapis jest atomowy: przerwanie w trakcie zapisu pozostawia poprzedni plik nienaruszony.

## Niezapisane zmiany {#unsaved}

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="project-file/unsaved-changes" alt="Pytanie przed utratą zmian" />
</template>

<ShotLegend for="project-file/unsaved-changes">

1. <Ui i18n="common.cancel" en="Cancel">Anuluj</Ui>: nic się nie zmienia. <kbd>Esc</kbd> i krzyżyk działają tak samo.
2. <Ui i18n="modal.confirm.discard" en="Don't save">Nie zapisuj</Ui>: zmiany zostają utracone.
3. <Ui i18n="common.save" en="Save">Zapisz</Ui>: zapisuje, a potem kontynuuje. Nieudany zapis niczego nie zamyka.

</ShotLegend>
</SideBySide>

## Kopie zapasowe {#backups}

<Ui i18n="panel.appSettings.title" en="App settings">Ustawienia aplikacji</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">Kopia zapasowa</Ui>:

| Ustawienie | Działanie |
|---|---|
| <Ui i18n="appSettings.backupAutomatic">W regularnych odstępach</Ui> | Kopiuje projekt w trakcie pracy, tylko jeśli się zmienił. |
| <Ui i18n="appSettings.backupRoot">Miejsce zapisu</Ui> | Folder kopii. Bez miejsca zapisu nie powstaje żadna kopia. |
| <Ui i18n="appSettings.backupInterval">Odstęp</Ui> | Czas między dwiema kopiami. |
| <Ui i18n="appSettings.backupKept">Zachowywane kopie</Ui> | Po przekroczeniu tej liczby najstarsza kopia zostaje usunięta. |
| <Ui i18n="appSettings.backupCaptureNow">Utwórz kopię teraz</Ui> | Od razu tworzy kopię. |

::: warning
Kopia zapasowa nie zapisuje projektu: <kbd>Ctrl</kbd> + <kbd>S</kbd> nadal jest konieczne.
:::

## Git {#git}

<Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> → <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">Rozpakowana kopia</Ui>: przy każdym zapisie projekt jest też zapisywany jako folder plików czytelnych dla Gita, jeden podfolder na projekt.

::: warning Folder zarządzany przez LSDE
Wszystko, co nie należy do projektu, jest z niego usuwane, z wyjątkiem plików i folderów, których nazwa zaczyna się od kropki.
:::

## Dwukrotne kliknięcie {#double-click}

Aby otwierać plik `.lsde` dwukrotnym kliknięciem: <Ui i18n="common.help" en="Help">Pomoc</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Integracja z Windows</Ui> → <Ui i18n="menuItem.registerProjectFileAssociation" en="Associate project files">Skojarz pliki projektu</Ui>.

## Powiązane strony {#related}

<PageCards pages="getting-started/welcome-screen getting-started/v1-projects settings/app-settings translation/localization" />
