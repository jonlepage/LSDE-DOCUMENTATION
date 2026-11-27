---
title: "Paramètres du projet"
description: "Réglages enregistrés dans le .lsde, section par section, et transfert de configuration."
outline: [2, 3]
verified: "2.9.1"
---

# Paramètres du projet

Les réglages qui suivent le projet, enregistrés dans le `.lsde`. Les réglages personnels sont dans les [paramètres de l'application](/fr/settings/app-settings).

<DocShot id="project-settings/screen" alt="Écran Paramètres du projet : la recherche et la liste des sections" />

<ShotLegend for="project-settings/screen">

1. La recherche trouve un réglage par son nom, dans toutes les sections.
2. Les sections, décrites dans la page de leur système.

</ShotLegend>

## Sections {#sections}

| Section | Contenu | Page |
|---|---|---|
| <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">Variables</Ui> | Catégories de fiches, champs | [Fiches](/fr/writing/variables) |
| <Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">Décorateurs</Ui> | Motifs du texte, couleurs, fiche citée | [Éditeur de dialogue](/fr/writing/dialog-editor) |
| <Ui i18n="feature.properties" en="Properties">Propriétés</Ui> | Champs des clés | [Propriétés](/fr/writing/properties) |
| <Ui i18n="feature.blueprints" en="Blueprints">Blueprints</Ui> | Vocabulaire du moteur, propriétés de bloc, fonctions | [Blueprints](/fr/scenes/blueprints) |
| <Ui i18n="feature.voices" en="Voices">Voix</Ui> | Voix des personnages, bouches | [Doublage](/fr/voice/voices), [Synchronisation labiale](/fr/voice/lipsync) |
| <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">Contextes</Ui> | Pluriels, genres, ordinaux | [Contextes](/fr/writing/contexts) |
| <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">Suggestions</Ui> | Déclencheurs | [Suggestions](/fr/writing/suggestions) |
| <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">Tâches personnalisées</Ui> | Tâches de LLM du projet | [Tâches LLM](/fr/ai/llm-tasks#custom) |
| <Ui i18n="feature.codeScan" en="Code scanner">Scanner de code</Ui> | Dossier source, expressions | [Scanner de code](/fr/translation/code-scan) |
| <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">Exportateurs</Ui> | Destinations de l'export | [Export des scènes](/fr/scenes/graph-export) |
| <Ui i18n="common.dictionary" en="Dictionary">Dictionnaire</Ui> | Vocabulaire imposé aux textes | |
| <Ui i18n="common.images" en="Images">Images</Ui> | Qualité et poids des captures | [Propriétés](/fr/writing/properties) |
| <Ui i18n="panel.projectSettings.sectionHistory" en="History">Historique</Ui> | Versions gardées par texte | [Historique](/fr/writing/text-history) |

## Transfert {#transfer}

<Ui i18n="panel.appSettings.title" en="App settings">Paramètres globaux</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">Sauvegarde</Ui> → <Ui i18n="appSettings.projectConfigurationTransfer" en="Project configuration">Configuration du projet</Ui> enregistre les réglages d'un projet, sans son contenu, pour les reposer sur un autre.

- Une case par sujet : seuls les sujets cochés partent et reviennent.
- Les clés, les textes, les scènes, les prises et les images ne partent jamais.

## Pages liées {#related}

<PageCards pages="settings/app-settings getting-started/project-file writing/variables scenes/graph-export translation/localization" />
