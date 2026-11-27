---
title: "LLM tasks"
description: "Shipped tasks, system message, a project's custom tasks and attached context."
outline: [2, 3]
verified: "2.9.1"
---

# LLM tasks

A task is an instruction sent to the LLM with a game text; the response comes back as a proposal. The text shown on screen is exactly the one that goes out.

## Shipped tasks {#built-in}

| Task | Effect |
|---|---|
| <Ui i18n="task.translate">Translate</Ui> | Writes the row's language from the main language |
| <Ui i18n="task.correct">Correct</Ui> | Fixes spelling, grammar and punctuation |
| <Ui i18n="task.rewrite">Rewrite</Ui> | Keeps the meaning, changes the wording |
| <Ui i18n="task.lengthen">Lengthen</Ui> · <Ui i18n="task.shorten">Shorten</Ui> | Expands or tightens the text, by a chosen proportion |
| <Ui i18n="task.continue">Continue</Ui> | Takes up the existing text and extends it |
| <Ui i18n="task.fill">Fill in</Ui> | Writes the text the key path designates |
| <Ui i18n="task.compose">Compose</Ui> | Writes the text from what the project contains |
| <Ui i18n="task.annotate">Annotate</Ui> | Writes the line's note, where there is none |

Two tasks have their own button: the [summaries](/en/writing/key-summary), <Ui i18n="task.improveSpeech">Improve for TTS</Ui> ([Voice acting](/en/voice/voices)).

## Settings {#settings}

<Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="common.aiTasks">AI tasks</Ui>. These settings apply to every project.

<DocShot id="llm-tasks/built-in" alt="AI tasks screen: system message, list of tasks, Translate instruction expanded" />

<ShotLegend for="llm-tasks/built-in">

1. <Ui i18n="panel.appSettings.rulesTitle">System message</Ui>: the rules sent with every task.
2. The task's instruction, editable, with its number of words and tokens.
3. <Ui i18n="panel.appSettings.taskCopyRequest">Copy request</Ui> copies the full call, system message included.
4. <Ui i18n="common.reset">Reset</Ui> restores the shipped instruction. A triangle marks a modified instruction.
5. <Ui i18n="panel.appSettings.taskEnabled">Offer this task</Ui>: unchecked, the task leaves the menus.

</ShotLegend>

The shipped instructions are in French; the model answers in the row's language.

## Custom tasks {#custom}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="panel.projectSettings.sectionCustomTasks">Custom tasks</Ui> → <Ui i18n="common.aiTask">AI task</Ui>. They are saved in the `.lsde`.

<DocShot id="llm-tasks/custom" alt="A custom task: name, description, instruction with its tokens, attached context" />

<ShotLegend for="llm-tasks/custom">

1. The name shown in the menu, and the checkbox that enables the task.
2. <Ui i18n="panel.projectSettings.customTaskRowNote">What it does</Ui>: the task's tooltip in the menu.
3. <Ui i18n="panel.projectSettings.customTaskRowInstruction">Instruction</Ui>, with its tokens: `$key`, `$speaker`, `$sourceLang`, `$targetLang`, `$project`, `$note`.
4. <Ui i18n="panel.projectSettings.customTaskRowContext">Attached context</Ui>: what goes out with the text, and the token estimate.

</ShotLegend>

| Context | Weight |
|---|---|
| <Ui i18n="customTask.contextKeyPath">The key path</Ui>, <Ui i18n="customTask.contextMarkers">The text markers</Ui> | light |
| <Ui i18n="customTask.contextKeyProperties">The key properties</Ui>, <Ui i18n="customTask.contextSpeakerCard">The speaker's card</Ui>, <Ui i18n="customTask.contextKeySummary">The key summary</Ui> | medium |
| <Ui i18n="customTask.contextOtherLocales">The other languages</Ui>, <Ui i18n="customTask.contextSiblingTexts">The neighbouring texts</Ui> | heavy |
| <Ui i18n="customTask.contextProjectKeyPaths">The project key paths</Ui>, <Ui i18n="customTask.contextAllCards">Every card</Ui> | very heavy |

- A context the project cannot provide (no character, no summary) is left out.
- A task without a name or an instruction appears in no menu; a triangle flags it on its card.

## Related pages {#related}

<PageCards pages="translation/translate-with-llm translation/pending-changes ai/llm-providers writing/key-summary voice/voices" />
