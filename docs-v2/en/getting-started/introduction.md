---
title: "Introduction"
description: "LSDE: a desktop editor for a game's translation keys, dialogue, scenes and voice acting."
outline: [2, 3]
verified: "2.9.1"
---

# Introduction

LSDE is a desktop editor for a game's text: translation keys, dialogue, branching scenes and voice acting. It reads and writes the files the game engine uses.

- A project fits in a single `.lsde` file, which you can put under version control.
- LLMs work with your own API keys.
- LSDE runs on Windows.

<DocShot id="blueprints/scene" alt="A scene on the canvas: a line, a choice with two options, two replies and a note" />

## Features {#scope}

| Feature | Pages |
|---|---|
| Keys and lines | [Keys tree](/en/writing/keys-tree), [Dialog editor](/en/writing/dialog-editor) |
| Characters, items, places | [Cards](/en/writing/variables) |
| Plurals, genders, variants | [Contexts](/en/writing/contexts) |
| Branching scenes | [Blueprints](/en/scenes/blueprints), [Scene reader](/en/scenes/blueprint-reader) |
| Game files | [Localization](/en/translation/localization), [Scene export](/en/scenes/graph-export) |
| Translation and approval | [LLM translation](/en/translation/translate-with-llm), [Approval](/en/translation/translation-status) |
| Voice acting | [Voice acting](/en/voice/voices), [Lip sync](/en/voice/lipsync) |
| Control by an agent | [MCP](/en/ai/mcp) |

## Getting started {#next}

<PageCards pages="getting-started/installation getting-started/first-project getting-started/workspace writing/keys-tree" />
