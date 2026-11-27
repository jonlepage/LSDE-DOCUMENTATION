---
title: "Локализация"
description: "Файлы перевода игры: технология, умный импорт, пути по пространствам имён и языкам, формат, экспорт."
outline: [2, 3]
verified: "2.9.1"
---

# Локализация

Панель <Ui i18n="panel.localization.title" en="Localization">Локализации</Ui> читает файлы перевода игры при импорте и перезаписывает их при экспорте. У каждого пространства имён свой файл на каждый язык.

## Технология и импорт {#import}

<DocShot id="localization/hero" alt="Верх панели локализаций: технология, формат, документация и умный импорт" />

<ShotLegend for="localization/hero">

1. Технология игры: i18next, Unity, Godot, Unreal Engine, RPG Maker, GameMaker, Roblox, SugarCube 2…
2. Формат этой технологии (CSV, XLIFF, JSON…), если их несколько.
3. Документация выбранной технологии.
4. <Ui i18n="panel.localization.smartImport" en="Smart import">Умный импорт</Ui>: выбор папки с файлами перевода.
5. <Ui i18n="panel.localization.advanced" en="Advanced options">Расширенные параметры</Ui>: шаблон путей и формат файлов.

</ShotLegend>

Прежде чем что-либо записать, импорт показывает найденные ключи, языки и пространства имён.

::: warning Импорт заменяет данные
<Ui i18n="panel.localization.importReplace" en="Replace and import">Заменить и импортировать</Ui> заменяет все ключи проекта. Экран заранее показывает ключи, которые исчезнут, и ключи, которые потеряют свойства.
:::

## Пути и экспорт {#export}

<DocShot id="first-project/export" alt="Пространство имён, путь к файлу для каждого языка и кнопка экспорта файлов" />

<ShotLegend for="first-project/export">

1. Пространство имён с числом назначенных файлов.
2. Путь для каждого языка. <Ui i18n="panel.localization.pathPlaceholder" en="No file">Нет файла</Ui>: этот язык записываться не будет. Правый щелчок очищает путь.
3. <Ui i18n="panel.localization.export" en="Export files">Экспортировать файлы</Ui> записывает каждый файл по его пути.

</ShotLegend>

| Действие | Результат |
|---|---|
| <Ui i18n="panel.localization.fillAll" en="Fill every namespace path from one folder">Заполнить пути всех пространств имён из одной папки</Ui> | Заполняет все пути по шаблону, ничего не записывая. |
| <Ui i18n="common.exportAs" en="Export as…">Экспортировать как…</Ui> | Записывает те же файлы в другую папку, не меняя пути. |

Если два файла записались бы в одно место, экспорт блокируется.

## Формат {#format}

<Ui i18n="panel.localization.advanced" en="Advanced options">Расширенные параметры</Ui> задают формат для этого проекта:

| Настройка | Значения |
|---|---|
| Шаблон путей | с токенами `{locale}` и `{namespace}` |
| <Ui i18n="panel.localization.flag.keyNesting" en="Key structure">Структура ключей</Ui> | вложенные объекты или ключи через точки |
| Файл | <Ui i18n="panel.localization.flag.jsonIndentation" en="Indentation">Отступы</Ui>, <Ui i18n="panel.localization.flag.lineEnding" en="EOL">EOL</Ui>, <Ui i18n="panel.localization.flag.finalNewline" en="Final newline">Завершающий перевод строки</Ui>, <Ui i18n="panel.localization.flag.byteOrderMark" en="BOM (UTF-8)">BOM (UTF-8)</Ui> |
| Содержимое | <Ui i18n="panel.localization.flag.writeKeysWithoutTranslation" en="Write untranslated keys">Записывать ключи без перевода</Ui>, <Ui i18n="panel.localization.flag.sortKeysAlphabetically" en="Sort keys">Сортировать ключи</Ui> |

Предпросмотр показывает рядом <Ui i18n="panel.localization.previewWrites" en="What LSDE will write">Что запишет LSDE</Ui> и <Ui i18n="panel.localization.previewReads" en="What it understands from it">Что он оттуда понимает</Ui>, на файле проекта или на вставленном файле.

## Подробности {#good-to-know}

- Тексты сцен попадают в пространство имён `__blueprints__`.
- Для нескольких мест назначения или только утверждённых переводов используйте экспортёр: [Экспорт сцен](/ru/scenes/graph-export).

## Связанные страницы {#related}

<PageCards pages="getting-started/first-project writing/key-naming scenes/graph-export translation/translation-status integration/unity" />
