---
title: "Traduction LLM"
description: "Traduire une clé, un dossier ou une portion de texte par LLM, puis relire chaque proposition."
outline: [2, 3]
verified: "2.9.1"
---

# Traduction LLM

<Ui i18n="task.translate" en="Translate">Traduire</Ui> écrit chaque langue à partir de la langue de référence. Rien n'entre dans le projet avant un clic sur <Ui i18n="common.accept" en="Accept">Accepter</Ui>.

## Sur une clé {#key}

<SideBySide media="right" width="340px">
<template #media>
<DocShot id="translate-with-llm/menu" alt="Menu des tâches ouvert depuis l'entête d'un bloc de l'éditeur" />
</template>

<ShotLegend for="translate-with-llm/menu">

1. L'étincelle de l'entête du bloc, visible au survol.
2. <Ui i18n="task.translate" en="Translate">Traduire</Ui>. Les autres tâches sont dans [Tâches LLM](/fr/ai/llm-tasks).

</ShotLegend>

Le menu vise la clé entière, dans toutes ses langues.

</SideBySide>

## Confirmation {#confirm}

<DocShot id="translate-with-llm/confirm" alt="Fenêtre Confirmer la tâche : quatre lignes, une par langue, dont une seule cochée" />

<ShotLegend for="translate-with-llm/confirm">

1. Les lignes écartées : la langue de référence (flèche) et les traductions déjà écrites (crochet).
2. Une ligne cochée part en une requête. Une ligne écartée se coche à la main.
3. <Ui i18n="modal.confirmTask.note" en="Instruction for this run (optional)">Consigne pour cette série (facultatif)</Ui> : s'ajoute à la consigne de la tâche.
4. <Ui i18n="modal.confirmTask.grouped" en="Grouped sending">Envoi groupé</Ui> : jusqu'à 20 clés par requête, chacune avec sa propre proposition.
5. <Ui i18n="modal.confirmTask.run" en="Run 1 task(s)">Lancer 1 tâche(s)</Ui> : le bouton compte les tâches qui partiront.

</ShotLegend>

## Sur un dossier ou une scène {#folder}

Clic droit sur un dossier → <Ui i18n="keyMenu.batchTasks" en="Batch tasks">Tâches par lot</Ui>. Une scène se traduit de même, par son dossier sous `__blueprints__`.

<DocShot id="translate-with-llm/batch" alt="Confirmation d'une traduction par lot, règles de filtre dépliées" />

<ShotLegend for="translate-with-llm/batch">

1. Les règles qui écartent des lignes, cochées d'avance selon la tâche.
2. <Ui i18n="modal.confirmTask.maxDepth" en="Maximum nesting level">Niveau d'imbrication maximal</Ui> : `0` descend tout le sous-arbre.
3. <Ui i18n="modal.confirmTask.ignorePattern" en="Exclusion pattern">Motif d'exclusion</Ui> : écarte les chemins qui correspondent. `|` sépare plusieurs motifs ; `*` les lit en expression régulière.
4. Le nombre de lignes cochées sur le total.

</ShotLegend>

| Option | Effet |
|---|---|
| <Ui i18n="modal.confirmTask.rule.skipKeysHiddenByTreeFilter" en="Skip keys hidden by the tree">Ignorer les clés masquées par l’arborescence</Ui> | Seules les clés affichées par l'arbre partent. Avec le filtre <Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">Traductions périmées</Ui>, seules celles-là sont retraduites. |
| <Ui i18n="modal.confirmTask.applyToAllTasks" en="Apply these rules to every task">Appliquer ces règles à toutes les tâches</Ui> | Les règles du moment s'appliquent à toutes les tâches. |
| <Ui i18n="modal.confirmTask.restoreDefaults" en="Factory settings">Réglages d'usine</Ui> | Remet les règles par défaut de la tâche. |

## Sur une portion de texte {#range}

Sélectionnez un passage dans une rangée, puis clic droit → <Ui i18n="common.aiTasks" en="AI tasks">Tâches IA</Ui>. Seul ce passage part, dans cette langue, et la réponse revient à sa place (<Ui i18n="modal.confirmTask.range" en="Range 9 to 34">Plage de 9 à 34</Ui>).

## File {#queue}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="translate-with-llm/running" alt="Arbre des clés : la clé traduite et ses dossiers marqués en jaune" />
</template>

<ShotLegend for="translate-with-llm/running">

1. La clé en cours, verrouillée jusqu'au verdict.
2. Ses dossiers portent la même marque, même repliés.

</ShotLegend>

</SideBySide>

Les tâches partent une à la fois, dans l'ordre. Voir [Changements en attente](/fr/translation/pending-changes).

## Proposition {#compare}

<DocShot id="translate-with-llm/compare" alt="Rangée japonaise : la source anglaise à gauche, la traduction proposée à droite" />

<ShotLegend for="translate-with-llm/compare">

1. La source. Ses chevrons remontent aux propositions précédentes.
2. La proposition, avec les mots ajoutés et retirés.
3. Une consigne, puis <Ui i18n="panel.dialogEditor.taskRetry" en="Retry">Relancer</Ui> : la même tâche repart avec cette précision.
4. La durée et les jetons de la requête : entrée, sortie, cache, total.
5. <Ui i18n="common.refuse" en="Refuse">Refuser</Ui>, <Ui i18n="common.accept" en="Accept">Accepter</Ui>.

</ShotLegend>

Un clic sur un changement l'écarte avant d'accepter le reste.

## Détails {#good-to-know}

- Le fournisseur se choisit dans [Fournisseurs LLM](/fr/ai/llm-providers). Sans clé d'API, le LLM par défaut répond dans une fenêtre web.
- Une proposition revenue reste après la fermeture du projet.
- Les traductions validées sont écartées par <Ui i18n="modal.confirmTask.rule.skipApprovedOutput" en="Skip approved translations">Ignorer les traductions validées</Ui>.
- <Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">Masquer l'IA</Ui>, dans les paramètres de l'application, retire ces menus.

## Pages liées {#related}

<PageCards pages="translation/pending-changes ai/llm-tasks ai/llm-providers translation/translation-status writing/keys-tree" />
