---
title: "Godot"
description: "CSV de traduction de Godot, scènes et interface GDScript, liens depuis l'éditeur Godot."
outline: [2, 3]
verified: "2.9.1"
---

# Godot

La variante `Godot [CSV]` écrit un fichier `<espace>.csv` par espace de noms : une ligne par clé, une colonne par langue. Godot le charge par `TranslationServer`, et le jeu lit une clé avec `tr()`. [Format Godot](https://docs.godotengine.org/en/stable/tutorials/i18n/internationalizing_games.html).

## Fichiers de langue {#localization}

- La ligne `?pluralrule` est ignorée à l'import.
- Les colonnes `?context` et `?plural` ne sont pas écrites : un pluriel part en clés distinctes (`pommes_one`, `pommes_other`), une ligne chacune. Voir [Contextes](/fr/writing/contexts).
- L'import et l'export se règlent dans [Localisation](/fr/translation/localization).

## Scènes {#scenes}

Les scènes partent en JSON `lsde-blueprints`, avec une interface GDScript qui porte une constante par scène. Le runtime LSDEDE pour GDScript les joue dans le jeu. Voir [Export des scènes](/fr/scenes/graph-export), [Runtime LSDEDE](/fr/integration/runtime).

## Liens {#deep-links}

```gdscript
OS.shell_open("lsde://scene/" + scene_id)
```

Les autres actions sont dans [Liens lsde://](/fr/integration/deep-links).

## Pages liées {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
