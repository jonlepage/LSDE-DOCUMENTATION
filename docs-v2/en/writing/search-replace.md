---
title: "Search"
description: "Search in the dialog editor: case, whole word, regular expression, proposed replacements."
outline: [2, 3]
verified: "2.9.1"
---

# Search

The search covers what the editor shows: the selected folder and the visible languages. For the whole project, use the search of the [keys tree](/en/writing/keys-tree).

<kbd>Ctrl</kbd> + <kbd>F</kbd> opens the search; <kbd>Alt</kbd> + <kbd>F</kbd> opens it on the replace row.

## Search box {#hud}

<DocShot id="search-replace/hud" alt="Search box open over the editor, matches highlighted in the texts" />

<ShotLegend for="search-replace/hud">

1. <Ui i18n="common.search">Search…</Ui>: the matches are highlighted in the lines.
2. The position of the current match out of the total.
3. <Ui i18n="common.matchCase">Match case</Ui>, <Ui i18n="panel.search.wholeWord">Whole word</Ui>, <Ui i18n="common.regularExpression">Regular expression</Ui>.
4. <Ui i18n="panel.search.previous">Previous match</Ui>, <Ui i18n="panel.search.next">Next match</Ui>, <Ui i18n="panel.search.close">Close search</Ui>.
5. <Ui i18n="panel.search.toggleReplace">Show replace</Ui> expands the replace row.
6. <Ui i18n="panel.search.replacePlaceholder">Replace with…</Ui>: the replacement text.
7. <Ui i18n="panel.search.replace">Propose replacing this match</Ui>, <Ui i18n="panel.search.replaceAll">Propose replacing every match</Ui>.

</ShotLegend>

| Key | Effect |
|---|---|
| <kbd>Enter</kbd> | Next match |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | Previous match |
| <kbd>Esc</kbd> | Closes the search |

## Replacement {#proposal}

A replacement is not written directly: each affected text receives a proposal, language by language.

<DocShot id="search-replace/proposal" alt="Replacement proposal: current text, proposed replacement, Refuse and Accept buttons" />

<ShotLegend for="search-replace/proposal">

1. <Ui i18n="panel.dialogEditor.taskSource">Current text</Ui>: the text as it is in the project.
2. <Ui i18n="panel.dialogEditor.replaceProposal">Proposed replacement</Ui>: in red what goes, in green what comes in.
3. <Ui i18n="common.refuse">Refuse</Ui>: the text stays unchanged.
4. <Ui i18n="common.accept">Accept</Ui>: the replacement is written into the project.

</ShotLegend>

See [Pending changes](/en/translation/pending-changes).

## Limits {#good-to-know}

- The replacement is taken literally, even with a regular expression: `$1` is written as `$1`.
- A key held by an LLM task is skipped, and counted separately.
- Beyond 2,000 matches, the count carries a `+`, but all of them are replaced.

## Related pages {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/pending-changes writing/text-history" />
