---
title: "Unity"
description: "Unity Localization (CSV, XLIFF), scenes and C# interface, links from the Unity editor."
outline: [2, 3]
verified: "2.9.1"
---

# Unity

LSDE reads and writes the files of the [Unity Localization](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/index.html) package. A Unity table corresponds to a namespace.

## Language files {#localization}

| Variant | Files | Details |
|---|---|---|
| `Unity [CSV]` | One per table, languages in columns | Written with BOM and CRLF. The `Id` column is kept in the key's properties |
| `Unity [XLIFF 2.0]` | One per language | The `id` attribute is kept |
| `Unity [XLIFF 1.2]` | One per language | The version most translation agencies read |

The entry number is kept: a renamed key remains the same entry in Unity. Settings: [Localization](/en/translation/localization).

## Scenes {#scenes}

Scenes go out as `lsde-blueprints` JSON, with a C# interface that holds one constant per scene. The LSDEDE runtime for C# plays them in the game. See [Scene export](/en/scenes/graph-export), [LSDEDE runtime](/en/integration/runtime).

## Links {#deep-links}

`Application.OpenURL("lsde://scene/" + sceneId)` opens the scene in LSDE; `lsde://play/…` starts the reader. Complete utility: [lsde:// links](/en/integration/deep-links).

## Voices {#voices}

The selected takes go out as audio files, with their `.lipsync.json` when the lip sync is computed. See [Voice acting](/en/voice/voices).

## Related pages {#related}

<PageCards pages="translation/localization scenes/graph-export integration/runtime integration/deep-links voice/voices" />
