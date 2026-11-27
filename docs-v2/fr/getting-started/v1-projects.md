---
title: "Projets V1"
description: "Ouvrir un projet de la V1 : conversion, éléments non repris, fichier d'origine intact."
outline: [2, 3]
verified: "2.9.1"
---

# Projets V1

Un `.lsde` de la V1 s'ouvre comme un projet ordinaire et se convertit. Le fichier d'origine n'est jamais modifié.

## Ouvrir {#open}

<Steps>

1. <Ui i18n="menuItem.openProject" en="Open project…">Ouvrir un projet…</Ui> ou <Ui i18n="welcome.card.loadProject.title" en="Load a project">Charger un projet</Ui>.
2. Un message confirme la reprise et liste ce qui n'a pas suivi.
3. <kbd>Ctrl</kbd> + <kbd>S</kbd> demande où enregistrer le nouveau fichier V2.

</Steps>

::: warning Version minimale : 1.2
Un fichier plus ancien est refusé : ouvrez-le et réenregistrez-le d'abord dans la V1.
:::

## Conversion {#converted}

| V1 | LSDE 2 |
|---|---|
| Clés, textes, ordre de l'arbre | Identiques |
| Métadonnées | [Propriétés](/fr/writing/properties) |
| Motifs de texte | Décorateurs |
| Variables | [Fiches](/fr/writing/variables) ; leur type devient une catégorie |
| Groupes de contextes | [Contextes](/fr/writing/contexts) |
| Langues | [Localisation](/fr/translation/localization) |
| Validations, dates | [Approbation](/fr/translation/translation-status) |
| Historique des textes | [Historique](/fr/writing/text-history), sans dates : la V1 n'en gardait pas |
| Dictionnaire du correcteur | Dictionnaire du projet |
| Scanner de code | [Scanner de code](/fr/translation/code-scan) |
| Blueprints, signatures | [Blueprints](/fr/scenes/blueprints) ; les signatures deviennent des fonctions |

## Non repris {#not-converted}

- Les voix et leurs fichiers audio.
- Les modèles de blocs et les préréglages de génération.
- Les captures attachées à un bloc.
- Les scripts d'import et d'export en JavaScript : le projet s'ouvre avec la technologie « format personnalisé ».

## Configuration de la V1 {#configuration}

La typographie, le correcteur et les comptes de LLM se reprennent à part. <Ui i18n="panel.appSettings.title" en="App settings">Paramètres globaux</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">Configuration du logiciel</Ui> → <Ui i18n="appSettings.configurationImport" en="Import…">Importer…</Ui> : choisissez le fichier exporté par la V1.

## Pages liées {#related}

<PageCards pages="getting-started/project-file getting-started/welcome-screen settings/app-settings" />
