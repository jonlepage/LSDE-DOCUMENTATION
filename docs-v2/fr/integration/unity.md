---
title: "Unity"
description: "Unity Localization (CSV, XLIFF), scènes et interface C#, liens depuis l'éditeur Unity."
outline: [2, 3]
verified: "2.9.1"
---

# Unity

LSDE lit et écrit les fichiers du paquet [Unity Localization](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/index.html). Une table Unity correspond à un espace de noms.

## Fichiers de langue {#localization}

| Variante | Fichiers | Détails |
|---|---|---|
| `Unity [CSV]` | Un par table, langues en colonnes | Écrit avec BOM et CRLF. La colonne `Id` est gardée dans les propriétés de la clé |
| `Unity [XLIFF 2.0]` | Un par langue | L'attribut `id` est gardé |
| `Unity [XLIFF 1.2]` | Un par langue | La version que lisent la plupart des agences de traduction |

Le numéro d'entrée est conservé : une clé renommée reste la même entrée dans Unity. Réglages : [Localisation](/fr/translation/localization).

## Scènes {#scenes}

Les scènes partent en JSON `lsde-blueprints`, avec une interface C# qui porte une constante par scène. Le runtime LSDEDE pour C# les joue dans le jeu. Voir [Export des scènes](/fr/scenes/graph-export), [Runtime LSDEDE](/fr/integration/runtime).

## Liens {#deep-links}

`Application.OpenURL("lsde://scene/" + sceneId)` ouvre la scène dans LSDE ; `lsde://play/…` lance le lecteur. Utilitaire complet : [Liens lsde://](/fr/integration/deep-links).

## Voix {#voices}

Les prises retenues partent en fichiers audio, avec leur `.lipsync.json` quand la synchronisation est calculée. Voir [Doublage](/fr/voice/voices).

## Pages liées {#related}

<PageCards pages="translation/localization scenes/graph-export integration/runtime integration/deep-links voice/voices" />
