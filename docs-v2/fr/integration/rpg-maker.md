---
title: "RPG Maker"
description: "RPG Maker MZ et MV : textes des données du jeu, ou fichiers de traduction du plugin i18n de LEPASOFT."
outline: [2, 3]
verified: "2.9.1"
---

# RPG Maker

LSDE traduit les jeux RPG Maker MZ et MV. VX Ace et les versions antérieures ne sont pas pris en charge : leurs données ne sont pas en JSON.

| Variante | Écrit |
|---|---|
| `MZ [I18N-LEPASOFT]` | Des fichiers dans `data/i18n/<langue>/` ; les données du jeu restent intactes |
| <Ui i18n="project.variant.rpgMakerMzGameData" en="MZ [GAME DATA]">MZ [DONNÉES DU JEU]</Ui>, <Ui i18n="project.variant.rpgMakerMvGameData" en="MV [GAME DATA]">MV [DONNÉES DU JEU]</Ui> | Les textes directement dans `data/` |

## Lu {#read}

L'import pointe sur le dossier du projet RPG Maker et en extrait :

- les cartes (`Map001.json`…), les troupes et les événements communs ;
- la base de données : héros, classes, compétences, objets, armes, armures, ennemis, états ;
- les termes de `System.json` ;
- sur MZ, le nom affiché au-dessus de la fenêtre de dialogue.

## Avec le plugin {#plugin}

`MZ [I18N-LEPASOFT]` écrit un dossier par langue, qui reprend l'arborescence des données réduite aux textes. La langue de référence n'est pas réécrite. Le plugin : [LSDE_i18n.js](https://raw.githubusercontent.com/jonlepage/LSDE-RMMZ-I18N/refs/heads/main/dist/LSDE_i18n.js), qui ajoute le choix de la langue dans le jeu.

Un réimport relit ensemble les données du jeu et les traductions.

## Sans plugin {#game-data}

Les textes sont réécrits à leur place dans `data/`, mise en page conservée. Le jeu porte alors une seule langue à la fois. Pour essayer sans toucher au jeu : <Ui i18n="common.exportAs" en="Export as…">Exporter sous…</Ui>.

## Pages liées {#related}

<PageCards pages="translation/localization getting-started/first-project translation/translate-with-llm translation/code-scan" />
