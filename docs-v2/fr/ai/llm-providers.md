---
title: "Fournisseurs LLM"
description: "Clés d'API, modèles, fournisseur retenu pour le texte et la voix, LLM par défaut sans clé."
outline: [2, 3]
verified: "2.9.1"
---

# Fournisseurs LLM

Vos clés d'API valent pour tous les projets. Elles se règlent dans <Ui i18n="panel.appSettings.title" en="App settings">Paramètres globaux</Ui> → <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">Fournisseurs IA</Ui>.

| Métier | Fournisseurs |
|---|---|
| Texte | OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek, Ollama |
| Voix | ElevenLabs, tout serveur compatible OpenAI |

Les clés sont chiffrées dans le coffre de Windows, hors des projets, et ne se réaffichent plus après l'enregistrement.

## Fournisseurs {#providers}

<DocShot id="llm-providers/providers" alt="Écran Fournisseurs IA : la liste des fournisseurs de texte et de voix, puis le fournisseur retenu pour chaque métier" />

<ShotLegend for="llm-providers/providers">

1. Les fournisseurs de texte. <Ui i18n="common.byDefault" en="Default">Par défaut</Ui> marque celui qui répond.
2. Les fournisseurs de voix.
3. <Ui i18n="panel.appSettings.activeTitle" en="Active provider">Fournisseur retenu</Ui> pour le texte : il répond aux tâches et à l'Assistance. La ligne dessous dit ce qui manque.
4. Le fournisseur retenu pour les voix.

</ShotLegend>

## Carte {#card}

<DocShot id="llm-providers/card" alt="Carte OpenAI dépliée : clés d'API, rotation des clés, modèle, consommation" />

<ShotLegend for="llm-providers/card">

1. <Ui i18n="panel.appSettings.keysTitle" en="API keys">Clés d'API</Ui> : collez la clé puis <kbd>Entrée</kbd>. Une carte peut porter plusieurs clés.
2. <Ui i18n="panel.appSettings.rotationEnable" en="Switch to the next key on error">Basculer sur la clé suivante en cas d'erreur</Ui>, avec <Ui i18n="panel.appSettings.rotationCycles" en="Maximum passes">Passages maximum</Ui> et <Ui i18n="panel.appSettings.rotationDelay" en="Wait between passes">Attente entre deux passages</Ui>.
3. <Ui i18n="panel.appSettings.model" en="Model">Modèle</Ui> : la liste vient du fournisseur une fois la clé vérifiée. Le cœur met un modèle en favori.
4. <Ui i18n="panel.appSettings.checkUsage" en="Check my usage">Vérifier ma consommation</Ui> ouvre la page de consommation du fournisseur.

</ShotLegend>

- Ollama et le serveur de voix compatible demandent une adresse ; la clé est facultative.
- LSDE ne cumule aucun coût : la consommation se lit chez le fournisseur.

## Pied de fenêtre {#footer}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="llm-providers/footer" alt="Pastilles des fournisseurs dans le pied de fenêtre" />
</template>

<ShotLegend for="llm-providers/footer">

1. La pastille d'un fournisseur de texte.
2. La pastille d'un fournisseur de voix.

</ShotLegend>

</SideBySide>

| Geste | Effet |
|---|---|
| Clic | Retient ou retire le fournisseur. Sans clé, ouvre ses réglages. |
| Clic droit | Liste les modèles favoris. |

Le menu <Ui i18n="menu.llm" en="LLM">LLM</Ui> de la barre de titre fait la même chose.

## LLM par défaut {#fallback}

Sans clé active pour le texte, LSDE confie les demandes à la version gratuite d'un service de chat, dans une fenêtre du logiciel.

<DocShot id="llm-providers/fallback" alt="Bloc LLM par défaut : service, fenêtre, boutons Ouvrir et Tester le repli" />

<ShotLegend for="llm-providers/fallback">

1. <Ui i18n="panel.appSettings.fallbackService" en="Service">Service</Ui> : ChatGPT, Google Gemini, Mistral Le Chat, DeepSeek.
2. <Ui i18n="panel.appSettings.fallbackVisibleHint" en="Show the window while it works">Montrer la fenêtre pendant le travail</Ui>, <Ui i18n="panel.appSettings.fallbackFreshHint" en="Start each request in a fresh conversation">Repartir d'une conversation vierge à chaque demande</Ui>.
3. <Ui i18n="panel.appSettings.fallbackOpen" en="Open">Ouvrir</Ui> la fenêtre pour s'y connecter ; <Ui i18n="common.reset" en="Reset">Réinitialiser</Ui> efface sa session.
4. <Ui i18n="panel.appSettings.fallbackTest" en="Test the fallback">Tester le repli</Ui> : un aller-retour complet avec le service.

</ShotLegend>

Une version gratuite garde les limites de son fournisseur, dont un quota horaire.

<Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">Masquer l'IA</Ui>, dans la section <Ui i18n="panel.appSettings.sectionGeneral" en="General">Général</Ui>, retire tout ce qui mène aux LLM.

## Pages liées {#related}

<PageCards pages="translation/translate-with-llm ai/llm-tasks ai/assistant voice/voices ai/mcp" />
