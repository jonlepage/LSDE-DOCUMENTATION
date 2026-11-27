---
title: "Suggestions"
description: "List of choices at the caret on a trigger key: keys, cards, audio tags, text inserted around them."
outline: [2, 3]
verified: "2.9.1"
---

# Suggestions

A trigger key opens a list of choices at the caret; the chosen entry replaces the typed character. The list opens in the dialog editor, the voices and the scene blocks.

## The list {#list}

<DocShot id="suggestions/list" alt="List opened by the $ key at the end of a line, with the detail block" />

<ShotLegend for="suggestions/list">

1. <Ui i18n="suggest.search">Filter…</Ui>: subsequence search, where `mnt` finds `menu.title`.
2. The inserted value: the path of a key, or the first tag of a card.
3. The entry's detail: the key's text in the main language, or the card's note. <kbd>Ctrl</kbd> + <kbd>Space</kbd> shows or hides it.

</ShotLegend>

| Key | Effect |
|---|---|
| <kbd>Enter</kbd> | Inserts the entry. |
| <kbd>Esc</kbd> | Closes the list; the typed character stays. |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | After an insertion, removes the entry and restores the character. |

## Triggers {#settings}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="panel.projectSettings.sectionSuggestions">Suggestions</Ui>.

<DocShot id="suggestions/settings" alt="Suggestions section of the project settings, first trigger expanded" />

<ShotLegend for="suggestions/settings">

1. <Ui i18n="panel.projectSettings.suggestEnabledHint">Active</Ui>: unchecked, the key no longer opens anything.
2. The trigger's name.
3. <Ui i18n="panel.projectSettings.suggestRowKeystroke">Keystroke</Ui>: the character, and the required modifiers.
4. <Ui i18n="panel.projectSettings.suggestRowInsert">Insertion</Ui>: the text written before and after the entry.
5. <Ui i18n="panel.projectSettings.suggestRowSources">Sources</Ui>: <Ui i18n="suggest.groupProjectKeys">Project keys</Ui>, <Ui i18n="suggest.audioTagsToken">Audio tags</Ui>, or a card category. The order of the badges is the order of the groups in the list.
6. <Ui i18n="panel.projectSettings.suggestRowLocales">Languages</Ui> where the key opens the list. A right-click keeps only that language.
7. The handle to reorder, and the deletion.
8. <Ui i18n="common.trigger">Trigger</Ui>: adds an empty trigger.

</ShotLegend>

## Keystroke rule {#matching}

- A checked modifier is required.
- When unchecked, <kbd>Shift</kbd> and <kbd>AltGr</kbd> are still tolerated: some keyboards type `$` and `{` this way.
- <kbd>Ctrl</kbd> or <kbd>Alt</kbd> alone never opens the list: <kbd>Ctrl</kbd> + <kbd>V</kbd> remains a paste.
- When several triggers match, the most demanding one wins, then the first in the list.

## New project {#defaults}

| Key | Sources | Insertion |
|---|---|---|
| `$` | <Ui i18n="suggest.groupProjectKeys">Project keys</Ui> | `$t(…)` |
| `<` | None | `<…/>` |
| `#` | None | The entry alone |

<Ui i18n="common.restoreDefaults">Restore defaults</Ui>, in the “…” menu, brings back these three triggers.

## Details {#good-to-know}

- A card without a tag or disabled does not appear in the list.
- When every language is checked, languages added later are checked too.
- Triggers are saved in the project. Showing the detail is a personal setting: <Ui i18n="appSettings.suggestionDetails">Details during a suggestion</Ui>, in the app settings.

## Related pages {#related}

<PageCards pages="writing/dialog-editor writing/variables writing/keys-tree voice/voices settings/project-settings settings/app-settings" />
