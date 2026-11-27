---
title: "Файл проекта"
description: "Содержимое файла .lsde, сохранение, резервные копии, копия для Git."
outline: [2, 3]
verified: "2.9.1"
---

# Файл проекта

Проект хранится в одном файле `.lsde`: ключи, тексты на всех языках, свойства, сцены, настройки проекта, изображения и дубли озвучки.

На компьютере остаются: личные настройки (тема, шрифт, раскладка, язык), API-ключи, текущий ключ и открытые вкладки.

## Меню «Файл» {#file-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="project-file/file-menu" alt="Меню «Файл»" />
</template>

<ShotLegend for="project-file/file-menu">

1. <Ui i18n="menuItem.newProject" en="New project">Новый проект</Ui> <kbd>Ctrl</kbd> + <kbd>N</kbd>
2. <Ui i18n="menuItem.openProject" en="Open project…">Открыть проект…</Ui> <kbd>Ctrl</kbd> + <kbd>O</kbd>
3. <Ui i18n="common.save" en="Save">Сохранить</Ui> <kbd>Ctrl</kbd> + <kbd>S</kbd>
4. <Ui i18n="menuItem.saveAs" en="Save as…">Сохранить как…</Ui> <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>
5. <Ui i18n="menuItem.revealProject" en="Open the project folder">Открыть папку проекта</Ui>
6. <Ui i18n="menuItem.closeProject" en="Close project">Закрыть проект</Ui>

</ShotLegend>
</SideBySide>

Сохранение атомарно: сбой во время записи оставляет прежний файл нетронутым.

## Несохранённые изменения {#unsaved}

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="project-file/unsaved-changes" alt="Вопрос перед потерей изменений" />
</template>

<ShotLegend for="project-file/unsaved-changes">

1. <Ui i18n="common.cancel" en="Cancel">Отмена</Ui>: ничего не меняется. <kbd>Esc</kbd> и крестик делают то же самое.
2. <Ui i18n="modal.confirm.discard" en="Don't save">Не сохранять</Ui>: изменения теряются.
3. <Ui i18n="common.save" en="Save">Сохранить</Ui>, затем продолжить. Неудачное сохранение ничего не закрывает.

</ShotLegend>
</SideBySide>

## Резервные копии {#backups}

<Ui i18n="panel.appSettings.title" en="App settings">Настройки приложения</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">Резервное копирование</Ui>:

| Настройка | Действие |
|---|---|
| <Ui i18n="appSettings.backupAutomatic">Через равные промежутки</Ui> | Копирует проект во время работы, только если он изменился. |
| <Ui i18n="appSettings.backupRoot">Расположение</Ui> | Папка для копий. Без неё копии не создаются. |
| <Ui i18n="appSettings.backupInterval">Интервал</Ui> | Время между двумя копиями. |
| <Ui i18n="appSettings.backupKept">Хранимых копий</Ui> | Сверх этого числа самая старая копия удаляется. |
| <Ui i18n="appSettings.backupCaptureNow">Сохранить копию сейчас</Ui> | Сразу создаёт копию. |

::: warning
Резервная копия не сохраняет проект: <kbd>Ctrl</kbd> + <kbd>S</kbd> по-прежнему нужен.
:::

## Git {#git}

<Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> → <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">Распакованная копия</Ui>: при каждом сохранении проект также записывается в папку файлов, читаемых Git, по подпапке на проект.

::: warning Папка под управлением LSDE
Всё, что не относится к проекту, из неё удаляется, кроме файлов и папок, имя которых начинается с точки.
:::

## Двойной щелчок {#double-click}

Чтобы открывать `.lsde` двойным щелчком: <Ui i18n="common.help" en="Help">Справка</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Интеграция с Windows</Ui> → <Ui i18n="menuItem.registerProjectFileAssociation" en="Associate project files">Связать файлы проектов</Ui>.

## Связанные страницы {#related}

<PageCards pages="getting-started/welcome-screen getting-started/v1-projects settings/app-settings translation/localization" />
