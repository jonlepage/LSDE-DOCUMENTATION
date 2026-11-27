---
title: "Introduction"
description: "LSDE : éditeur de bureau pour les clés de traduction, les dialogues, les scènes et le doublage d'un jeu."
outline: [2, 3]
verified: "2.9.1"
---

# Introduction

LSDE est un éditeur de bureau pour le texte d'un jeu : clés de traduction, dialogues, scènes ramifiées et doublage. Il lit et écrit les fichiers que le moteur du jeu utilise.

- Un projet tient dans un seul fichier `.lsde`, qui se versionne.
- Les LLM fonctionnent avec vos propres clés d'API.
- LSDE fonctionne sous Windows.

<DocShot id="blueprints/scene" alt="Une scène dans le canevas : une réplique, un choix à deux options, deux réponses et une note" />

## Fonctions {#scope}

| Fonction | Pages |
|---|---|
| Clés et répliques | [Arbre des clés](/fr/writing/keys-tree), [Éditeur de dialogue](/fr/writing/dialog-editor) |
| Personnages, objets, lieux | [Fiches](/fr/writing/variables) |
| Pluriels, genres, variantes | [Contextes](/fr/writing/contexts) |
| Scènes ramifiées | [Blueprints](/fr/scenes/blueprints), [Lecteur de scène](/fr/scenes/blueprint-reader) |
| Fichiers du jeu | [Localisation](/fr/translation/localization), [Export des scènes](/fr/scenes/graph-export) |
| Traduction et validation | [Traduction LLM](/fr/translation/translate-with-llm), [Approbation](/fr/translation/translation-status) |
| Doublage | [Doublage](/fr/voice/voices), [Synchronisation labiale](/fr/voice/lipsync) |
| Pilotage par un agent | [MCP](/fr/ai/mcp) |

## Pour commencer {#next}

<PageCards pages="getting-started/installation getting-started/first-project getting-started/workspace writing/keys-tree" />
