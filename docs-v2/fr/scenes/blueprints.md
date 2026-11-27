---
title: "Blueprints"
description: "Scène en blocs reliés : types de blocs, gestes du canevas, rangements automatiques."
outline: [2, 3]
verified: "2.9.1"
---

# Blueprints

Une scène est un graphe de blocs reliés par des connexions. Chaque scène est un dossier de `__blueprints__`, et chaque bloc une clé (`DIALOG-001`).

## Écran {#window}

La disposition <Ui i18n="layouts.factoryBlueprint" en="BLUEPRINT">BLUEPRINT</Ui> réunit tout ce qu'il faut pour construire une scène.

<DocShot id="blueprints/window" alt="Disposition BLUEPRINT : arborescence des scènes, canevas, propriétés et éditeur de dialogue" />

<ShotLegend for="blueprints/window">

1. Les scènes du projet et leurs blocs.
2. La colonne d'actions : <Ui i18n="panel.blueprints.actionTemplate" en="Create from a block template">Créer à partir d'un gabarit de bloc</Ui>, <Ui i18n="common.undo" en="Undo">Annuler</Ui>, <Ui i18n="common.redo" en="Redo">Rétablir</Ui>, <Ui i18n="panel.blueprints.actionAi" en="Generate with AI">Générer avec l'IA</Ui>, <Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">Ouvrir le lecteur</Ui>.
3. Le nombre de blocs de la scène, par type.
4. L'aide-mémoire des raccourcis, selon la sélection. <kbd>H</kbd> le masque.
5. <Ui i18n="panel.blueprints.settingsTitle" en="Graph settings">Réglages du graphe</Ui> : grille, aimantation, inertie, connexions, minicarte, export en image.
6. <Ui i18n="panel.blueprints.layoutsTitle" en="Auto layouts">Rangements automatiques</Ui> de la scène.
7. Les propriétés et le texte du bloc sélectionné, dans toutes les langues.

</ShotLegend>

## Blocs {#blocks}

<DocShot id="blueprints/scene" alt="Scène de cinq blocs : une réplique, un choix à deux options, deux réponses et une note" />

| Touche | Type | Contenu | Sorties |
|---|---|---|---|
| <kbd>D</kbd> | <Ui i18n="panel.blueprints.kindDialog" en="Dialogue">Dialogue</Ui> | Une réplique traduite et le personnage qui la dit | Une |
| <kbd>C</kbd> | <Ui i18n="panel.blueprints.kindChoice" en="Choice">Choix</Ui> | Les options du joueur, chacune traduite | Une par option |
| <kbd>B</kbd> | <Ui i18n="panel.blueprints.kindCondition" en="Condition">Condition</Ui> | Des cas testés dans l'ordre : le premier vrai gagne | Une par cas + défaut |
| <kbd>R</kbd> | <Ui i18n="panel.blueprints.kindRouter" en="Router">Router</Ui> | Des cas tous testés : chaque cas vrai lance sa piste | Une par cas + `then`, `catch` |
| <kbd>A</kbd> | <Ui i18n="panel.blueprints.kindAction" en="Action">Action</Ui> | Des appels de fonctions du moteur du jeu | `then`, `catch` |
| <kbd>N</kbd> | <Ui i18n="panel.blueprints.kindNote" en="Note">Note</Ui> | Un texte pour l'équipe, jamais exporté | Aucune |

- Avec un bloc sélectionné, le nouveau bloc est relié à sa sortie active. Sans sélection, il apparaît libre au centre de la vue.
- Le numéro d'un bloc supprimé n'est jamais réutilisé.
- Renommer une scène renomme les clés de ses blocs.
- Les répliques apparaissent estompées dans l'arbre des clés : elles s'y traduisent, mais se créent et se suppriment depuis le canevas.

## Gestes {#gestures}

| Geste | Effet |
|---|---|
| Molette | Zoome autour du curseur |
| Bouton droit ou milieu, glissé | Déplace la vue |
| Clic droit | Ouvre le menu de l'objet survolé |
| Glisser depuis une sortie | Tire une connexion, à relâcher sur un bloc |
| Glisser un bloc | Déplace la sélection, avec aimantation et guides |
| Double-clic | Écrit dans la réplique ou l'option survolée |
| <kbd>F</kbd> | <Ui i18n="panel.blueprints.fit" en="Fit to content">Cadrer sur le contenu</Ui> |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> · <kbd>Échap</kbd> · <kbd>Suppr</kbd> | Tout sélectionner · désélectionner · supprimer |
| <kbd>↑</kbd> <kbd>↓</kbd> | <Ui i18n="panel.blueprints.hintPort" en="Active exit">Sortie active</Ui> du bloc sélectionné |
| <kbd>←</kbd> <kbd>→</kbd> | <Ui i18n="panel.blueprints.hintFollow" en="Follow the wires">Suivre les fils</Ui> d'un bloc à l'autre |
| <kbd>Ctrl</kbd> + flèche | <Ui i18n="panel.blueprints.hintNudge" en="Move the block">Déplacer le bloc</Ui> |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | Annule, dans la scène ouverte seulement |

## Menu du canevas {#menu}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="blueprints/menu" alt="Menu du clic droit sur le vide du canevas, sous-menu Nouveau ouvert" />
</template>

<ShotLegend for="blueprints/menu">

1. <Ui i18n="panel.blueprints.newBlock" en="New">Nouveau</Ui> : crée un bloc sous le curseur.
2. Les six types de blocs, avec leur lettre.

</ShotLegend>

Le même menu bascule <Ui i18n="panel.blueprints.snap" en="Snap to grid">Aimanter à la grille</Ui>, <Ui i18n="panel.blueprints.settingsMinimap" en="Minimap">Minicarte</Ui>, <Ui i18n="panel.blueprints.settingsMainTrack" en="Main track number">Numéro de la piste principale</Ui>, <Ui i18n="common.shortcuts" en="Shortcuts">Raccourcis</Ui>.

</SideBySide>

## Rangements automatiques {#layouts}

<SideBySide media="left" width="60px">
<template #media>
<DocShot id="blueprints/layouts" alt="Colonne des rangements automatiques" />
</template>

| Rangement | Effet |
|---|---|
| <Ui i18n="panel.blueprints.layoutFlow" en="Flow">Flux</Ui> | Range en colonnes de profondeur, avec le moins de croisements |
| <Ui i18n="panel.blueprints.layoutTree" en="Tree">Arbre</Ui> | Réserve une bande par branche |
| <Ui i18n="panel.blueprints.layoutLanes" en="Lanes">Couloirs</Ui> | Met chaque personnage sur sa ligne |
| <Ui i18n="common.grid" en="Grid">Grille</Ui> | Range par nom, sans regarder les connexions |
| <Ui i18n="panel.blueprints.layoutCompact" en="Compact">Tassement</Ui> | Garde l'agencement et retire les vides |
| <Ui i18n="panel.blueprints.spaceIn" en="Tighten">Resserrer</Ui>, <Ui i18n="panel.blueprints.spaceOut" en="Spread out">Écarter</Ui> | Change toutes les distances d'un cran |

</SideBySide>

Un bloc verrouillé ne bouge jamais : les autres se rangent autour.

## Pages liées {#related}

<PageCards pages="scenes/blueprint-reader scenes/sequence-generation scenes/graph-export writing/variables writing/dialog-editor" />
