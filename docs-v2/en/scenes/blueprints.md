---
title: "Blueprints"
description: "A scene made of connected blocks: block types, canvas actions, auto layouts."
outline: [2, 3]
verified: "2.9.1"
---

# Blueprints

A scene is a graph of blocks linked by connections. Each scene is a folder of `__blueprints__`, and each block a key (`DIALOG-001`).

## Screen {#window}

The <Ui i18n="layouts.factoryBlueprint">BLUEPRINT</Ui> layout gathers everything needed to build a scene.

<DocShot id="blueprints/window" alt="BLUEPRINT layout: scene tree, canvas, properties and dialog editor" />

<ShotLegend for="blueprints/window">

1. The project's scenes and their blocks.
2. The action column: <Ui i18n="panel.blueprints.actionTemplate">Create from a block template</Ui>, <Ui i18n="common.undo">Undo</Ui>, <Ui i18n="common.redo">Redo</Ui>, <Ui i18n="panel.blueprints.actionAi">Generate with AI</Ui>, <Ui i18n="panel.blueprints.actionOpenReader">Open the reader</Ui>.
3. The number of blocks in the scene, by type.
4. The shortcut reminder, depending on the selection. <kbd>H</kbd> hides it.
5. <Ui i18n="panel.blueprints.settingsTitle">Graph settings</Ui>: grid, snapping, inertia, connections, minimap, export as an image.
6. <Ui i18n="panel.blueprints.layoutsTitle">Auto layouts</Ui> of the scene.
7. The properties and the text of the selected block, in every language.

</ShotLegend>

## Blocks {#blocks}

<DocShot id="blueprints/scene" alt="Scene of five blocks: a line, a choice with two options, two replies and a note" />

| Key | Type | Content | Exits |
|---|---|---|---|
| <kbd>D</kbd> | <Ui i18n="panel.blueprints.kindDialog">Dialogue</Ui> | A translated line and the character who says it | One |
| <kbd>C</kbd> | <Ui i18n="panel.blueprints.kindChoice">Choice</Ui> | The player's options, each one translated | One per option |
| <kbd>B</kbd> | <Ui i18n="panel.blueprints.kindCondition">Condition</Ui> | Cases tested in order: the first true one wins | One per case + default |
| <kbd>R</kbd> | <Ui i18n="panel.blueprints.kindRouter">Router</Ui> | Cases all tested: each true case starts its track | One per case + `then`, `catch` |
| <kbd>A</kbd> | <Ui i18n="panel.blueprints.kindAction">Action</Ui> | Calls to functions of the game engine | `then`, `catch` |
| <kbd>N</kbd> | <Ui i18n="panel.blueprints.kindNote">Note</Ui> | A text for the team, never exported | None |

- With a block selected, the new block is connected to its active exit. Without a selection, it appears unconnected in the center of the view.
- The number of a deleted block is never reused.
- Renaming a scene renames the keys of its blocks.
- Lines appear dimmed in the keys tree: they are translated there, but created and deleted from the canvas.

## Controls {#gestures}

| Input | Effect |
|---|---|
| Mouse wheel | Zooms around the cursor |
| Right or middle button, dragged | Pans the view |
| Right-click | Opens the menu of the hovered object |
| Drag from an exit | Draws a connection, to release on a block |
| Drag a block | Moves the selection, with snapping and guides |
| Double-click | Starts editing the hovered line or option |
| <kbd>F</kbd> | <Ui i18n="panel.blueprints.fit">Fit to content</Ui> |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> · <kbd>Esc</kbd> · <kbd>Del</kbd> | Select all · deselect · delete |
| <kbd>↑</kbd> <kbd>↓</kbd> | <Ui i18n="panel.blueprints.hintPort">Active exit</Ui> of the selected block |
| <kbd>←</kbd> <kbd>→</kbd> | <Ui i18n="panel.blueprints.hintFollow">Follow the wires</Ui> from one block to the next |
| <kbd>Ctrl</kbd> + arrow | <Ui i18n="panel.blueprints.hintNudge">Move the block</Ui> |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | Undoes, in the open scene only |

## Canvas menu {#menu}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="blueprints/menu" alt="Right-click menu on the empty canvas, New submenu open" />
</template>

<ShotLegend for="blueprints/menu">

1. <Ui i18n="panel.blueprints.newBlock">New</Ui>: creates a block under the cursor.
2. The six block types, with their letter.

</ShotLegend>

The same menu toggles <Ui i18n="panel.blueprints.snap">Snap to grid</Ui>, <Ui i18n="panel.blueprints.settingsMinimap">Minimap</Ui>, <Ui i18n="panel.blueprints.settingsMainTrack">Main track number</Ui>, <Ui i18n="common.shortcuts">Shortcuts</Ui>.

</SideBySide>

## Auto layouts {#layouts}

<SideBySide media="left" width="60px">
<template #media>
<DocShot id="blueprints/layouts" alt="Auto layouts column" />
</template>

| Layout | Effect |
|---|---|
| <Ui i18n="panel.blueprints.layoutFlow">Flow</Ui> | Arranges in depth columns, with the fewest crossings |
| <Ui i18n="panel.blueprints.layoutTree">Tree</Ui> | Reserves a band per branch |
| <Ui i18n="panel.blueprints.layoutLanes">Lanes</Ui> | Puts each character on its own row |
| <Ui i18n="common.grid">Grid</Ui> | Arranges by name, ignoring the connections |
| <Ui i18n="panel.blueprints.layoutCompact">Compact</Ui> | Keeps the arrangement and removes the gaps |
| <Ui i18n="panel.blueprints.spaceIn">Tighten</Ui>, <Ui i18n="panel.blueprints.spaceOut">Spread out</Ui> | Changes all distances by one step |

</SideBySide>

A locked block never moves: the others are arranged around it.

## Related pages {#related}

<PageCards pages="scenes/blueprint-reader scenes/sequence-generation scenes/graph-export writing/variables writing/dialog-editor" />
