---
title: "Свойства"
description: "Поля ключа или папки: описание, заметка, иконка, цвет, скриншоты, поля проекта."
outline: [2, 3]
verified: "2.10.0"
---

# Свойства

Панель показывает поля выбранного ключа и его родительских папок, по карточке на уровень. Значение, заданное на папке, не наследуется.

## Цепочка родителей {#lineage}

<DocShot id="properties/lineage" alt="Панель свойств: карточка ключа и карточка его родительской папки" />

<ShotLegend for="properties/lineage">

1. <Ui i18n="panel.properties.recursionLimit" en="Recursion limit">Предел рекурсии</Ui>: число показанных родителей. `0` поднимается до корня.
2. Карточка выбранного ключа.
3. <Ui i18n="panel.properties.edit" en="Edit">Изменить</Ui> переводит карточку в режим редактирования.
4. Карточка родительской папки. Щелчок по её пути показывает цепочку этой папки.
5. <Ui i18n="panel.properties.noValues" en="No property set">Ни одно свойство не заполнено</Ui>: на этом уровне нет заполненных полей.

</ShotLegend>

Вне режима редактирования карточка показывает только заполненные поля.

## Редактирование {#edit}

<DocShot id="properties/edit-mode" alt="Карточка ключа в режиме редактирования, видны все поля" />

<ShotLegend for="properties/edit-mode">

1. <Ui i18n="panel.properties.done" en="Done">Готово</Ui> завершает редактирование. Редактировать можно только одну карточку за раз.
2. <Ui i18n="common.aiTasks" en="AI tasks">Задачи ИИ</Ui>: исправить, переписать или перевести длинное поле. См. [Задачи LLM](/ru/ai/llm-tasks).
3. Иконка ключа в дереве.
4. <Ui i18n="gallery.import" en="Import images">Импортировать изображения</Ui>, перетащить их или вставить через <kbd>Ctrl</kbd> + <kbd>V</kbd>.
5. <Ui i18n="panel.properties.summaryRun" en="Summarise">Составить сводку</Ui>: активный LLM пишет краткое изложение текста. См. [Краткие изложения](/ru/writing/key-summary).
6. <Ui i18n="panel.properties.newFieldPlaceholder" en="+ new field…">+ новое поле…</Ui>: введите имя и нажмите <kbd>Enter</kbd>, чтобы добавить поле в проект.

</ShotLegend>

## Поля LSDE {#builtin}

| Поле | Тип | Действие |
|---|---|---|
| <Ui i18n="common.description" en="Description">Описание</Ui> | Длинный текст | |
| Note | Длинный текст | |
| <Ui i18n="metaField.index" en="Index">Индекс</Ui> | Число | |
| <Ui i18n="common.icon" en="Icon">Иконка</Ui> | 16 значков | Заменяет иконку строки в дереве |
| <Ui i18n="common.color" en="Colour">Цвет</Ui> | Цвет | Окрашивает иконку строки |
| <Ui i18n="metaField.captures" en="Screenshots">Скриншоты</Ui> | Изображения | |
| <Ui i18n="metaField.sequence" en="Sequence">Последовательность</Ui> | Флажок, папки | Папка экспортируется массивом, если её дочерние элементы называются `0`, `1`, `2`… без пропусков. Отмечается при импорте списка. |
| <Ui i18n="metaField.summary" en="Summary">Краткое изложение</Ui> | Длинный текст | См. [Краткие изложения](/ru/writing/key-summary) |
| <Ui i18n="metaField.voiceContext" en="Voice context">Голосовой контекст</Ui> | Флажок, папки | Дубли ключей папки отправляют тексты, произнесённые непосредственно перед ними. См. [Голосовой контекст](/ru/voice/voices#voice-context). |

## Поля проекта {#project-fields}

<Ui i18n="panel.projectSettings.title" en="Project settings">Настройки проекта</Ui> → <Ui i18n="feature.properties" en="Properties">Свойства</Ui>.

| | Поля LSDE | Добавленные поля |
|---|---|---|
| Переименовать | да | да |
| Скрыть | да | да |
| Удалить | нет | да |
| Тип, область | фиксированы | текст, длинный текст, число, флажок, иконка, цвет; ключи, папки или и то и другое |

- Идентификатор поля берётся из его имени при создании и больше не меняется.
- Скрытое поле сохраняет свои значения.
- Снятый флажок не записывает в проект никакого значения.

## Связанные страницы {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-summary settings/project-settings translation/localization" />
