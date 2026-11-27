---
title: "LSDEDE runtime"
description: "Execution engine for the exported scenes, in TypeScript, C#, C++ or GDScript."
outline: [2, 3]
verified: "2.9.1"
---

# LSDEDE runtime

LSDEDE loads the `lsde-blueprints` JSON and walks the scene graph inside the game. The game displays; the runtime tells it what to display through callbacks. It exists in TypeScript, C#, C++ and GDScript, with no dependencies.

## Inputs {#input}

| File | Source |
|---|---|
| The scenes in JSON | [Scene export](/en/scenes/graph-export) |
| The typed interface | An exporter option |
| The texts per language | <Ui i18n="panel.projectSettings.exporterBpTextFiles">Write texts separately</Ui> |

Conditions and actions call functions that the game provides to the runtime.

## Roles {#roles}

| | Role |
|---|---|
| LSDE | Writes the graph and replays it without the game ([Scene reader](/en/scenes/blueprint-reader)) |
| Runtime | Walks the same graph inside the game, with the real values |
| Game | Displays the dialogue box, the choices, the portrait and the voice |

## Resources {#resources}

- [Runtime documentation](https://jonlepage.github.io/LS-Dialog-Editor-Engine/)
- [Full guide for an LLM](https://jonlepage.github.io/LS-Dialog-Editor-Engine/llm-full-guide.txt)
- [TypeScript demo](https://jonlepage.github.io/LSDEDE-DEMO-TS/)
- [Unity demo](https://jonlepage.github.io/LSDEDE-runtime/)

## Related pages {#related}

<PageCards pages="scenes/graph-export scenes/blueprints scenes/blueprint-reader integration/unity integration/godot" />
