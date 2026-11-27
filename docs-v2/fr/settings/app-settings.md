---
title: "Paramètres de l'application"
description: "Réglages du poste, communs à tous les projets, section par section, et transfert de configuration."
outline: [2, 3]
verified: "2.9.1"
---

# Paramètres de l'application

Les réglages qui suivent la personne, sur ce poste, jamais dans un `.lsde`. Ils ne touchent aucune donnée de projet.

<DocShot id="app-settings/screen" alt="Écran Paramètres globaux : la liste des sections" />

<ShotLegend for="app-settings/screen">

1. Les sections. La dernière ouverte est retenue d'une séance à l'autre.

</ShotLegend>

## Sections {#sections}

| Section | Contenu | Page |
|---|---|---|
| <Ui i18n="panel.appSettings.sectionGeneral" en="General">Général</Ui> | Compaction, durée des messages, compteurs du pied, pont MCP, masquer les LLM | [MCP](/fr/ai/mcp#settings) |
| <Ui i18n="common.appearance" en="Appearance">Apparence</Ui> | Thème, couleurs, densité | [Espace de travail](/fr/getting-started/workspace) |
| <Ui i18n="panel.appSettings.sectionTypography" en="Typography">Typographie</Ui> | Polices, tailles, graisses, interligne | |
| <Ui i18n="common.languages" en="Languages">Langues</Ui> | Les deux langues de travail ; la n° 1 est celle de l'interface, <kbd>F1</kbd> les échange | [Premier projet](/fr/getting-started/first-project) |
| <Ui i18n="panel.appSettings.sectionExternalEditor" en="External editor">Éditeur externe</Ui> | Logiciel ouvert depuis le scanner | [Scanner de code](/fr/translation/code-scan) |
| <Ui i18n="feature.codeScan" en="Code scanner">Scanner de code</Ui> | Plafonds du balayage | [Scanner de code](/fr/translation/code-scan) |
| <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">Fournisseurs IA</Ui> | Clés d'API, modèles, LLM par défaut | [Fournisseurs LLM](/fr/ai/llm-providers) |
| <Ui i18n="common.aiTasks" en="AI tasks">Tâches IA</Ui> | Consignes, message système | [Tâches LLM](/fr/ai/llm-tasks) |
| <Ui i18n="panel.appSettings.sectionSpelling" en="Spelling">Orthographe</Ui> | Langues vérifiées, mots acceptés | |
| <Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> | Copie décompressée | [Fichier projet](/fr/getting-started/project-file#git) |
| <Ui i18n="panel.appSettings.sectionBackup" en="Backup">Sauvegarde</Ui> | Sauvegardes, transfert de configuration | [Fichier projet](/fr/getting-started/project-file) |

## Transfert {#transfer}

<Ui i18n="panel.appSettings.sectionBackup" en="Backup">Sauvegarde</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">Configuration du logiciel</Ui> écrit les réglages dans un fichier JSON, lisible et modifiable.

- Une case par sujet : ce qui n'est pas coché n'est pas touché, à l'export comme à l'import.
- Les clés d'API restent dans le coffre du poste.
- L'import accepte aussi le fichier exporté par la V1.

## Pages liées {#related}

<PageCards pages="settings/project-settings ai/llm-providers getting-started/workspace getting-started/project-file settings/event-log" />
