---
title: "Dialog editor"
description: "Write and translate a line in every language: blocks, tokens, decorators, tools."
outline: [2, 3]
verified: "2.9.1"
---

# Dialog editor

The editor shows one block per selected key and one row per language. A selected folder opens all its keys.

## The panel {#panel}

<DocShot id="dialog-editor/panel" alt="Dialog editor with two blocks" />

<ShotLegend for="dialog-editor/panel">

1. The rendering level: <Ui i18n="panel.dialogEditor.renderDecorated">Full rendering</Ui>, <Ui i18n="panel.dialogEditor.renderTokens">Readable tokens, coloured decorators</Ui>, <Ui i18n="panel.dialogEditor.renderPlain">Plain text, no decoration</Ui>.
2. The context filters, which show only the variants of one group. See [Contexts](/en/writing/contexts).
3. The displayed languages. A click shows or hides a language; a right-click shows only that one.
4. A block: one key and its languages.

</ShotLegend>

## A block {#block}

<DocShot id="dialog-editor/block" alt="Block of a key and its tools" />

<ShotLegend for="dialog-editor/block">

1. <Ui i18n="panel.dialogEditor.selectKey">Work on this key</Ui>: selects this key in the tree.
2. The text's [history](/en/writing/text-history).
3. <Ui i18n="panel.dialogEditor.openMirror">Open this block in the block mirror</Ui>: the block alone, in its own window.
4. <Ui i18n="panel.dialogEditor.padlock">Keep this block on screen</Ui>: the block stays displayed when the selection changes.
5. <Ui i18n="panel.dialogEditor.summarize">Summarise this text into the key properties</Ui>. See [Summaries](/en/writing/key-summary).
6. <Ui i18n="panel.dialogEditor.tasks">AI tasks on this key</Ui>. See [LLM tasks](/en/ai/llm-tasks).
7. A [note](/en/writing/notes) placed on the key.
8. The language code. Its tooltip gives the date of the last change.
9. <Ui i18n="panel.dialogEditor.approve">Mark this translation as approved</Ui>: the row becomes read-only. See [Approval](/en/translation/translation-status).

</ShotLegend>

## Tokens and decorators {#tokens}

| Element | Role |
|---|---|
| Token | The variable part of a line, such as `{{count}}`. It does not break when you fix the sentence. |
| Decorator | A pattern specific to the project, such as an engine tag, defined in the [project settings](/en/settings/project-settings). |

<Ui i18n="panel.dialogEditor.renderPlain">Plain text, no decoration</Ui> shows the exact text the game will receive.

## Right-click in a text {#text-menu}

<SideBySide media="right" width="320px">
<template #media>
<DocShot id="dialog-editor/text-menu" alt="Right-click menu in a text" />
</template>

<ShotLegend for="dialog-editor/text-menu">

1. <Ui i18n="panel.notes.addNote">Add a note</Ui> on the key, with the selected passage as a quote.
2. <Ui i18n="common.aiTasks">AI tasks</Ui>: translate, correct or rewrite the text. See [LLM tasks](/en/ai/llm-tasks).

</ShotLegend>
</SideBySide>

## Before and after {#diff}

A proposal (LLM task, MCP agent, replacement) is shown word by word on its row. You accept or refuse one passage, or the whole row. See [Pending changes](/en/translation/pending-changes).

## Related pages {#related}

<PageCards pages="writing/keys-tree writing/properties writing/notes translation/translation-status translation/pending-changes ai/llm-tasks" />
