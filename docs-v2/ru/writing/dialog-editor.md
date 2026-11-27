---
title: "Редактор диалогов"
description: "Написание и перевод реплики на всех языках: блоки, токены, декораторы, инструменты."
outline: [2, 3]
verified: "2.9.1"
---

# Редактор диалогов

Редактор показывает по блоку на каждый выбранный ключ и по строке на каждый язык. Выбранная папка открывает все свои ключи.

## Панель {#panel}

<DocShot id="dialog-editor/panel" alt="Редактор диалогов с двумя блоками" />

<ShotLegend for="dialog-editor/panel">

1. Уровень отображения: <Ui i18n="panel.dialogEditor.renderDecorated" en="Full rendering">Полное отображение</Ui>, <Ui i18n="panel.dialogEditor.renderTokens" en="Readable tokens, coloured decorators">Читаемые токены, цветные декораторы</Ui>, <Ui i18n="panel.dialogEditor.renderPlain" en="Plain text, no decoration">Простой текст без оформления</Ui>.
2. Фильтры контекстов, которые показывают только варианты одной группы. См. [Контексты](/ru/writing/contexts).
3. Показанные языки. Щелчок показывает или скрывает язык; щелчок правой кнопкой оставляет только его.
4. Блок: ключ и его языки.

</ShotLegend>

## Блок {#block}

<DocShot id="dialog-editor/block" alt="Блок ключа и его инструменты" />

<ShotLegend for="dialog-editor/block">

1. <Ui i18n="panel.dialogEditor.selectKey" en="Work on this key">Работать с этим ключом</Ui>: выбирает этот ключ в дереве.
2. [История](/ru/writing/text-history) текста.
3. <Ui i18n="panel.dialogEditor.openMirror" en="Open this block in the block mirror">Открыть этот блок в зеркале блока</Ui>: блок отдельно, в собственном окне.
4. <Ui i18n="panel.dialogEditor.padlock" en="Keep this block on screen">Держать этот блок на экране</Ui>: блок остаётся видимым при смене выделения.
5. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">Составить сводку этого текста в свойствах ключа</Ui>. См. [Краткие изложения](/ru/writing/key-summary).
6. <Ui i18n="panel.dialogEditor.tasks" en="AI tasks on this key">Задачи ИИ для этого ключа</Ui>. См. [Задачи LLM](/ru/ai/llm-tasks).
7. [Заметка](/ru/writing/notes), оставленная на ключе.
8. Код языка. Его всплывающая подсказка показывает дату последнего изменения.
9. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">Отметить этот перевод как утверждённый</Ui>: строка становится доступной только для чтения. См. [Утверждение](/ru/translation/translation-status).

</ShotLegend>

## Токены и декораторы {#tokens}

| Элемент | Назначение |
|---|---|
| Токен | Переменная часть реплики, например `{{count}}`. Он не ломается при правке фразы. |
| Декоратор | Шаблон, свойственный проекту, например тег движка; задаётся в [настройках проекта](/ru/settings/project-settings). |

<Ui i18n="panel.dialogEditor.renderPlain">Простой текст без оформления</Ui> показывает точный текст, который получит игра.

## Правый щелчок в тексте {#text-menu}

<SideBySide media="right" width="320px">
<template #media>
<DocShot id="dialog-editor/text-menu" alt="Меню правого щелчка в тексте" />
</template>

<ShotLegend for="dialog-editor/text-menu">

1. <Ui i18n="panel.notes.addNote" en="Add a note">Добавить заметку</Ui> к ключу, с выделенным фрагментом в качестве цитаты.
2. <Ui i18n="common.aiTasks" en="AI tasks">Задачи ИИ</Ui>: перевести, исправить или переписать текст. См. [Задачи LLM](/ru/ai/llm-tasks).

</ShotLegend>
</SideBySide>

## До и после {#diff}

Предложение (задача LLM, агент MCP, замена) показывается пословно на своей строке. Можно принять или отклонить фрагмент либо всю строку. См. [Ожидающие изменения](/ru/translation/pending-changes).

## Связанные страницы {#related}

<PageCards pages="writing/keys-tree writing/properties writing/notes translation/translation-status translation/pending-changes ai/llm-tasks" />
