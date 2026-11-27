---
title: "Espace de travail"
description: "Panneaux, onglets, fenêtres détachées, dispositions enregistrées, menu Affichage."
outline: [2, 3]
verified: "2.9.1"
---

# Espace de travail

L'espace de travail est fait de panneaux rangés en cellules, chacun avec son onglet.

<DocShot id="workspace/window" alt="Fenêtre de LSDE, disposition ÉCRITURE" />

<ShotLegend for="workspace/window">

1. Les menus de l'application.
2. Le point signale des modifications non enregistrées.
3. Les dispositions enregistrées.
4. Les raccourcis de panneaux : un clic ouvre ou ferme le panneau.
5. Les onglets d'une cellule.
6. Le pied de fenêtre : compteurs, changements en attente, fournisseurs de LLM.

</ShotLegend>

## Panneaux {#panels}

- Un onglet glissé sur une autre barre d'onglets s'y empile.
- Les séparateurs redimensionnent les cellules.
- Fermer un panneau ne perd rien : son contenu est dans le projet.
- La liste complète des panneaux est dans Affichage → <Ui i18n="viewMenu.panels" en="Panels">Panneaux</Ui>.

<SideBySide media="right" width="220px">
<template #media>
<DocShot id="workspace/tab-bar" alt="Boutons au bout d'une barre d'onglets" />
</template>

Au survol, trois boutons au bout de la barre d'onglets :

<ShotLegend for="workspace/tab-bar">

1. <Ui i18n="dock.detachView" en="Detach view into a window">Détacher la vue dans une fenêtre</Ui>
2. <Ui i18n="dock.maximize" en="Maximize panel">Agrandir le panneau</Ui>
3. <Ui i18n="common.advancedActions" en="Advanced actions">Actions avancées</Ui>

</ShotLegend>
</SideBySide>

## Fenêtre détachée {#detach}

La sélection reste partagée avec la fenêtre principale.

| Bouton | Effet |
|---|---|
| <Ui i18n="dock.reattachView">Ramener la vue dans la disposition</Ui> | Le panneau retrouve sa place. |
| <Ui i18n="dock.detachedWindow.pinOnTop">Garder devant les autres fenêtres</Ui> | La fenêtre reste au premier plan. |
| La croix | Ferme le panneau. Rouvert, il revient dans sa fenêtre. |

Une fenêtre restée sur un écran débranché revient sur un écran visible au démarrage.

## Menu d'un panneau {#system-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/system-menu" alt="Menu des actions avancées d'un panneau" />
</template>

<Ui i18n="common.advancedActions">Actions avancées</Ui> liste les gestes du panneau, puis :

<ShotLegend for="workspace/system-menu">

1. Une question sur ce panneau, préparée dans l'[Assistance](/fr/ai/assistant) sans être envoyée.
2. <Ui i18n="feature.documentation" en="Documentation">Documentation</Ui>
3. <Ui i18n="viewMenu.panels" en="Panels">Panneaux</Ui>

</ShotLegend>

<Ui i18n="common.restoreDefaults" en="Restore defaults">Rétablir les valeurs par défaut</Ui> liste ce qui sera remis avant d'agir.

</SideBySide>

## Dispositions {#layouts}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="workspace/layouts-menu" alt="Menu des dispositions enregistrées" />
</template>

Chaque pastille rappelle une disposition. Quatre sont livrées : écriture, blueprint, voix, réglages. Une disposition inclut les fenêtres détachées.

<ShotLegend for="workspace/layouts-menu">

1. <Ui i18n="layouts.new" en="New layout">Nouvelle disposition</Ui> : enregistre l'agencement actuel sous un nom.
2. <Ui i18n="layouts.load" en="Load a layout">Charger une disposition</Ui>, la modifier ou la supprimer.
3. <Ui i18n="layouts.compact" en="Compact display">Affichage compact</Ui> : seul ce menu reste dans l'entête.
4. <Ui i18n="layouts.lockOrder" en="Lock the order">Verrouiller l'ordre</Ui> : les pastilles ne se déplacent plus à la souris.
5. <Ui i18n="viewMenu.restoreLayout" en="Restore the original layout">Rétablir la disposition d'origine</Ui> : remet les panneaux et les quatre dispositions livrées, après confirmation.

</ShotLegend>
</SideBySide>

## Menu Affichage {#view-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/view-menu" alt="Menu Affichage" />
</template>

<ShotLegend for="workspace/view-menu">

1. <Ui i18n="viewMenu.panels" en="Panels">Panneaux</Ui>
2. <Ui i18n="feature.zenMode" en="Focus mode">Mode concentré</Ui> : <Ui i18n="viewMenu.zenOff">Tout afficher</Ui>, <Ui i18n="viewMenu.zenPanels">Sans les entêtes de panneaux</Ui>, <Ui i18n="viewMenu.zenFull">Sans rien autour</Ui>. <kbd>F11</kbd> passe de l'un à l'autre.
3. <Ui i18n="common.theme" en="Theme">Thème</Ui>
4. <Ui i18n="viewMenu.layouts" en="Layouts">Dispositions</Ui>

</ShotLegend>
</SideBySide>

À la fermeture, LSDE retient la disposition, les fenêtres détachées et votre position dans le projet.

## Pages liées {#related}

<PageCards pages="getting-started/project-file settings/app-settings ai/assistant resources/shortcuts" />
