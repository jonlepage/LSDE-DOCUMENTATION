---
title: "Fiches"
description: "Personnages, objets et lieux du jeu : fiches, tags cités dans le texte, catégories et rôles."
outline: [2, 3]
verified: "2.10.0"
---

# Fiches

Une fiche décrit un personnage, un objet ou un lieu, cité dans le texte par un tag. Les fiches se gèrent dans <Ui i18n="panel.projectSettings.title" en="Project settings">Paramètres du projet</Ui> → <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">Variables</Ui>.

## Liste {#list}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="variables/list" alt="Liste des catégories et des fiches" />
</template>

<ShotLegend for="variables/list">

1. <Ui i18n="common.category" en="Category">Catégorie</Ui> crée une catégorie.
2. <Ui i18n="panel.projectSettings.addCard" en="Card">Fiche</Ui> crée une fiche dans la catégorie sélectionnée.
3. Une catégorie, avec le picto de son rôle et son nombre de fiches.
4. Une fiche. Un double-clic la renomme ; <kbd>Suppr</kbd> la supprime, sans confirmation.

</ShotLegend>
</SideBySide>

| Clic droit sur | Menu |
|---|---|
| Une fiche | <Ui i18n="panel.references.findAll" en="Find all references">Rechercher toutes les références</Ui>, <Ui i18n="common.rename" en="Rename">Renommer</Ui>, <Ui i18n="panel.projectSettings.deleteCard" en="Delete card">Supprimer la fiche</Ui> |
| Une catégorie | <Ui i18n="panel.projectSettings.addCardHere" en="New card here">Nouvelle fiche ici</Ui>, <Ui i18n="common.rename" en="Rename">Renommer</Ui>, <Ui i18n="panel.projectSettings.deleteCategory" en="Delete category">Supprimer la catégorie</Ui> |

Supprimer une catégorie garde ses fiches : elles passent dans <Ui i18n="panel.projectSettings.unclassified" en="Unfiled">Non classées</Ui>.

## Fiche {#card}

<DocShot id="variables/card" alt="Détail d'une fiche : tags, clé du nom, apparence, nom d'exportation" />

<ShotLegend for="variables/card">

1. <Ui i18n="common.enabled" en="Active">Active</Ui>. Décochée, la fiche n'est plus reconnue : son jeton s'affiche brut, et elle sort des scènes et des suggestions.
2. <Ui i18n="panel.projectSettings.tagsLabel" en="Tags">Tags</Ui> : ce que le texte cite. Un tag est unique, casse comprise. Préférez un identifiant (`a1`) au nom.
3. <Ui i18n="panel.projectSettings.nameKeyLabel" en="Name key">Clé du nom</Ui> : la clé qui porte le nom de la fiche dans chaque langue.
4. <Ui i18n="panel.projectSettings.inlineIcon" en="Icon in text">Icône dans le texte</Ui> : un emoji ou une image qui remplace le jeton dans l'éditeur. L'image l'emporte sur l'emoji.
5. <Ui i18n="panel.projectSettings.portraitIcon" en="Card portrait">Portrait de la fiche</Ui> : l'image de la carte au survol. Vide, la carte reprend l'icône du texte.
6. <Ui i18n="common.textColor" en="Text colour">Couleur du texte</Ui> et <Ui i18n="common.background" en="Background">Fond</Ui> du jeton.
7. <Ui i18n="panel.projectSettings.extraLabel" en="Extra">Extra</Ui> : un texte libre, affiché dans le coin haut droit de la carte.
8. <Ui i18n="panel.projectSettings.exportNameLabel" en="Export name">Nom d'exportation</Ui> : le nom que le jeu reçoit. Vide, c'est le premier tag.

</ShotLegend>

<DocShot id="variables/card-texts" alt="Propriétés, note et directive au LLM d'une fiche" />

<ShotLegend for="variables/card-texts">

1. <Ui i18n="common.properties" en="Properties">Propriétés</Ui> : les champs définis par la catégorie.
2. <Ui i18n="common.configure" en="Configure">Configurer</Ui> ouvre la catégorie pour régler ses propriétés.
3. <Ui i18n="common.note" en="Note">Note</Ui> : un texte pour l'équipe, affiché au pied de la carte et dans le détail des [suggestions](/fr/writing/suggestions).
4. <Ui i18n="panel.projectSettings.llmDirectiveLabel" en="LLM directive">Directive au LLM</Ui> : des consignes pour un LLM, comme le ton du personnage. Elle ne s'affiche pas sur la carte.

