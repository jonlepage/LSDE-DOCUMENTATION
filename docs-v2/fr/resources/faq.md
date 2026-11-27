---
title: "FAQ"
description: "Réponses courtes : fichier projet, fichiers du jeu, LLM, voix, interface, licence."
outline: [2, 3]
verified: "2.9.1"
---

# FAQ

## Projet {#project}

### Que contient un fichier `.lsde` ? {#lsde-file}

Tout le projet : clés, textes, propriétés, scènes, réglages du projet, images et prises de voix. Les préférences personnelles et les clés d'API n'y sont jamais. Voir [Fichier projet](/fr/getting-started/project-file).

### Peut-on suivre un projet avec Git ? {#git}

Oui. <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">Copie décompressée</Ui> écrit aussi le projet en dossier de fichiers à chaque enregistrement. Voir [Fichier projet](/fr/getting-started/project-file#git).

### Les projets de la V1 s'ouvrent-ils ? {#v1}

Oui, ils se convertissent à l'ouverture ; le fichier d'origine n'est jamais modifié. Voir [Projets V1](/fr/getting-started/v1-projects).

### LSDE écrit-il dans les fichiers du jeu sans prévenir ? {#game-files}

Non. Il n'écrit qu'à l'export : un clic, <kbd>Ctrl</kbd> + <kbd>E</kbd>, ou un exportateur réglé sur l'enregistrement. Voir [Localisation](/fr/translation/localization).

## LLM {#llm}

### Quels fournisseurs de LLM sont pris en charge ? {#providers}

OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek et Ollama. Sans clé d'API, un service de chat gratuit répond. Voir [Fournisseurs LLM](/fr/ai/llm-providers).

### Où vont mes clés d'API ? {#api-keys}

Dans le coffre de Windows, sur votre poste. Elles ne voyagent jamais dans un `.lsde`.

### Une réponse de LLM peut-elle écraser un texte ? {#llm-writes}

Non. Elle devient une proposition, qui ne s'écrit qu'après <Ui i18n="common.accept" en="Accept">Accepter</Ui>. Voir [Changements en attente](/fr/translation/pending-changes).

### Comment protéger une traduction relue ? {#protect}

Validez-la : la rangée passe en lecture seule et les tâches de LLM l'écartent. Voir [Approbation](/fr/translation/translation-status).

## Voix {#voices}

### Quels fournisseurs de voix sont pris en charge ? {#voice-providers}

ElevenLabs, et tout serveur compatible avec l'API de synthèse d'OpenAI. Voir [Doublage](/fr/voice/voices).

### Plusieurs personnages peuvent-ils dire la même réplique ? {#cast}

Oui. Chaque personnage assigné a ses propres prises, et le jeu choisit qui parle.

## Interface {#interface}

### Comment changer la langue de l'interface ? {#ui-language}

L'interface suit la langue de travail n° 1. <kbd>F1</kbd> échange les deux langues de travail.

### Où trouver tous les raccourcis ? {#shortcuts}

<Ui i18n="common.help" en="Help">Aide</Ui> → <Ui i18n="feature.shortcuts" en="Keyboard shortcuts">Raccourcis clavier</Ui>, ou la page [Raccourcis](/fr/resources/shortcuts).

## Licence {#license}

### Peut-on essayer LSDE ? {#trial}

Oui : un essai gratuit de 20 jours, un par poste. Voir [Licence](/fr/getting-started/license).

### Que se passe-t-il à la fin de la période de mises à jour ? {#updates-end}

Les versions publiées pendant la période restent utilisables à vie. Une version plus récente demande un renouvellement.

### Sur quels systèmes LSDE fonctionne-t-il ? {#platforms}

Windows.

## Pages liées {#related}

<PageCards pages="getting-started/introduction getting-started/project-file getting-started/license resources/good-practices resources/shortcuts" />
