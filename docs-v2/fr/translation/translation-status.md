---
title: "Approbation"
description: "Valider et figer une traduction, marquer une case vide voulue, repérer les traductions périmées."
outline: [2, 3]
verified: "2.9.1"
---

# Approbation

Chaque rangée dit si sa traduction a été validée, et si elle correspond encore au texte de la langue principale.

## Dans l'éditeur {#row}

<DocShot id="translation-status/row" alt="Bloc de l'éditeur : la rangée française validée, trois traductions marquées périmées" />

<ShotLegend for="translation-status/row">

1. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">Marquer cette traduction comme validée</Ui> : la rangée passe en lecture seule. Un second clic la rouvre.
2. <Ui i18n="panel.dialogEditor.translationOutdated" en="The source text changed after this translation">Le texte original a changé depuis cette traduction</Ui> : l'horloge ambre d'une traduction périmée.
3. Le code de langue. Son infobulle donne la date de la dernière modification.

</ShotLegend>

## Validation {#reset}

- Une validation est levée par tout changement du texte : saisie, tâche acceptée, remplacement, import, agent MCP.
- Réécrire exactement le même texte ne la lève pas.
- Sur une rangée validée, <Ui i18n="panel.notes.addNote" en="Add a note">Ajouter une note</Ui> reste permis.
- Un exportateur peut n'écrire que les traductions validées. Voir [Export des scènes](/fr/scenes/graph-export).

## Case vide voulue {#empty}

Le crochet d'une rangée vide signifie <Ui i18n="panel.dialogEditor.approveEmpty" en="Nothing to translate in this language">Rien à traduire dans cette langue</Ui> : la case ne compte plus comme traduction manquante.

## Traductions périmées {#outdated}

L'horloge ambre signale une traduction faite sur un texte de la langue principale qui a changé depuis.

- Revenir au texte d'origine l'éteint.
- Une correction de casse, de ponctuation ou d'espaces ne périme rien.
- L'arbre des clés filtre ces clés : <Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">Traductions périmées</Ui>.
- À la première ouverture d'un projet, toutes les traductions sont considérées à jour.

## Pages liées {#related}

<PageCards pages="writing/dialog-editor translation/cross-language-checks translation/pending-changes writing/keys-tree scenes/graph-export" />
