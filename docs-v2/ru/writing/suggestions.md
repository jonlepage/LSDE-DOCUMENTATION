---
title: "Подсказки"
description: "Список выбора у курсора по клавише-триггеру: ключи, карточки, аудиотеги, текст вокруг вставки."
outline: [2, 3]
verified: "2.9.1"
---

# Подсказки

Клавиша-триггер открывает список выбора у курсора; выбранный элемент заменяет набранный символ. Список открывается в редакторе диалогов, в голосах и в блоках сцен.

## Список {#list}

<DocShot id="suggestions/list" alt="Список, открытый клавишей $ в конце реплики, с блоком подробностей" />

<ShotLegend for="suggestions/list">

1. <Ui i18n="suggest.search" en="Filter…">Фильтр…</Ui>: поиск по подпоследовательности, где `mnt` находит `menu.title`.
2. Вставляемое значение: путь ключа или первый тег карточки.
3. Подробности элемента: текст ключа на основном языке или заметка карточки. <kbd>Ctrl</kbd> + <kbd>Space</kbd> показывает или скрывает их.

</ShotLegend>

| Клавиша | Действие |
|---|---|
| <kbd>Enter</kbd> | Вставляет элемент. |
| <kbd>Esc</kbd> | Закрывает список; набранный символ остаётся. |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | После вставки убирает элемент и возвращает символ. |

## Триггеры {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">Настройки проекта</Ui> → <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">Подсказки</Ui>.

<DocShot id="suggestions/settings" alt="Раздел подсказок в настройках проекта, первый триггер раскрыт" />

<ShotLegend for="suggestions/settings">

1. <Ui i18n="panel.projectSettings.suggestEnabledHint" en="Active">Активен</Ui>: если снят, клавиша больше ничего не открывает.
2. Имя триггера.
3. <Ui i18n="panel.projectSettings.suggestRowKeystroke" en="Keystroke">Нажатие</Ui>: символ и обязательные модификаторы.
4. <Ui i18n="panel.projectSettings.suggestRowInsert" en="Insertion">Вставка</Ui>: текст, который пишется до и после элемента.
5. <Ui i18n="panel.projectSettings.suggestRowSources" en="Sources">Источники</Ui>: <Ui i18n="suggest.groupProjectKeys" en="Project keys">Ключи проекта</Ui>, <Ui i18n="suggest.audioTagsToken" en="Audio tags">Аудиотеги</Ui> или категория карточек. Порядок значков задаёт порядок групп в списке.
6. <Ui i18n="panel.projectSettings.suggestRowLocales" en="Languages">Языки</Ui>, в которых клавиша открывает список. Щелчок правой кнопкой оставляет только этот язык.
7. Ручка для изменения порядка и удаление.
8. <Ui i18n="common.trigger" en="Trigger">Триггер</Ui>: добавляет пустой триггер.

</ShotLegend>

## Правило нажатия {#matching}

- Отмеченный модификатор обязателен.
- Неотмеченные <kbd>Shift</kbd> и <kbd>AltGr</kbd> допускаются: так набираются `$` и `{` на некоторых раскладках.
- Один <kbd>Ctrl</kbd> или <kbd>Alt</kbd> никогда не открывает список: <kbd>Ctrl</kbd> + <kbd>V</kbd> остаётся вставкой.
- Если подходят несколько триггеров, побеждает самый строгий, затем первый в списке.

## Новый проект {#defaults}

| Клавиша | Источники | Вставка |
|---|---|---|
| `$` | <Ui i18n="suggest.groupProjectKeys" en="Project keys">Ключи проекта</Ui> | `$t(…)` |
| `<` | Нет | `<…/>` |
| `#` | Нет | Только элемент |

<Ui i18n="common.restoreDefaults" en="Restore defaults">Восстановить значения по умолчанию</Ui> в меню «…» возвращает эти три триггера.

## Подробности {#good-to-know}

- Карточка без тега или отключённая карточка в списке не появляется.
- Если отмечены все языки, языки, добавленные позже, тоже считаются отмеченными.
- Триггеры сохраняются в проекте. Показ подробностей является личной настройкой: <Ui i18n="appSettings.suggestionDetails" en="Details during a suggestion">Подробности во время подсказки</Ui> в настройках приложения.

## Связанные страницы {#related}

<PageCards pages="writing/dialog-editor writing/variables writing/keys-tree voice/voices settings/project-settings settings/app-settings" />
