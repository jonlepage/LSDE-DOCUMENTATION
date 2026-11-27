---
title: "Первый проект"
description: "Создать проект, проверить языки, создать ключи, экспортировать файлы игры."
outline: [2, 3]
verified: "2.9.1"
---

# Первый проект

Шаги от экрана приветствия до файлов игры. До экспорта в папку игры ничего не записывается.

## 1. Создать проект {#create}

<DocShot id="first-project/new-project" alt="Окно создания проекта" />

<Ui i18n="welcome.card.newProject.title" en="New project">Новый проект</Ui> на экране приветствия, затем:

<Steps>

1. <Ui i18n="modal.newProject.nameLabel" en="Project name">Название проекта</Ui> <Zone for="first-project/new-project" n="1" />.
2. <Ui i18n="modal.newProject.popularLocales" en="Start with the most widely used languages">Начать с самых распространённых языков</Ui> <Zone for="first-project/new-project" n="2" />: необязательно.
3. Технология игры <Zone for="first-project/new-project" n="3" />: она задаёт формат файлов.
4. <Ui i18n="modal.newProject.genresTitle" en="Project template">Шаблон проекта</Ui> <Zone for="first-project/new-project" n="4" />: начальные настройки под тип игры.
5. <Ui i18n="modal.newProject.variantTitle" en="Text format">Формат текстов</Ui> <Zone for="first-project/new-project" n="5" />, если технология предлагает несколько.
6. <Ui i18n="common.create" en="Create">Создать</Ui> <Zone for="first-project/new-project" n="6" />.

</Steps>

Проект получает два рабочих языка с экрана приветствия. Язык № 1 становится основным.

## 2. Проверить языки {#languages}

<DocShot id="first-project/languages" alt="Языки проекта в панели локализаций" />

Панель <Ui i18n="panel.localization.title" en="Localization">Локализации</Ui>:

1. <Ui i18n="panel.localization.referenceLocale" en="Main language">Основной язык</Ui> <Zone for="first-project/languages" n="1" />: язык, с которого переводят.
2. <Ui i18n="panel.localization.addLocale" en="Install a language">Установить язык</Ui> <Zone for="first-project/languages" n="2" />.
3. Языки проекта <Zone for="first-project/languages" n="3" />: перетаскивайте, чтобы изменить порядок. Это порядок строк в редакторе.

## 3. Создать ключи {#keys}

[Дерево ключей](/ru/writing/keys-tree) → <Ui i18n="common.newKey" en="New key…">Новый ключ…</Ui>. Путь вроде `menu.options.audio` создаёт недостающие папки.

::: warning Сначала имя, потом создание
Код игры вызывает ключ по его пути. См. [Именование ключей](/ru/writing/key-naming).
:::

## 4. Писать {#write}

Выберите ключ: [редактор диалогов](/ru/writing/dialog-editor) показывает одну строку на язык.

## 5. Экспортировать {#export}

<DocShot id="first-project/export" alt="Пространство имён, файлы по языкам и экспорт" />

1. Для каждого пространства имён <Zone for="first-project/export" n="1" /> укажите путь к файлу каждого языка <Zone for="first-project/export" n="2" />.
2. <Ui i18n="panel.localization.export" en="Export files">Экспортировать файлы</Ui> <Zone for="first-project/export" n="3" />.

У игры уже есть файлы? <Ui i18n="panel.localization.smartImport" en="Smart import">Умный импорт</Ui> их прочитает. См. [Локализация](/ru/translation/localization).

## 6. Сохранить {#save}

<kbd>Ctrl</kbd> + <kbd>S</kbd>. При первом сохранении LSDE спрашивает, куда положить `.lsde`. См. [Файл проекта](/ru/getting-started/project-file).

## Связанные страницы {#related}

<PageCards pages="writing/keys-tree writing/key-naming writing/dialog-editor translation/localization" />
