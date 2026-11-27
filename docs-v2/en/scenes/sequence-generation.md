---
title: "Scene generation"
description: "Sequence request written by an LLM or an MCP agent, reviewed in difference mode before acceptance."
outline: [2, 3]
verified: "2.9.1"
---

# Scene generation

An LLM or an MCP agent proposes blocks, and the scene switches to difference mode. Nothing is kept without a click on <Ui i18n="common.accept">Accept</Ui>.

<Ui i18n="panel.blueprints.actionAi">Generate with AI</Ui>, in the canvas action column, opens the request. The model used is the default LLM for texts; without an LLM, the request waits for an MCP agent. The scene stays locked during the session.

## Request {#window}

<DocShot id="sequence-generation/window" alt="Generate a sequence window: scope, directive, outcomes, guardrails and settings" />

<ShotLegend for="sequence-generation/window">

1. The scope: <Ui i18n="sequence.window.scopeExtendTitle">Extend</Ui>, <Ui i18n="sequence.window.scopeRewriteTitle">Rewrite the texts</Ui>, <Ui i18n="sequence.window.scopeReplaceTitle">Replace everything</Ui>, which proposes to delete every block.
2. <Ui i18n="sequence.window.directive">Directive</Ui>: what the sequence must tell. <kbd>↑</kbd> recalls the previous directives.
3. <Ui i18n="sequence.window.issues">Outcomes</Ui> and <Ui i18n="sequence.window.guardrails">Guardrails</Ui>: what the scene must reach, and what the text must never reveal.
4. <Ui i18n="sequence.window.sectionPath">Path</Ui>: <Ui i18n="sequence.window.anchor">Starting block</Ui>, <Ui i18n="sequence.window.blocksRange">Blocks</Ui>, <Ui i18n="sequence.window.wordsRange">Words per line</Ui>. A bound at `0` is free.
5. The tones. A click adds a tone then raises its intensity, over three steps; a right-click removes it.
6. <Ui i18n="sequence.window.kinds">Allowed blocks</Ui> in the proposal.
7. <Ui i18n="sequence.window.shuffle">Random</Ui> draws settings, <Ui i18n="common.clear">Clear</Ui> resets them, <Ui i18n="sequence.window.generate">Generate</Ui> opens the session.

</ShotLegend>

The <Ui i18n="sequence.window.sectionContext">Context</Ui> section sets the <Ui i18n="sequence.window.cast">Cast</Ui>, the characters <Ui i18n="sequence.window.cited">Mentioned only</Ui> and the <Ui i18n="sequence.window.variables">Game data</Ui>.

## Difference mode {#diff}

<DocShot id="sequence-generation/diff" alt="Scene in difference mode: an added block outlined in green, the others dimmed, and the generation HUD" />

<ShotLegend for="sequence-generation/diff">

1. The HUD: elapsed time, number of passes, and the count of added, modified and deleted blocks.
2. <Ui i18n="sequence.hud.retry">Retry</Ui>: a comment, and the proposal starts again from the current scene.
3. <Ui i18n="common.refuse">Refuse</Ui>: the scene returns exactly to its previous state.
4. <Ui i18n="common.accept">Accept</Ui>: the proposal becomes the scene, in a single undo step.

</ShotLegend>

| Border | State |
|---|---|
| Green | Added block |
| Yellow | Modified block: text, cast, properties, options or cases |
| Red, as a ghost | Deleted block |
| Dimmed | Unchanged block |

A proposed block can be moved but not edited. Before retrying, a double-click marks the blocks to rework.

## Failure {#failed}

The HUD shows the reason, then <Ui i18n="sequence.hud.resume">Resume</Ui>, <Ui i18n="sequence.hud.acceptPartial">Accept what is there</Ui>, <Ui i18n="common.refuse">Refuse</Ui>. <Ui i18n="sequence.hud.transcript">See what was sent to the model</Ui> shows the exact request.

## MCP agent {#agent}

An MCP agent can take the role of the LLM: it reads the request and sends its blocks in passes. Meanwhile, the HUD shows <Ui i18n="sequence.hud.waitingForAgent">Waiting for your agent</Ui>. It can also open the session itself ([MCP](/en/ai/mcp)).

## Related pages {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader ai/llm-providers ai/mcp writing/variables" />
