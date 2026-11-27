---
title: "Scene reader"
description: "Play a scene like the game: dialogue box, choices, runtime properties, log."
outline: [2, 3]
verified: "2.9.1"
---

# Scene reader

The reader replays the open scene as the game engine would. It never writes to the project.

<Ui i18n="panel.blueprints.actionOpenReader">Open the reader</Ui>, in the canvas action column, opens it. Playback starts from the selected block, otherwise from the scene's starting point (the star).

## Line {#line}

<DocShot id="blueprint-reader/line" alt="Scene reader: a line shown with the character's face and name, and the log below" />

<ShotLegend for="blueprint-reader/line">

1. Play and stop. <Ui i18n="panel.blueprintReader.pause">Pause</Ui> is right next to them.
2. <Ui i18n="panel.blueprintReader.back">Back to the previous line</Ui>.
3. <Ui i18n="panel.blueprintReader.music">Load background music</Ui>. It does not enter the project.
4. <Ui i18n="panel.blueprintReader.auto">Auto-advance</Ui>: moves to the next block without waiting for the click, except on a `waitInput` block.
5. <Ui i18n="panel.blueprintReader.natives">Native props</Ui>: applies `delay`, `timeout`, `waitInput`, `isAsync`, `debug` and `waitForBlocks`. Unchecked, playback advances step by step.
6. <Ui i18n="panel.blueprintReader.speed">Reading speed, in characters per second</Ui>.
7. <Ui i18n="panel.blueprintReader.language">Language played, in the reader only</Ui>.
8. The scene variables: the game state that conditions and routers read.
9. The dialogue box: face, character name and line.
10. The log: one row per block passed through, with the elapsed time. A click leads to the block on the canvas.

</ShotLegend>

| Input | Effect |
|---|---|
| Click while the line is being displayed | Shows the whole line at once |
| Click on a complete line | Continues to the next block |
| Right-click | Goes back to the previous line |

## Choice {#choice}

<DocShot id="blueprint-reader/choice" alt="Scene reader on a choice block: two options offered to the player" />

<ShotLegend for="blueprint-reader/choice">

1. An option, in the played language. A click takes its exit.
2. The other option.
3. The current choice block, in the log.

</ShotLegend>

## End and voice {#good-to-know}

- On a block with no connected exit, playback stops: <Ui i18n="panel.blueprintReader.hintEnd">No wired exit: the run stops here.</Ui>
- A scene without a starting point does not start: mark a block as the entry on the canvas.
- A voiced line plays its take; the face moves if the take has a [lip sync](/en/voice/lipsync). Without a take: <Ui i18n="panel.blueprintReader.voiceMissing">No voice in fr</Ui>.

## Related pages {#related}

<PageCards pages="scenes/blueprints scenes/graph-export voice/voices voice/lipsync" />
