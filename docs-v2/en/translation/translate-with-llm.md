---
title: "LLM translation"
description: "Translate a key, a folder or a portion of text with an LLM, then review each proposal."
outline: [2, 3]
verified: "2.9.1"
---

# LLM translation

<Ui i18n="task.translate">Translate</Ui> writes each language from the main language. Nothing enters the project before a click on <Ui i18n="common.accept">Accept</Ui>.

## On a key {#key}

<SideBySide media="right" width="340px">
<template #media>
<DocShot id="translate-with-llm/menu" alt="Task menu opened from the header of an editor block" />
</template>

<ShotLegend for="translate-with-llm/menu">

1. The spark in the block header, visible on hover.
2. <Ui i18n="task.translate">Translate</Ui>. The other tasks are in [LLM tasks](/en/ai/llm-tasks).

</ShotLegend>

The menu targets the whole key, in all its languages.

</SideBySide>

## Confirmation {#confirm}

<DocShot id="translate-with-llm/confirm" alt="Confirm task window: four rows, one per language, only one of them checked" />

<ShotLegend for="translate-with-llm/confirm">

1. The excluded rows: the main language (arrow) and the translations already written (check mark).
2. A checked row goes out as one request. An excluded row can be checked by hand.
3. <Ui i18n="modal.confirmTask.note">Instruction for this run (optional)</Ui>: added to the task's instruction.
4. <Ui i18n="modal.confirmTask.grouped">Grouped sending</Ui>: up to 20 keys per request, each with its own proposal.
5. <Ui i18n="modal.confirmTask.run">Run 1 task(s)</Ui>: the button counts the tasks that will go out.

</ShotLegend>

## On a folder or a scene {#folder}

Right-click a folder → <Ui i18n="keyMenu.batchTasks">Batch tasks</Ui>. A scene is translated the same way, through its folder under `__blueprints__`.

<DocShot id="translate-with-llm/batch" alt="Confirmation of a batch translation, filter rules expanded" />

<ShotLegend for="translate-with-llm/batch">

1. The rules that exclude rows, checked in advance depending on the task.
2. <Ui i18n="modal.confirmTask.maxDepth">Maximum nesting level</Ui>: `0` goes through the whole subtree.
3. <Ui i18n="modal.confirmTask.ignorePattern">Exclusion pattern</Ui>: excludes the matching paths. `|` separates several patterns; `*` reads them as regular expressions.
4. The number of checked rows out of the total.

</ShotLegend>

| Option | Effect |
|---|---|
| <Ui i18n="modal.confirmTask.rule.skipKeysHiddenByTreeFilter">Skip keys hidden by the tree</Ui> | Only the keys shown by the tree go out. With the <Ui i18n="panel.keysTree.filterOutdated">Outdated translations</Ui> filter, only those are translated again. |
| <Ui i18n="modal.confirmTask.applyToAllTasks">Apply these rules to every task</Ui> | The current rules apply to every task. |
| <Ui i18n="modal.confirmTask.restoreDefaults">Factory settings</Ui> | Restores the task's default rules. |

## On a portion of text {#range}

Select a passage in a row, then right-click → <Ui i18n="common.aiTasks">AI tasks</Ui>. Only this passage goes out, in this language, and the response comes back in its place (<Ui i18n="modal.confirmTask.range">Range 9 to 34</Ui>).

## Queue {#queue}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="translate-with-llm/running" alt="Keys tree: the translated key and its folders marked in yellow" />
</template>

<ShotLegend for="translate-with-llm/running">

1. The key in progress, locked until the verdict.
2. Its folders carry the same mark, even when collapsed.

</ShotLegend>

</SideBySide>

Tasks go out one at a time, in order. See [Pending changes](/en/translation/pending-changes).

## Proposal {#compare}

<DocShot id="translate-with-llm/compare" alt="Japanese row: the English source on the left, the proposed translation on the right" />

<ShotLegend for="translate-with-llm/compare">

1. The source. Its chevrons go back to the earlier proposals.
2. The proposal, with the added and removed words.
3. An instruction, then <Ui i18n="panel.dialogEditor.taskRetry">Retry</Ui>: the same task goes out again with this clarification.
4. The duration and the tokens of the request: input, output, cache, total.
5. <Ui i18n="common.refuse">Refuse</Ui>, <Ui i18n="common.accept">Accept</Ui>.

</ShotLegend>

A click on a change discards it before you accept the rest.

## Details {#good-to-know}

- The provider is chosen in [LLM providers](/en/ai/llm-providers). Without an API key, the default LLM answers in a web window.
- A returned proposal remains after the project is closed.
- Approved translations are excluded by <Ui i18n="modal.confirmTask.rule.skipApprovedOutput">Skip approved translations</Ui>.
- <Ui i18n="appSettings.aiFeaturesHidden">Hide AI</Ui>, in the app settings, removes these menus.

## Related pages {#related}

<PageCards pages="translation/pending-changes ai/llm-tasks ai/llm-providers translation/translation-status writing/keys-tree" />
