---
title: "Контексты"
description: "Варианты ключа по числу, роду или другим данным игры, с суффиксами движка."
outline: [2, 3]
verified: "2.9.1"
---

# Контексты

Вариантом называется обычный ключ, последний сегмент которого оканчивается аффиксом: `menu.save_one`, `menu.save_female`. LSDE читает эти аффиксы так же, как i18n-движок игры.

Новый проект получает три группы: род, логическое значение и множественное число. Они настраиваются в <Ui i18n="panel.projectSettings.title" en="Project settings">Настройки проекта</Ui> → <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">Контексты</Ui>.

## Группы {#groups}

<DocShot id="contexts/settings" alt="Раздел контекстов: предпросмотр составного ключа и три группы" />

<ShotLegend for="contexts/settings">

1. Предпросмотр ключа, составленного со всеми группами, и число ключей с контекстом в проекте.
2. <Ui i18n="contextSettings.add" en="Add a group">Добавить группу</Ui>: пустая группа или шаблон (множественное число, порядковые, род…).
3. <Ui i18n="contextSettings.enabled" en="Read this affix in keys">Читать этот аффикс в ключах</Ui>: если флажок снят, такие ключи читаются как обычные.
4. Короткое имя, которое показывается на значках, и имя группы.
5. Цвет группы, который повторяется на её значках.
6. Вверх, вниз, дублировать, удалить. Удаление группы не удаляет ни одного ключа.
7. Значения: распознаваемые аффиксы.
8. Число ключей, которые несут аффикс группы.
9. <Ui i18n="contextSettings.llmDescription" en="Description for the LLM">Описание для LLM</Ui>: что группа означает в этом проекте. Оно никогда не попадает в игру.
10. <Ui i18n="common.advanced" en="Advanced">Дополнительно</Ui>: источник значений, разделитель, вариант без аффикса.

</ShotLegend>

Порядок групп задаёт порядок аффиксов в ключе. i18next ожидает множественное число последним: `key_male_one`.

### Дополнительно {#advanced}

<DocShot id="contexts/advanced" alt="Группа множественного числа с раскрытыми дополнительными настройками" />

<ShotLegend for="contexts/advanced">

1. Значения группы CLDR, выведенные из языков проекта.
2. <Ui i18n="common.values" en="Values">Значения</Ui>: <Ui i18n="contextSettings.sourceList" en="List written here">Список, записанный здесь</Ui>, <Ui i18n="contextSettings.sourceCldrCardinal" en="Language plurals (CLDR)">Множественные числа языка (CLDR)</Ui>, <Ui i18n="contextSettings.sourceCldrOrdinal" en="Language ordinals (CLDR)">Порядковые числительные языка (CLDR)</Ui>.
3. <Ui i18n="common.separator" en="Separator">Разделитель</Ui>: то, что стоит перед аффиксом, у i18next это `_`. Точка не допускается.
4. <Ui i18n="contextSettings.allowsAbsentValue" en="The variant without this affix is legitimate">Вариант без этого аффикса допустим</Ui>: ключ без аффикса служит движку запасным вариантом.

</ShotLegend>

## Создать варианты ключа {#decline}

Правый щелчок по ключу → <Ui i18n="keyMenu.createVariants" en="Create contexts…">Создать контексты…</Ui>.

<DocShot id="contexts/modal" alt="Окно создания контекстов: столбец на группу и предпросмотр ключей" />

<ShotLegend for="contexts/modal">

1. Флажок группы отмечает или снимает все её значения.
2. <Ui i18n="contextVariants.absentValue" en="(none)">(нет)</Ui>: создаёт также ключ без этого аффикса.
3. Предпросмотр создаваемых, существующих и удаляемых ключей.
4. Кнопка показывает, сколько будет реально создано и удалено.

</ShotLegend>

Отметка создаёт вариант, снятие отметки удаляет его. Варианты, в которых есть текст, перед удалением выделяются.

## Дерево и редактор {#display}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="contexts/tree" alt="Дерево ключей: базовый ключ и его раскрытые варианты множественного числа" />
</template>

<ShotLegend for="contexts/tree">

1. Значок базового ключа: буква группы и число вариантов. Щелчок раскрывает их.
2. Варианты, расположенные под базовым ключом.
3. Другой базовый ключ со свёрнутыми вариантами.

</ShotLegend>

Правый щелчок по значку раскрывает или сворачивает все ключи.

</SideBySide>

<DocShot id="contexts/editor" alt="Редактор диалогов: ключ и его варианты множественного числа в одном блоке" />

<ShotLegend for="contexts/editor">

1. Группы, варианты которых показываются в блоках.
2. Варианты и группы ключа.
3. Аффикс каждой строки.

</ShotLegend>

## Правила чтения {#good-to-know}

- Учитывается только последний сегмент: в `menu.one.save` папка `one` не является множественным числом.
- `menu.other` читается как множественное число, так же как его прочитает движок.
- Группа CLDR предлагает только категории языков проекта: для английского и французского это `one`, `many` и `other`.

## Связанные страницы {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-naming translation/localization settings/project-settings" />
