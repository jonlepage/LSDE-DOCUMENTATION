---
title: "Карточки"
description: "Персонажи, предметы и места игры: карточки, теги в тексте, категории и роли."
outline: [2, 3]
verified: "2.10.0"
---

# Карточки

Карточка описывает персонажа, предмет или место, на которые текст ссылается тегом. Карточки управляются в <Ui i18n="panel.projectSettings.title" en="Project settings">Настройки проекта</Ui> → <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">Переменные</Ui>.

## Список {#list}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="variables/list" alt="Список категорий и карточек" />
</template>

<ShotLegend for="variables/list">

1. <Ui i18n="common.category" en="Category">Категория</Ui> создаёт категорию.
2. <Ui i18n="panel.projectSettings.addCard" en="Card">Карточка</Ui> создаёт карточку в выбранной категории.
3. Категория со значком её роли и числом карточек.
4. Карточка. Двойной щелчок переименовывает её; <kbd>Delete</kbd> удаляет без подтверждения.

</ShotLegend>
</SideBySide>

| Правый щелчок по | Меню |
|---|---|
| Карточке | <Ui i18n="panel.references.findAll" en="Find all references">Найти все ссылки</Ui>, <Ui i18n="common.rename" en="Rename">Переименовать</Ui>, <Ui i18n="panel.projectSettings.deleteCard" en="Delete card">Удалить карточку</Ui> |
| Категории | <Ui i18n="panel.projectSettings.addCardHere" en="New card here">Новая карточка здесь</Ui>, <Ui i18n="common.rename" en="Rename">Переименовать</Ui>, <Ui i18n="panel.projectSettings.deleteCategory" en="Delete category">Удалить категорию</Ui> |

При удалении категории её карточки сохраняются и переходят в <Ui i18n="panel.projectSettings.unclassified" en="Unfiled">Без категории</Ui>.

## Карточка {#card}

<DocShot id="variables/card" alt="Подробности карточки: теги, ключ имени, внешний вид, имя экспорта" />

<ShotLegend for="variables/card">

1. <Ui i18n="common.enabled" en="Active">Включено</Ui>. Если флажок снят, карточка больше не распознаётся: её токен показывается как есть, и она выпадает из сцен и подсказок.
2. <Ui i18n="panel.projectSettings.tagsLabel" en="Tags">Теги</Ui>: то, на что ссылается текст. Тег уникален с учётом регистра. Предпочитайте идентификатор (`a1`) имени.
3. <Ui i18n="panel.projectSettings.nameKeyLabel" en="Name key">Ключ имени</Ui>: ключ, который хранит имя карточки на каждом языке.
4. <Ui i18n="panel.projectSettings.inlineIcon" en="Icon in text">Значок в тексте</Ui>: эмодзи или изображение, заменяющее токен в редакторе. Изображение имеет приоритет над эмодзи.
5. <Ui i18n="panel.projectSettings.portraitIcon" en="Card portrait">Портрет карточки</Ui>: изображение во всплывающей карточке. Если пусто, используется значок в тексте.
6. <Ui i18n="common.textColor" en="Text colour">Цвет текста</Ui> и <Ui i18n="common.background" en="Background">Фон</Ui> токена.
7. <Ui i18n="panel.projectSettings.extraLabel" en="Extra">Дополнительно</Ui>: свободный текст в правом верхнем углу всплывающей карточки.
8. <Ui i18n="panel.projectSettings.exportNameLabel" en="Export name">Имя экспорта</Ui>: имя, которое получает игра. Если пусто, используется первый тег.

</ShotLegend>

<DocShot id="variables/card-texts" alt="Свойства, заметка и директива для LLM в карточке" />

<ShotLegend for="variables/card-texts">

1. <Ui i18n="common.properties" en="Properties">Свойства</Ui>: поля, заданные категорией.
2. <Ui i18n="common.configure" en="Configure">Настроить</Ui> открывает категорию, чтобы настроить её свойства.
3. <Ui i18n="common.note" en="Note">Заметка</Ui>: текст для команды, который показывается внизу всплывающей карточки и в подробностях [подсказок](/ru/writing/suggestions).
4. <Ui i18n="panel.projectSettings.llmDirectiveLabel" en="LLM directive">Директива для LLM</Ui>: указания для LLM, например тон персонажа. На всплывающей карточке она не показывается.

