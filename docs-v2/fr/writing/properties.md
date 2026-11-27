---
title: "Propriétés"
description: "Champs d'une clé ou d'un dossier : description, note, icône, couleur, captures, champs du projet."
outline: [2, 3]
verified: "2.10.0"
---

# Propriétés

Le panneau affiche les champs de la clé sélectionnée et de ses dossiers parents, une carte par niveau. Une valeur posée sur un dossier ne s'hérite pas.

## Lignée {#lineage}

<DocShot id="properties/lineage" alt="Panneau Propriétés : la carte d'une clé et celle de son dossier parent" />

<ShotLegend for="properties/lineage">

1. <Ui i18n="panel.properties.recursionLimit" en="Recursion limit">Limite de récursion</Ui> : le nombre de parents affichés. `0` remonte jusqu'à la racine.
2. La carte de la clé sélectionnée.
3. <Ui i18n="panel.properties.edit" en="Edit">Modifier</Ui> passe la carte en édition.
4. La carte d'un dossier parent. Un clic sur son chemin affiche la lignée de ce dossier.
5. <Ui i18n="panel.properties.noValues" en="No property set">Aucune propriété renseignée</Ui> : aucun champ rempli à ce niveau.

</ShotLegend>

Hors édition, une carte n'affiche que ses champs remplis.

## Édition {#edit}

<DocShot id="properties/edit-mode" alt="Carte d'une clé en édition, tous ses champs visibles" />

<ShotLegend for="properties/edit-mode">

1. <Ui i18n="panel.properties.done" en="Done">Terminer</Ui> quitte l'édition. Une seule carte est en édition à la fois.
2. <Ui i18n="common.aiTasks" en="AI tasks">Tâches IA</Ui> : corriger, réécrire ou traduire un champ long. Voir [Tâches LLM](/fr/ai/llm-tasks).
3. L'icône de la clé dans l'arbre.
4. <Ui i18n="gallery.import" en="Import images">Importer des images</Ui>, ou les glisser-déposer, ou les coller avec <kbd>Ctrl</kbd> + <kbd>V</kbd>.
5. <Ui i18n="panel.properties.summaryRun" en="Summarise">Résumer</Ui> : le LLM actif écrit le résumé du texte. Voir [Résumés](/fr/writing/key-summary).
6. <Ui i18n="panel.properties.newFieldPlaceholder" en="+ new field…">+ nouveau champ…</Ui> : tapez un nom puis <kbd>Entrée</kbd> pour ajouter un champ au projet.

</ShotLegend>

## Champs de LSDE {#builtin}

| Champ | Type | Effet |
|---|---|---|
| <Ui i18n="common.description" en="Description">Description</Ui> | Texte long | |
| Note | Texte long | |
| <Ui i18n="metaField.index" en="Index">Index</Ui> | Nombre | |
| <Ui i18n="common.icon" en="Icon">Icône</Ui> | 16 pictos | Remplace l'icône de la ligne dans l'arbre |
| <Ui i18n="common.color" en="Colour">Couleur</Ui> | Couleur | Teinte l'icône de la ligne |
| <Ui i18n="metaField.captures" en="Screenshots">Captures</Ui> | Images | |
| <Ui i18n="metaField.sequence" en="Sequence">Séquence</Ui> | Case, dossiers | Le dossier s'exporte en tableau si ses enfants sont `0`, `1`, `2`… sans trou. Cochée à l'import d'une liste. |
| <Ui i18n="metaField.summary" en="Summary">Résumé</Ui> | Texte long | Voir [Résumés](/fr/writing/key-summary) |
| <Ui i18n="metaField.voiceContext" en="Voice context">Contexte vocal</Ui> | Case, dossiers | Les prises des clés du dossier envoient les textes dits juste avant. Voir [Contexte vocal](/fr/voice/voices#voice-context). |

## Champs du projet {#project-fields}

<Ui i18n="panel.projectSettings.title" en="Project settings">Paramètres du projet</Ui> → <Ui i18n="feature.properties" en="Properties">Propriétés</Ui>.

| | Champs de LSDE | Champs ajoutés |
|---|---|---|
| Renommer | oui | oui |
| Masquer | oui | oui |
| Supprimer | non | oui |
| Type, portée | fixes | texte, texte long, nombre, marqueur, icône, couleur ; clés, dossiers ou les deux |

- L'identifiant d'un champ est tiré de son nom à la création, puis ne change plus.
- Un champ masqué garde ses valeurs.
- Un marqueur décoché n'écrit aucune valeur dans le projet.

## Pages liées {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-summary settings/project-settings translation/localization" />
