---
title: "Assistance"
description: "Questions sur LSDE à un LLM qui lit la documentation embarquée : chapitres, contexte du projet, modèle."
outline: [2, 3]
verified: "2.9.1"
---

# Assistance

L'Assistance répond aux questions sur le logiciel à partir de la documentation embarquée. Elle ne modifie jamais le projet. Elle s'ouvre par <Ui i18n="common.help" en="Help">Aide</Ui> → <Ui i18n="panel.assistant.title" en="Assistant">Assistance</Ui>.

## Accueil {#home}

<DocShot id="assistant/home" alt="Fenêtre de l'Assistance : suggestions, conversations précédentes, champ de question" />

<ShotLegend for="assistant/home">

1. <Ui i18n="assistant.suggestionsTitle" en="Start here">Pour commencer</Ui> : des questions prêtes à envoyer.
2. <Ui i18n="assistant.addChapterLabel" en="Chapters">Chapitres</Ui> épingle un chapitre pour toute la conversation ; <Ui i18n="assistant.addProjectContextLabel" en="Project">Projet</Ui> joint le contexte du projet.
3. Le modèle qui répond. Un clic en change.
4. L'estimation des jetons qui partiront.

</ShotLegend>

<kbd>Entrée</kbd> envoie la question ; <kbd>Maj</kbd> + <kbd>Entrée</kbd> passe à la ligne.

## Conversation {#conversation}

<DocShot id="assistant/conversation" alt="Une question et sa réponse, avec les chapitres joints au-dessus de la question" />

<ShotLegend for="assistant/conversation">

1. Les chapitres joints, choisis d'après les mots de la question.
2. La réponse.
3. Les jetons de l'échange.

</ShotLegend>

Chaque question part avec le sommaire de la documentation, trois chapitres au plus, et les chapitres épinglés.

## Contexte du projet {#project}

Rien du projet ne part sans un clic sur <Ui i18n="assistant.addProjectContextLabel" en="Project">Projet</Ui>.

| Contexte | Contenu |
|---|---|
| Noms | Le titre, les langues, l'arbre des clés, les fiches, les dictionnaires et les scènes |
| Descriptions | Le texte de référence des clés, leurs champs, les notes et les consignes des fiches |

Ces contextes repartent avec chaque question de la conversation.

## Modèle {#responder}

| Choix | Effet |
|---|---|
| <Ui i18n="assistant.responderAuto" en="Same as tasks">Celui des tâches</Ui> | Suit le fournisseur retenu pour le texte. C'est le défaut. |
| <Ui i18n="assistant.responderFreeOnly" en="Always the free service">Toujours le service gratuit</Ui> | Aucun appel facturé, même avec une clé configurée. |
| Fournisseur nommé | Les questions vont à ce modèle, les tâches à un autre. |

Par le service gratuit, les jetons ne se comptent pas. Voir [Fournisseurs LLM](/fr/ai/llm-providers#fallback).

## Expliquer un message {#explain}

Dans le [journal d'événements](/fr/settings/event-log), <Ui i18n="eventLog.explain" en="Ask the assistant what this message means">Demander à l’assistant ce que ce message veut dire</Ui> prépare une question sur ce message dans l'Assistance. Rien n'est envoyé sans vous.

## Pages liées {#related}

<PageCards pages="settings/event-log ai/llm-providers ai/mcp resources/faq getting-started/workspace" />
