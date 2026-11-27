---
title: "Pending changes"
description: "Accept or refuse the proposals of LLMs, replacements and MCP agents, one by one or all at once."
outline: [2, 3]
verified: "2.9.1"
---

# Pending changes

An LLM response, a replacement or an MCP agent edit is not applied directly: it becomes a proposal on its row, locked until the verdict.

## On the row {#row}

<DocShot id="pending-changes/row" alt="Proposal on the Japanese row: starting text, proposed text, Refuse and Accept buttons" />

<ShotLegend for="pending-changes/row">

1. <Ui i18n="common.refuse">Refuse</Ui>: the row keeps its text.
2. <Ui i18n="common.accept">Accept</Ui>: the proposed text is written into the project.

</ShotLegend>

On the left, the starting text; on an empty row, the text of the source language. On the right, the proposal, word by word. A click on a change discards it before you accept the rest.

## Window footer {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="pending-changes/footer" alt="Pending changes counter in the window footer" />
</template>

<ShotLegend for="pending-changes/footer">

1. Accepts every pending change, as is.
2. Refuses every pending change, after confirmation.
3. The number of ready changes out of the total.

</ShotLegend>

</SideBySide>

- Accepting all at once writes each proposal in full, even the changes discarded by hand.
- The ✕ first cancels the unfinished tasks: <Ui i18n="status.tasksCancelUnfinished">Cancel the 3 running or failed task(s)</Ui>.
- A second click on the ✕ refuses what has come back.
- A proposal whose starting text has changed in the meantime is not written by the bulk acceptance.
- [Scene generation](/en/scenes/sequence-generation) has its own flow, on the canvas.

## Related pages {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/translate-with-llm ai/llm-tasks ai/mcp" />