</ShotLegend>

## Категория {#category}

<DocShot id="variables/category" alt="Подробности категории: роль, свойства карточек, имена экспорта" />

<ShotLegend for="variables/category">

1. <Ui i18n="panel.projectSettings.categoryRole" en="Role in the software">Роль в программе</Ui>: определяет, где используются карточки (таблица ниже).
2. Флажок показывает свойство на карточках. Если он снят, значения сохраняются.
3. Тип свойства: <Ui i18n="common.text" en="Text">Текст</Ui>, <Ui i18n="common.longText" en="Long text">Длинный текст</Ui>, <Ui i18n="common.number" en="Number">Число</Ui>, <Ui i18n="panel.projectSettings.fieldTypeBoolean" en="Boolean">Логический</Ui>, <Ui i18n="common.color" en="Colour">Цвет</Ui>.
4. Число карточек, в которых заполнено свойство.
5. Вверх, вниз, удалить. Свойство, созданное заново под тем же именем, получает свои значения обратно.
6. <Ui i18n="panel.projectSettings.addFieldButton" en="Property">Свойство</Ui> добавляет свойство всем карточкам категории.
7. <Ui i18n="panel.projectSettings.exportNamesLabel" en="Export names">Имена экспорта</Ui> карточек; они используются, если у категории есть роль.

</ShotLegend>

| Роль | Использование |
|---|---|
| <Ui i18n="common.none" en="None">Нет</Ui> | Только для упорядочивания |
| <Ui i18n="panel.projectSettings.roleCharacters" en="Characters">Персонажи</Ui> | Распределение ролей в блоках сцен и в голосах |
| <Ui i18n="panel.projectSettings.roleEmotions" en="Emotions">Эмоции</Ui> | Словарь блоков сцен |
| <Ui i18n="panel.projectSettings.rolePlaces" en="Places">Места</Ui> | Место действия, предлагаемое при [генерации сцены](/ru/scenes/sequence-generation) |

Под ролью находится флажок <Ui i18n="panel.projectSettings.categoryUnspoken" en="Not spoken">Не произносится</Ui> для меток, предназначенных движку, например `{{eye10:800}}`. Их токены больше не разрезают реплики и убираются из текста, отправляемого голосу; в тексте игры они остаются.

Если отметить флажок, дубли с такими токенами становятся устаревшими. См. [Озвучка](/ru/voice/voices#takes).

## В тексте {#in-text}

<DocShot id="variables/hover" alt="Всплывающая карточка, открытая при наведении на токен в редакторе" />

<ShotLegend for="variables/hover">

1. Токен со значком карточки.
2. Теги карточки.
3. Заполненные свойства.
4. Заметка карточки.
5. <Ui i18n="variableCard.usageCount" en="references in the project">ссылок в проекте</Ui>: щелчок открывает панель ссылок.

</ShotLegend>

При наведении на токен всплывающая карточка открывается, а затем закрывается. Если курсор стоит внутри токена, она остаётся открытой и по ней можно щёлкнуть.

Новый проект ссылается на карточку тремя декораторами: `{{@a1}}`, `{{a1}}` и `{:a1}`. См. <Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">Декораторы</Ui>.

## Ссылки {#references}

Панель <Ui i18n="panel.references.title" en="References">Ссылки</Ui> перечисляет места, где упоминается карточка, по строке на упоминание: ключ, язык и фрагмент текста. Щелчок по строке открывает ключ в редакторе.

Она открывается правым щелчком по карточке → <Ui i18n="panel.references.findAll" en="Find all references">Найти все ссылки</Ui> или щелчком по числу ссылок внизу всплывающей карточки. Список обновляется во время набора, и строк в нём столько же, сколько упоминаний указано на карточке.

Читаются только тексты ключей: заметки, свойства и поля блоков сцен в список не попадают.

## Связанные страницы {#related}

<PageCards pages="writing/dialog-editor writing/suggestions scenes/blueprints scenes/sequence-generation voice/voices settings/project-settings" />
