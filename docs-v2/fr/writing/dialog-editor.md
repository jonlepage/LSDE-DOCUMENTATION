---
title: "Éditeur de dialogue"
description: "Écrire et traduire une réplique dans toutes les langues : blocs, jetons, décorateurs, outils."
outline: [2, 3]
verified: "2.9.1"
---

# Éditeur de dialogue

L'éditeur affiche un bloc par clé sélectionnée et une ligne par langue. Un dossier sélectionné ouvre toutes ses clés.

## Le panneau {#panel}

<DocShot id="dialog-editor/panel" alt="Éditeur de dialogue avec deux blocs" />

<ShotLegend for="dialog-editor/panel">

1. Le niveau de rendu : <Ui i18n="panel.dialogEditor.renderDecorated" en="Full rendering">Rendu complet</Ui>, <Ui i18n="panel.dialogEditor.renderTokens" en="Readable tokens, coloured decorators">Jetons lisibles, décorateurs colorés</Ui>, <Ui i18n="panel.dialogEditor.renderPlain" en="Plain text, no decoration">Texte brut, sans décor</Ui>.
2. Les filtres de contextes, qui n'affichent que les variantes d'un groupe. Voir [Contextes](/fr/writing/contexts).
3. Les langues affichées. Un clic montre ou masque une langue ; un clic droit n'affiche qu'elle.
4. Un bloc : une clé et ses langues.

</ShotLegend>

## Un bloc {#block}

<DocShot id="dialog-editor/block" alt="Bloc d'une clé et ses outils" />

<ShotLegend for="dialog-editor/block">

1. <Ui i18n="panel.dialogEditor.selectKey" en="Work on this key">Travailler sur cette clé</Ui> : sélectionne cette clé dans l'arbre.
2. L'[historique](/fr/writing/text-history) du texte.
3. <Ui i18n="panel.dialogEditor.openMirror" en="Open this block in the block mirror">Ouvrir ce bloc dans le bloc miroir</Ui> : le bloc seul, dans sa propre fenêtre.
4. <Ui i18n="panel.dialogEditor.padlock" en="Keep this block on screen">Garder ce bloc à l'écran</Ui> : le bloc reste affiché quand la sélection change.
5. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">Résumer ce texte dans les propriétés de la clé</Ui>. Voir [Résumés](/fr/writing/key-summary).
6. <Ui i18n="panel.dialogEditor.tasks" en="AI tasks on this key">Tâches IA sur cette clé</Ui>. Voir [Tâches LLM](/fr/ai/llm-tasks).
7. Une [note](/fr/writing/notes) posée sur la clé.
8. Le code de la langue. Son infobulle donne la date de la dernière modification.
9. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">Marquer cette traduction comme validée</Ui> : la ligne passe en lecture seule. Voir [Approbation](/fr/translation/translation-status).

</ShotLegend>

## Jetons et décorateurs {#tokens}

| Élément | Rôle |
|---|---|
| Jeton | La partie variable d'une réplique, comme `{{count}}`. Il ne se casse pas en corrigeant la phrase. |
| Décorateur | Un motif propre au projet, comme une balise du moteur, défini dans les [paramètres du projet](/fr/settings/project-settings). |

<Ui i18n="panel.dialogEditor.renderPlain">Texte brut, sans décor</Ui> montre le texte exact que le jeu recevra.

## Clic droit dans un texte {#text-menu}

<SideBySide media="right" width="320px">
<template #media>
<DocShot id="dialog-editor/text-menu" alt="Menu du clic droit dans un texte" />
</template>

<ShotLegend for="dialog-editor/text-menu">

1. <Ui i18n="panel.notes.addNote" en="Add a note">Ajouter une note</Ui> sur la clé, avec le passage sélectionné en citation.
2. <Ui i18n="common.aiTasks" en="AI tasks">Tâches IA</Ui> : traduire, corriger ou réécrire le texte. Voir [Tâches LLM](/fr/ai/llm-tasks).

</ShotLegend>
</SideBySide>

## Avant et après {#diff}

Une proposition (tâche de LLM, agent MCP, remplacement) s'affiche mot à mot sur sa ligne. On accepte ou on refuse un passage, ou la ligne entière. Voir [Changements en attente](/fr/translation/pending-changes).

## Pages liées {#related}

<PageCards pages="writing/keys-tree writing/properties writing/notes translation/translation-status translation/pending-changes ai/llm-tasks" />
