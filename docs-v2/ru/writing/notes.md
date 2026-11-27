---
title: "Заметки"
description: "Вопрос или замечание к реплике, вне экспортируемого текста, которое закрывают после решения."
outline: [2, 3]
verified: "2.9.1"
---

# Заметки

Заметка содержит вопрос к реплике и хранится рядом с текстом. В игру она никогда не попадает.

## Оставить заметку {#add}

1. Выделите фрагмент в строке [редактора диалогов](/ru/writing/dialog-editor).
2. Правый щелчок → <Ui i18n="panel.notes.addNote" en="Add a note">Добавить заметку</Ui>.
3. Напишите вопрос в панели <Ui i18n="feature.notes" en="Notes">Заметки</Ui>.

Заметка относится к ключу и языку строки. Её можно оставить и на утверждённом переводе.

## В редакторе {#editor}

<DocShot id="notes/editor" alt="Блок редактора с заметкой из свойств и ожидающей заметкой под заголовком" />

<ShotLegend for="notes/editor">

1. Значок показывает, что у ключа есть заметка.
2. Свойство <Ui i18n="common.note" en="Note">Заметка</Ui> ключа: постоянный контекст, который редактируется в [Свойствах](/ru/writing/properties).
3. Ожидающая заметка. Щелчок открывает её в панели.

</ShotLegend>

## Панель {#panel}

<DocShot id="notes/panel" alt="Панель заметок с одной ожидающей заметкой" />

<ShotLegend for="notes/panel">

1. Число ожидающих заметок.
2. <Ui i18n="panel.notes.showResolved" en="Show resolved">Показать обработанные</Ui>
3. Путь ключа. Щелчок выбирает ключ.
4. Возраст заметки с момента её создания.
5. Цитата: фрагмент в том виде, в каком он был при создании заметки.
6. Текст заметки, его можно править на месте.
7. <Ui i18n="panel.notes.resolved" en="Resolved">Обработана</Ui>: заметка уходит из списка и из редактора.
8. <Ui i18n="panel.notes.remove" en="Delete this note">Удалить эту заметку</Ui> без подтверждения.

</ShotLegend>

- Заметка следует за ключом, когда его переименовывают или перемещают.
- Напоминания в блоках настраиваются в настройках: <Ui i18n="appSettings.permanentNotesInBlocks" en="Permanent notes under block headers">Постоянные заметки под заголовком блоков</Ui> и <Ui i18n="appSettings.transientNotesInBlocks" en="Working notes under block headers">Рабочие заметки под заголовком блоков</Ui>.

## Связанные страницы {#related}

<PageCards pages="writing/dialog-editor writing/properties writing/keys-tree settings/app-settings" />
