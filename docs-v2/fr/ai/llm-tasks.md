---
title: "Tâches LLM"
description: "Tâches livrées, message système, tâches personnalisées d'un projet et contextes joints."
outline: [2, 3]
verified: "2.9.1"
---

# Tâches LLM

Une tâche est une consigne envoyée au LLM avec un texte du jeu ; la réponse revient en proposition. Le texte affiché à l'écran est exactement celui qui part.

## Tâches livrées {#built-in}

| Tâche | Effet |
|---|---|
| <Ui i18n="task.translate" en="Translate">Traduire</Ui> | Écrit la langue de la ligne à partir de la langue de référence |
| <Ui i18n="task.correct" en="Correct">Corriger</Ui> | Corrige l'orthographe, la grammaire et la ponctuation |
| <Ui i18n="task.rewrite" en="Rewrite">Réécrire</Ui> | Garde le sens, change la formulation |
| <Ui i18n="task.lengthen" en="Lengthen">Allonger</Ui> · <Ui i18n="task.shorten" en="Shorten">Raccourcir</Ui> | Développe ou resserre le texte, d'une proportion au choix |
| <Ui i18n="task.continue" en="Continue">Continuer</Ui> | Reprend le texte existant et le prolonge |
| <Ui i18n="task.fill" en="Fill in">Remplir</Ui> | Écrit le texte que le chemin de la clé désigne |
| <Ui i18n="task.compose" en="Compose">Rédiger</Ui> | Écrit le texte à partir de ce que le projet contient |
| <Ui i18n="task.annotate" en="Annotate">Annoter</Ui> | Écrit la note de la réplique, là où il n'y en a pas |

Deux tâches ont leur propre bouton : les [résumés](/fr/writing/key-summary), <Ui i18n="task.improveSpeech" en="Improve for TTS">Améliorer pour le TTS</Ui> ([Doublage](/fr/voice/voices)).

## Réglages {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">Paramètres globaux</Ui> → <Ui i18n="common.aiTasks" en="AI tasks">Tâches IA</Ui>. Ces réglages valent pour tous les projets.

<DocShot id="llm-tasks/built-in" alt="Écran Tâches IA : message système, liste des tâches, consigne de Traduire dépliée" />

<ShotLegend for="llm-tasks/built-in">

1. <Ui i18n="panel.appSettings.rulesTitle" en="System message">Message système</Ui> : les règles envoyées avec chaque tâche.
2. La consigne de la tâche, modifiable, avec son nombre de mots et de jetons.
3. <Ui i18n="panel.appSettings.taskCopyRequest" en="Copy request">Copier la requête</Ui> copie l'appel complet, message système compris.
4. <Ui i18n="common.reset" en="Reset">Réinitialiser</Ui> rend la consigne livrée. Un triangle marque une consigne modifiée.
5. <Ui i18n="panel.appSettings.taskEnabled" en="Offer this task">Proposer cette tâche</Ui> : décochée, la tâche quitte les menus.

</ShotLegend>

Les consignes livrées sont en français ; le modèle répond dans la langue de la ligne.

## Tâches personnalisées {#custom}

<Ui i18n="panel.projectSettings.title" en="Project settings">Paramètres du projet</Ui> → <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">Tâches personnalisées</Ui> → <Ui i18n="common.aiTask" en="AI task">Tâche IA</Ui>. Elles sont enregistrées dans le `.lsde`.

<DocShot id="llm-tasks/custom" alt="Une tâche personnalisée : nom, description, consigne avec ses jetons, contextes joints" />

<ShotLegend for="llm-tasks/custom">

1. Le nom affiché dans le menu, et la case qui active la tâche.
2. <Ui i18n="panel.projectSettings.customTaskRowNote" en="What it does">Ce qu'elle fait</Ui> : l'infobulle de la tâche dans le menu.
3. <Ui i18n="panel.projectSettings.customTaskRowInstruction" en="Instruction">Consigne</Ui>, avec ses jetons : `$key`, `$speaker`, `$sourceLang`, `$targetLang`, `$project`, `$note`.
4. <Ui i18n="panel.projectSettings.customTaskRowContext" en="Attached context">Contextes joints</Ui> : ce qui part avec le texte, et l'estimation de jetons.

</ShotLegend>

| Contexte | Poids |
|---|---|
| <Ui i18n="customTask.contextKeyPath" en="The key path">Le chemin de la clé</Ui>, <Ui i18n="customTask.contextMarkers" en="The text markers">Les marqueurs du texte</Ui> | léger |
| <Ui i18n="customTask.contextKeyProperties" en="The key properties">Les propriétés de la clé</Ui>, <Ui i18n="customTask.contextSpeakerCard" en="The speaker's card">La fiche de celui qui parle</Ui>, <Ui i18n="customTask.contextKeySummary" en="The key summary">Le résumé de la clé</Ui> | moyen |
| <Ui i18n="customTask.contextOtherLocales" en="The other languages">Les autres langues</Ui>, <Ui i18n="customTask.contextSiblingTexts" en="The neighbouring texts">Les textes voisins</Ui> | lourd |
| <Ui i18n="customTask.contextProjectKeyPaths" en="The project key paths">Les chemins du projet</Ui>, <Ui i18n="customTask.contextAllCards" en="Every card">Toutes les fiches</Ui> | très lourd |

- Un contexte que le projet ne peut pas fournir (pas de personnage, pas de résumé) est omis.
- Une tâche sans nom ou sans consigne n'apparaît dans aucun menu ; un triangle le signale sur sa carte.

## Pages liées {#related}

<PageCards pages="translation/translate-with-llm translation/pending-changes ai/llm-providers writing/key-summary voice/voices" />
