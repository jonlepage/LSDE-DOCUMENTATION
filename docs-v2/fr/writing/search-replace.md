---
title: "Recherche"
description: "Chercher dans l'éditeur de dialogue : casse, mot entier, expression régulière, remplacements proposés."
outline: [2, 3]
verified: "2.9.1"
---

# Recherche

La recherche porte sur ce que l'éditeur affiche : le dossier sélectionné et les langues visibles. Pour tout le projet, utilisez la recherche de l'[arbre des clés](/fr/writing/keys-tree).

<kbd>Ctrl</kbd> + <kbd>F</kbd> ouvre la recherche ; <kbd>Alt</kbd> + <kbd>F</kbd> l'ouvre sur le remplacement.

## Boîte de recherche {#hud}

<DocShot id="search-replace/hud" alt="Boîte de recherche ouverte sur l'éditeur, occurrences surlignées dans les textes" />

<ShotLegend for="search-replace/hud">

1. <Ui i18n="common.search" en="Search…">Rechercher…</Ui> : les occurrences sont surlignées dans les répliques.
2. La position de l'occurrence courante sur le total.
3. <Ui i18n="common.matchCase" en="Match case">Respecter la casse</Ui>, <Ui i18n="panel.search.wholeWord" en="Whole word">Mot entier</Ui>, <Ui i18n="common.regularExpression" en="Regular expression">Expression régulière</Ui>.
4. <Ui i18n="panel.search.previous" en="Previous match">Occurrence précédente</Ui>, <Ui i18n="panel.search.next" en="Next match">Occurrence suivante</Ui>, <Ui i18n="panel.search.close" en="Close search">Fermer la recherche</Ui>.
5. <Ui i18n="panel.search.toggleReplace" en="Show replace">Afficher le remplacement</Ui> déplie la ligne de remplacement.
6. <Ui i18n="panel.search.replacePlaceholder" en="Replace with…">Remplacer par…</Ui> : le texte de remplacement.
7. <Ui i18n="panel.search.replace" en="Propose replacing this match">Proposer le remplacement de cette occurrence</Ui>, <Ui i18n="panel.search.replaceAll" en="Propose replacing every match">Proposer le remplacement de toutes les occurrences</Ui>.

</ShotLegend>

| Touche | Effet |
|---|---|
| <kbd>Entrée</kbd> | Occurrence suivante |
| <kbd>Maj</kbd> + <kbd>Entrée</kbd> | Occurrence précédente |
| <kbd>Échap</kbd> | Ferme la recherche |

## Remplacement {#proposal}

Un remplacement ne s'écrit pas directement : chaque texte touché reçoit une proposition, langue par langue.

<DocShot id="search-replace/proposal" alt="Proposition de remplacement : texte actuel, remplacement proposé, boutons Refuser et Accepter" />

<ShotLegend for="search-replace/proposal">

1. <Ui i18n="panel.dialogEditor.taskSource" en="Current text">Texte actuel</Ui> : le texte tel qu'il est dans le projet.
2. <Ui i18n="panel.dialogEditor.replaceProposal" en="Proposed replacement">Remplacement proposé</Ui> : en rouge ce qui part, en vert ce qui arrive.
3. <Ui i18n="common.refuse" en="Refuse">Refuser</Ui> : le texte reste inchangé.
4. <Ui i18n="common.accept" en="Accept">Accepter</Ui> : le remplacement s'écrit dans le projet.

</ShotLegend>

Voir [Changements en attente](/fr/translation/pending-changes).

## Limites {#good-to-know}

- Le remplacement est pris à la lettre, même en expression régulière : `$1` s'écrit `$1`.
- Une clé occupée par une tâche de LLM est sautée, et comptée à part.
- Au-delà de 2 000 occurrences, le compte porte un `+`, mais toutes sont remplacées.

## Pages liées {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/pending-changes writing/text-history" />
