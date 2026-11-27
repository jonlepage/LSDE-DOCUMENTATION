---
title: "Summaries"
description: "Short version of a text or a scene, written by the active LLM, marked outdated when the text changes."
outline: [2, 3]
verified: "2.9.1"
---

# Summaries

The summary is the short version of a long text, stored in the <Ui i18n="metaField.summary">Summary</Ui> property. The active LLM writes it in one click, without going through pending changes; you can also correct it by hand.

## In the editor {#editor}

<DocShot id="key-summary/editor" alt="Editor block with its summary under the header" />

<ShotLegend for="key-summary/editor">

1. <Ui i18n="panel.dialogEditor.summarize">Summarise this text into the key properties</Ui>, then <Ui i18n="panel.dialogEditor.summaryRedo">Redo the summary</Ui>.
2. The summary, under the block header.

</ShotLegend>

The button does not appear below 30 characters of text, nor when no LLM is available.

| Button | State |
|---|---|
| Animated bars | The summary is in progress. |
| Muted | The summary matches the current text. |
| Amber, triangle | The text has changed since the summary. A click redoes it. |
| Red | The last request failed; nothing was written. |

## Folder {#folder}

<DocShot id="key-summary/folder" alt="Summary field of a folder in the Properties panel, in editing" />

<ShotLegend for="key-summary/folder">

1. <Ui i18n="panel.properties.summaryRun">Summarise</Ui>: the active LLM summarizes the key or the folder.
2. <Ui i18n="panel.properties.summaryClear">Clear the summary</Ui>.

</ShotLegend>

On a folder, the LLM receives the texts of all its descendants, in tree order. This is how you get the summary of a scene.

## Rules {#source}

- Only the main language text is sent to the LLM.
- The summary is at most 30% of the text's words, and at least 8 words.
- An empty response, or one identical to the text, is refused.
- A summary is outdated only if the text changes meaning: case, punctuation and spaces do not count.
- A summary written by hand or by an MCP agent is considered up to date.
- A [custom task](/en/ai/llm-tasks) can receive the summary as context.
- The strip can be hidden in the app settings: <Ui i18n="appSettings.summariesInBlocks">Summaries under block headers</Ui>.

## Related pages {#related}

<PageCards pages="writing/properties writing/dialog-editor ai/llm-providers ai/llm-tasks settings/app-settings" />
