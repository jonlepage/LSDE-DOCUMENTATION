---
title: "Дерево ключей"
description: "Создание, переименование, перемещение и фильтрация ключей проекта."
outline: [2, 3]
verified: "2.9.1"
---

# Дерево ключей

Дерево раскладывает тексты проекта по папкам.

- **Ключ** обозначает текст по пути через точки: `menu.options.audio`.
- Сегменты перед последним являются **папками**. Папки первого уровня называются **пространствами имён**.

<DocShot id="keys-tree/in-window" dim alt="Окно LSDE, дерево ключей слева" />

## Панель {#anatomy}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/overview" alt="Панель дерева ключей, одиннадцать пронумерованных зон" />
</template>

<ShotLegend for="keys-tree/overview">

1. <Ui i18n="panel.keysTree.filters" icon="FILTER" en="Filters">Фильтры</Ui>
2. <Ui i18n="panel.keysTree.flatPaths" icon="FLAT_LIST" en="Show full paths, without folders">Показывать полные пути, без папок</Ui>
3. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">Новый ключ…</Ui>
4. <Ui i18n="panel.keysTree.newFolder" icon="FOLDER_COMPACT" en="New folder…">Новая папка…</Ui>
5. <Ui i18n="panel.keysTree.collapseAll" icon="COLLAPSE_ALL" en="Collapse around the selection">Свернуть вокруг выделения</Ui>. Щелчок правой кнопкой сворачивает всё дерево.
6. Поле поиска.
7. <Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES" en="Search inside key texts, not their names">Искать в текстах ключей, а не в их именах</Ui>
8. <Ui i18n="common.matchCase" icon="MATCH_CASE" en="Match case">Учитывать регистр</Ui> и <Ui i18n="common.regularExpression" icon="USE_REGEX" en="Regular expression">Регулярное выражение</Ui>
9. Звёздочка отмечает пространство имён.
10. Зелёная галочка: перевод утверждён на всех языках. См. [Утверждение](/ru/translation/translation-status).
11. Выбранный ключ.

</ShotLegend>
</SideBySide>

Панель инструментов появляется только при наведении на панель.

## Создать ключ или папку {#create}

<DocShot id="keys-tree/create-key" alt="Окно нового ключа" />

<Steps>

1. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">Новый ключ…</Ui> или щелчок правой кнопкой по строке. Окно открывается от выбранной строки.
2. <Ui i18n="common.key" en="Key">Ключ</Ui> или <Ui i18n="common.folder" en="Folder">Папка</Ui> <Zone for="keys-tree/create-key" n="1" />.
3. <Ui i18n="modal.newKey.domain" en="Domain">Домен</Ui> <Zone for="keys-tree/create-key" n="2" />: пространство имён, в которое попадёт ключ.
4. <Ui i18n="modal.newKey.path" en="Structure path">Путь структуры</Ui> <Zone for="keys-tree/create-key" n="3" />. Недостающие папки создаются.
5. <Ui i18n="common.create" en="Create">Создать</Ui> <Zone for="keys-tree/create-key" n="5" /> или <kbd>Enter</kbd>.

</Steps>

<Ui i18n="modal.newKey.keepOpen" en="Keep going">Не закрывать окно</Ui> <Zone for="keys-tree/create-key" n="4" /> оставляет окно открытым, чтобы создать несколько ключей подряд. Правила пути описаны в разделе [Именование ключей](/ru/writing/key-naming).

### Шаблоны {#templates}

Путь может содержать переменные `${name}` <Zone for="keys-tree/create-template" n="1" /> со значениями через запятую <Zone for="keys-tree/create-template" n="2" />. Для каждой комбинации создаётся свой ключ <Zone for="keys-tree/create-template" n="3" />.

<DocShot id="keys-tree/create-template" alt="Шаблон с двумя переменными, четыре ключа к созданию" />

```text
ui.${screen}.${action}     screen = title,pause     action = open,close

→ ui.title.open   ui.title.close   ui.pause.open   ui.pause.close
```

## Поиск {#search}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/search" alt="Поиск по имени в дереве ключей" />
</template>

Дерево оставляет найденные строки <Zone for="keys-tree/search" n="1" /> и их родительские папки. Найденная папка показывает своё содержимое.

<Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">Искать в текстах ключей, а не в их именах</Ui> ищет на всех языках проекта.

</SideBySide>

## Фильтры {#filters}

<SideBySide media="right" width="330px">
<template #media>
<DocShot id="keys-tree/filters" alt="Список фильтров дерева ключей" />
</template>

Отмеченные фильтры складываются. Щелчок правой кнопкой по воронке <Zone for="keys-tree/filters" n="1" /> выключает их все; повторный щелчок включает снова.

</SideBySide>

| Фильтр | Остаются ключи |
|---|---|
| <Ui i18n="panel.keysTree.filterMissing" icon="GLOBE">Нет перевода</Ui> | Один из языков пуст. Коды пустых языков показываются в конце строки. |
| <Ui i18n="panel.keysTree.filterTasks" icon="RUNNING">Идёт задача</Ui> | На них направлена задача LLM: в очереди, в работе или вернувшаяся. |
| <Ui i18n="panel.keysTree.filterDeadKeys" icon="KEY_UNUSED">Мёртвые ключи</Ui> | Код игры их не вызывает, по данным последнего [сканирования](/ru/translation/code-scan). |
| <Ui i18n="panel.keysTree.filterOutdated" icon="HISTORY">Устаревшие переводы</Ui> | Исходный текст изменился после перевода. |
| <Ui i18n="panel.keysTree.filterDivergent" icon="WARNING">Расхождение языков</Ui> | В языках разные токены. |
| <Ui i18n="panel.keysTree.filterDuplicateNames" icon="BLUEPRINT_NAMING">Повторяющиеся имена</Ui> | Последний сегмент встречается в другом месте дерева. |

## Клавиатура {#keyboard}

| Клавиша | Действие |
|---|---|
| <kbd>→</kbd> | Раскрывает папку, затем переходит внутрь |
| <kbd>←</kbd> | Сворачивает папку или переходит к родителю |
| <kbd>F2</kbd> | Переименовывает строку |
| <kbd>Delete</kbd> | Удаляет выделение после подтверждения |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | Копирует путь ключа |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> | Выделяет показанные ключи, без папок |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> · <kbd>Ctrl</kbd> + <kbd>Y</kbd> | Отменяет или повторяет действие в дереве |
| <kbd>Shift</kbd> + щелчок | Выделяет диапазон строк |

## Перемещение {#move}

| Отпущен на | Ключ попадает |
|---|---|
| центр папки | в эту папку, в конец |
| верхний или нижний край строки | на это место, в той же папке |
| центр ключа | сразу после него |
| пустое место под деревом | в корень |

Если такое имя уже есть в месте назначения, перемещённый ключ переименовывается.

## Контекстное меню {#context-menu}

<SideBySide media="left" width="380px">
<template #media>
<DocShot id="keys-tree/context-menu" alt="Контекстное меню ключа" />
</template>

<ShotLegend for="keys-tree/context-menu">

1. <Ui i18n="common.rename" en="Rename">Переименовать</Ui>. Для папки переименовывает путь всего её содержимого.
2. <Ui i18n="keyMenu.createVariants" en="Create contexts…">Создать контексты…</Ui> См. [Контексты](/ru/writing/contexts).
3. <Ui i18n="common.copyKey" en="Copy key">Копировать ключ</Ui>: копирует полный путь.
4. <Ui i18n="keyMenu.batchTasks" en="Batch tasks">Пакетные задачи</Ui>: перевести, исправить или кратко изложить выделенное. См. [Задачи LLM](/ru/ai/llm-tasks).
5. <Ui i18n="common.delete" en="Delete">Удалить</Ui> после подтверждения. <kbd>Ctrl</kbd> + <kbd>Z</kbd> отменяет удаление.

</ShotLegend>
</SideBySide>

::: warning Переименование не меняет код игры
Код сохраняет старый путь. [Сканер кода](/ru/translation/code-scan) показывает, где вызывается ключ.
:::

## Связанные страницы {#related}

<PageCards pages="writing/key-naming writing/dialog-editor writing/contexts translation/translation-status translation/code-scan ai/llm-tasks" />
