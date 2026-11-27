---
title: "Assistant"
description: "Questions about LSDE to an LLM that reads the embedded documentation: chapters, project context, model."
outline: [2, 3]
verified: "2.9.1"
---

# Assistant

The Assistant answers questions about the software from the embedded documentation. It never modifies the project. It opens with <Ui i18n="common.help">Help</Ui> → <Ui i18n="panel.assistant.title">Assistant</Ui>.

## Home {#home}

<DocShot id="assistant/home" alt="Assistant window: suggestions, previous conversations, question field" />

<ShotLegend for="assistant/home">

1. <Ui i18n="assistant.suggestionsTitle">Start here</Ui>: questions ready to send.
2. <Ui i18n="assistant.addChapterLabel">Chapters</Ui> pins one of the chapters for the whole conversation; <Ui i18n="assistant.addProjectContextLabel">Project</Ui> attaches the project context.
3. The model that answers. A click changes it.
4. The estimate of the tokens that will go out.

</ShotLegend>

<kbd>Enter</kbd> sends the question; <kbd>Shift</kbd> + <kbd>Enter</kbd> starts a new line.

## Conversation {#conversation}

<DocShot id="assistant/conversation" alt="A question and its answer, with the attached chapters above the question" />

<ShotLegend for="assistant/conversation">

1. The attached chapters, chosen from the words of the question.
2. The answer.
3. The tokens of the exchange.

</ShotLegend>

Each question goes out with the documentation's table of contents, three chapters at most, and the pinned chapters.

## Project context {#project}

Nothing from the project goes out without a click on <Ui i18n="assistant.addProjectContextLabel">Project</Ui>.

| Context | Content |
|---|---|
| Names | The title, the languages, the keys tree, the cards, the dictionaries and the scenes |
| Descriptions | The main language text of the keys, their fields, the notes and the instructions of the cards |

These contexts go out again with each question of the conversation.

## Model {#responder}

| Choice | Effect |
|---|---|
| <Ui i18n="assistant.responderAuto">Same as tasks</Ui> | Follows the active provider for text. It is the default. |
| <Ui i18n="assistant.responderFreeOnly">Always the free service</Ui> | No billed call, even with a configured key. |
| Named provider | Questions go to this model, tasks to another one. |

Through the free service, tokens are not counted. See [LLM providers](/en/ai/llm-providers#fallback).

## Explain a message {#explain}

In the [event log](/en/settings/event-log), <Ui i18n="eventLog.explain">Ask the assistant what this message means</Ui> prepares a question about this message in the Assistant. Nothing is sent without you.

## Related pages {#related}

<PageCards pages="settings/event-log ai/llm-providers ai/mcp resources/faq getting-started/workspace" />
