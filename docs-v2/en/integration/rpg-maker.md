---
title: "RPG Maker"
description: "RPG Maker MZ and MV: texts of the game data, or translation files of the LEPASOFT i18n plugin."
outline: [2, 3]
verified: "2.9.1"
---

# RPG Maker

LSDE translates RPG Maker MZ and MV games. VX Ace and earlier versions are not supported: their data is not in JSON.

| Variant | Writes |
|---|---|
| `MZ [I18N-LEPASOFT]` | Files in `data/i18n/<language>/`; the game data stays intact |
| <Ui i18n="project.variant.rpgMakerMzGameData">MZ [GAME DATA]</Ui>, <Ui i18n="project.variant.rpgMakerMvGameData">MV [GAME DATA]</Ui> | The texts directly in `data/` |

## Read {#read}

The import points to the RPG Maker project folder and extracts:

- the maps (`Map001.json`…), the troops and the common events;
- the database: actors, classes, skills, items, weapons, armors, enemies, states;
- the terms of `System.json`;
- on MZ, the name shown above the message window.

## With the plugin {#plugin}

`MZ [I18N-LEPASOFT]` writes one folder per language, which mirrors the data tree reduced to the texts. The main language is not rewritten. The plugin: [LSDE_i18n.js](https://raw.githubusercontent.com/jonlepage/LSDE-RMMZ-I18N/refs/heads/main/dist/LSDE_i18n.js), which adds the language choice in the game.

A new import reads the game data and the translations together.

## Without the plugin {#game-data}

The texts are rewritten in place in `data/`, with the layout kept. The game then carries a single language at a time. To try without touching the game: <Ui i18n="common.exportAs">Export as…</Ui>.

## Related pages {#related}

<PageCards pages="translation/localization getting-started/first-project translation/translate-with-llm translation/code-scan" />