</ShotLegend>

## Catégorie {#category}

<DocShot id="variables/category" alt="Détail d'une catégorie : rôle, propriétés des fiches, noms d'exportation" />

<ShotLegend for="variables/category">

1. <Ui i18n="panel.projectSettings.categoryRole" en="Role in the software">Rôle dans le logiciel</Ui> : décide où les fiches servent (tableau ci-dessous).
2. La case affiche la propriété sur les cartes. Décochée, les valeurs restent.
3. Le type de la propriété : <Ui i18n="common.text" en="Text">Texte</Ui>, <Ui i18n="common.longText" en="Long text">Texte long</Ui>, <Ui i18n="common.number" en="Number">Nombre</Ui>, <Ui i18n="panel.projectSettings.fieldTypeBoolean" en="Boolean">Booléen</Ui>, <Ui i18n="common.color" en="Colour">Couleur</Ui>.
4. Le nombre de fiches qui renseignent la propriété.
5. Monter, descendre, supprimer. Une propriété recréée sous le même nom retrouve ses valeurs.
6. <Ui i18n="panel.projectSettings.addFieldButton" en="Property">Propriété</Ui> ajoute une propriété à toutes les fiches de la catégorie.
7. <Ui i18n="panel.projectSettings.exportNamesLabel" en="Export names">Noms d'exportation</Ui> des fiches, utilisés si la catégorie a un rôle.

</ShotLegend>

| Rôle | Usage |
|---|---|
| <Ui i18n="common.none" en="None">Aucun</Ui> | Rangement seulement |
| <Ui i18n="panel.projectSettings.roleCharacters" en="Characters">Personnages</Ui> | Distribution des blocs de scène et des voix |
| <Ui i18n="panel.projectSettings.roleEmotions" en="Emotions">Émotions</Ui> | Vocabulaire des blocs de scène |
| <Ui i18n="panel.projectSettings.rolePlaces" en="Places">Lieux</Ui> | Décor proposé à la [génération de scène](/fr/scenes/sequence-generation) |

Sous le rôle, <Ui i18n="panel.projectSettings.categoryUnspoken" en="Not spoken">Ne se prononce pas</Ui> sert aux repères destinés au moteur, comme `{{eye10:800}}`. Leurs jetons ne coupent plus les répliques et sortent du texte envoyé à la voix ; ils restent dans le texte du jeu.

Cocher la case rend obsolètes les prises qui contenaient ces jetons. Voir [Doublage](/fr/voice/voices#takes).

## Dans le texte {#in-text}

<DocShot id="variables/hover" alt="Carte d'une fiche ouverte au survol d'un jeton dans l'éditeur" />

<ShotLegend for="variables/hover">

1. Le jeton, affiché avec l'icône de la fiche.
2. Les tags de la fiche.
3. Les propriétés renseignées.
4. La note de la fiche.
5. <Ui i18n="variableCard.usageCount" en="references in the project">références dans le projet</Ui> : un clic ouvre le panneau des références.

</ShotLegend>

Au survol du jeton, la carte s'ouvre puis se ferme. Avec le caret dans le jeton, elle reste ouverte et se laisse cliquer.

Un projet neuf cite une fiche par trois décorateurs : `{{@a1}}`, `{{a1}}` et `{:a1}`. Voir <Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">Décorateurs</Ui>.

## Références {#references}

Le panneau <Ui i18n="panel.references.title" en="References">Références</Ui> liste les endroits où une fiche est citée, une ligne par citation : la clé, la langue et le passage du texte. Un clic sur une ligne amène la clé dans l'éditeur.

Il s'ouvre par un clic droit sur une fiche → <Ui i18n="panel.references.findAll" en="Find all references">Rechercher toutes les références</Ui>, ou par le nombre de références au pied de sa carte. La liste se tient à jour pendant qu'on écrit, et compte autant de lignes que la carte annonce de citations.

Seuls les textes des clés sont lus : les notes, les propriétés et les champs des blocs de scène n'y figurent pas.

## Pages liées {#related}

<PageCards pages="writing/dialog-editor writing/suggestions scenes/blueprints scenes/sequence-generation voice/voices settings/project-settings" />
