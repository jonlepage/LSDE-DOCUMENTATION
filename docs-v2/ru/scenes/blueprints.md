---
title: "Blueprints"
description: "Сцена из связанных блоков: типы блоков, управление холстом, автоматическая расстановка."
outline: [2, 3]
verified: "2.9.1"
---

# Blueprints

Сцена представляет собой граф блоков, соединённых связями. Каждая сцена является папкой в `__blueprints__`, а каждый блок является ключом (`DIALOG-001`).

## Экран {#window}

Раскладка <Ui i18n="layouts.factoryBlueprint" en="BLUEPRINT">БЛЮПРИНТ</Ui> собирает всё, что нужно для построения сцены.

<DocShot id="blueprints/window" alt="Раскладка BLUEPRINT: дерево сцен, холст, свойства и редактор диалогов" />

<ShotLegend for="blueprints/window">

1. Сцены проекта и их блоки.
2. Столбец действий: <Ui i18n="panel.blueprints.actionTemplate" en="Create from a block template">Создать из шаблона блока</Ui>, <Ui i18n="common.undo" en="Undo">Отменить действие</Ui>, <Ui i18n="common.redo" en="Redo">Повторить</Ui>, <Ui i18n="panel.blueprints.actionAi" en="Generate with AI">Сгенерировать с помощью ИИ</Ui>, <Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">Открыть проигрыватель</Ui>.
3. Число блоков сцены по типам.
4. Памятка горячих клавиш, зависящая от выделения. <kbd>H</kbd> скрывает её.
5. <Ui i18n="panel.blueprints.settingsTitle" en="Graph settings">Настройки графа</Ui>: сетка, привязка, инерция, связи, миникарта, экспорт в изображение.
6. <Ui i18n="panel.blueprints.layoutsTitle" en="Auto layouts">Автоматическая расстановка</Ui> сцены.
7. Свойства и текст выбранного блока на всех языках.

</ShotLegend>

## Блоки {#blocks}

<DocShot id="blueprints/scene" alt="Сцена из пяти блоков: реплика, выбор из двух вариантов, два ответа и заметка" />

| Клавиша | Тип | Содержимое | Выходы |
|---|---|---|---|
| <kbd>D</kbd> | <Ui i18n="panel.blueprints.kindDialog" en="Dialogue">Диалог</Ui> | Переведённая реплика и персонаж, который её произносит | Один |
| <kbd>C</kbd> | <Ui i18n="panel.blueprints.kindChoice" en="Choice">Выбор</Ui> | Варианты для игрока, каждый переведён | По одному на вариант |
| <kbd>B</kbd> | <Ui i18n="panel.blueprints.kindCondition" en="Condition">Условие</Ui> | Случаи проверяются по порядку: побеждает первый истинный | По одному на случай + по умолчанию |
| <kbd>R</kbd> | <Ui i18n="panel.blueprints.kindRouter" en="Router">Router</Ui> | Проверяются все случаи: каждый истинный запускает свою дорожку | По одному на случай + `then`, `catch` |
| <kbd>A</kbd> | <Ui i18n="panel.blueprints.kindAction" en="Action">Действие</Ui> | Вызовы функций движка игры | `then`, `catch` |
| <kbd>N</kbd> | <Ui i18n="panel.blueprints.kindNote" en="Note">Заметка</Ui> | Текст для команды, никогда не экспортируется | Нет |

- Если выделен блок, новый блок подключается к его активному выходу. Без выделения он появляется отдельно в центре вида.
- Номер удалённого блока никогда не используется повторно.
- Переименование сцены переименовывает ключи её блоков.
- Реплики видны в дереве ключей приглушёнными: там их переводят, а создают и удаляют на холсте.

## Управление {#gestures}

| Действие | Результат |
|---|---|
| Колесо мыши | Масштаб вокруг курсора |
| Перетаскивание правой или средней кнопкой | Перемещает вид |
| Правый щелчок | Открывает меню объекта под курсором |
| Перетаскивание от выхода | Тянет связь, которую отпускают на блоке |
| Перетаскивание блока | Перемещает выделение с привязкой и направляющими |
| Двойной щелчок | Редактирует реплику или вариант под курсором |
| <kbd>F</kbd> | <Ui i18n="panel.blueprints.fit" en="Fit to content">Вписать содержимое</Ui> |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> · <kbd>Esc</kbd> · <kbd>Delete</kbd> | Выделить всё · снять выделение · удалить |
| <kbd>↑</kbd> <kbd>↓</kbd> | <Ui i18n="panel.blueprints.hintPort" en="Active exit">Активный выход</Ui> выбранного блока |
| <kbd>←</kbd> <kbd>→</kbd> | <Ui i18n="panel.blueprints.hintFollow" en="Follow the wires">Идти по связям</Ui> от блока к блоку |
| <kbd>Ctrl</kbd> + стрелка | <Ui i18n="panel.blueprints.hintNudge" en="Move the block">Переместить блок</Ui> |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | Отменяет действие только в открытой сцене |

## Меню холста {#menu}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="blueprints/menu" alt="Меню правого щелчка по пустому месту холста, открыто подменю «Новый»" />
</template>

<ShotLegend for="blueprints/menu">

1. <Ui i18n="panel.blueprints.newBlock" en="New">Новый</Ui>: создаёт блок под курсором.
2. Шесть типов блоков с их буквами.

</ShotLegend>

Это же меню переключает <Ui i18n="panel.blueprints.snap" en="Snap to grid">Привязать к сетке</Ui>, <Ui i18n="panel.blueprints.settingsMinimap" en="Minimap">Миникарта</Ui>, <Ui i18n="panel.blueprints.settingsMainTrack" en="Main track number">Номер главной дорожки</Ui>, <Ui i18n="common.shortcuts" en="Shortcuts">Горячие клавиши</Ui>.

</SideBySide>

## Автоматическая расстановка {#layouts}

<SideBySide media="left" width="60px">
<template #media>
<DocShot id="blueprints/layouts" alt="Столбец автоматической расстановки" />
</template>

| Расстановка | Действие |
|---|---|
| <Ui i18n="panel.blueprints.layoutFlow" en="Flow">Поток</Ui> | Располагает столбцами по глубине с минимумом пересечений |
| <Ui i18n="panel.blueprints.layoutTree" en="Tree">Дерево</Ui> | Отводит полосу каждой ветке |
| <Ui i18n="panel.blueprints.layoutLanes" en="Lanes">Дорожки</Ui> | Ставит каждого персонажа на свою строку |
| <Ui i18n="common.grid" en="Grid">Сетка</Ui> | Располагает по имени, не глядя на связи |
| <Ui i18n="panel.blueprints.layoutCompact" en="Compact">Компактно</Ui> | Сохраняет расположение и убирает пустоты |
| <Ui i18n="panel.blueprints.spaceIn" en="Tighten">Сдвинуть</Ui>, <Ui i18n="panel.blueprints.spaceOut" en="Spread out">Раздвинуть</Ui> | Меняет все расстояния на один шаг |

</SideBySide>

Закреплённый блок никогда не двигается: остальные располагаются вокруг него.

## Связанные страницы {#related}

<PageCards pages="scenes/blueprint-reader scenes/sequence-generation scenes/graph-export writing/variables writing/dialog-editor" />
