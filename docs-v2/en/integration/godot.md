---
title: "Godot"
description: "Godot translation CSV, scenes and GDScript interface, links from the Godot editor."
outline: [2, 3]
verified: "2.9.1"
---

# Godot

The `Godot [CSV]` variant writes one `<namespace>.csv` file per namespace: one row per key, one column per language. Godot loads it through `TranslationServer`, and the game reads a key with `tr()`. [Godot format](https://docs.godotengine.org/en/stable/tutorials/i18n/internationalizing_games.html).

## Language files {#localization}

- The `?pluralrule` row is ignored on import.
- The `?context` and `?plural` columns are not written: a plural goes out as separate keys (`apples_one`, `apples_other`), one row each. See [Contexts](/en/writing/contexts).
- Import and export are set up in [Localization](/en/translation/localization).

## Scenes {#scenes}

Scenes go out as `lsde-blueprints` JSON, with a GDScript interface that holds one constant per scene. The LSDEDE runtime for GDScript plays them in the game. See [Scene export](/en/scenes/graph-export), [LSDEDE runtime](/en/integration/runtime).

## Links {#deep-links}

```gdscript
OS.shell_open("lsde://scene/" + scene_id)
```

The other actions are in [lsde:// links](/en/integration/deep-links).

## Related pages {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
