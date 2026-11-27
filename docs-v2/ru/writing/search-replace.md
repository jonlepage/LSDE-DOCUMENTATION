---
title: "Поиск"
description: "Поиск в редакторе диалогов: регистр, слово целиком, регулярное выражение, предлагаемые замены."
outline: [2, 3]
verified: "2.9.1"
---

# Поиск

Поиск охватывает то, что показывает редактор: выбранную папку и видимые языки. Для всего проекта используйте поиск в [дереве ключей](/ru/writing/keys-tree).

<kbd>Ctrl</kbd> + <kbd>F</kbd> открывает поиск; <kbd>Alt</kbd> + <kbd>F</kbd> открывает его сразу с заменой.

## Окно поиска {#hud}

<DocShot id="search-replace/hud" alt="Окно поиска поверх редактора, совпадения подсвечены в текстах" />

<ShotLegend for="search-replace/hud">

1. <Ui i18n="common.search" en="Search…">Поиск…</Ui>: совпадения подсвечиваются в репликах.
2. Позиция текущего совпадения и их общее число.
3. <Ui i18n="common.matchCase" en="Match case">Учитывать регистр</Ui>, <Ui i18n="panel.search.wholeWord" en="Whole word">Слово целиком</Ui>, <Ui i18n="common.regularExpression" en="Regular expression">Регулярное выражение</Ui>.
4. <Ui i18n="panel.search.previous" en="Previous match">Предыдущее совпадение</Ui>, <Ui i18n="panel.search.next" en="Next match">Следующее совпадение</Ui>, <Ui i18n="panel.search.close" en="Close search">Закрыть поиск</Ui>.
5. <Ui i18n="panel.search.toggleReplace" en="Show replace">Показать замену</Ui> раскрывает строку замены.
6. <Ui i18n="panel.search.replacePlaceholder" en="Replace with…">Заменить на…</Ui>: текст замены.
7. <Ui i18n="panel.search.replace" en="Propose replacing this match">Предложить замену этого совпадения</Ui>, <Ui i18n="panel.search.replaceAll" en="Propose replacing every match">Предложить замену всех совпадений</Ui>.

</ShotLegend>

| Клавиша | Действие |
|---|---|
| <kbd>Enter</kbd> | Следующее совпадение |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | Предыдущее совпадение |
| <kbd>Esc</kbd> | Закрывает поиск |

## Замена {#proposal}

Замена не записывается сразу: каждый затронутый текст получает предложение, по каждому языку отдельно.

<DocShot id="search-replace/proposal" alt="Предложение замены: текущий текст, предлагаемая замена, кнопки «Отклонить» и «Принять»" />

<ShotLegend for="search-replace/proposal">

1. <Ui i18n="panel.dialogEditor.taskSource" en="Current text">Текущий текст</Ui>: текст в том виде, в каком он есть в проекте.
2. <Ui i18n="panel.dialogEditor.replaceProposal" en="Proposed replacement">Предлагаемая замена</Ui>: красным то, что уходит, зелёным то, что появляется.
3. <Ui i18n="common.refuse" en="Refuse">Отклонить</Ui>: текст остаётся без изменений.
4. <Ui i18n="common.accept" en="Accept">Принять</Ui>: замена записывается в проект.

</ShotLegend>

См. [Ожидающие изменения](/ru/translation/pending-changes).

## Ограничения {#good-to-know}

- Замена понимается буквально, даже в режиме регулярного выражения: `$1` записывается как `$1`.
- Ключ, занятый задачей LLM, пропускается и учитывается отдельно.
- При более чем 2 000 совпадений к счётчику добавляется `+`, но заменяются все.

## Связанные страницы {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/pending-changes writing/text-history" />
