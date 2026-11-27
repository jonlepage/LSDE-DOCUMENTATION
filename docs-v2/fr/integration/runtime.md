---
title: "Runtime LSDEDE"
description: "Moteur d'exécution des scènes exportées, en TypeScript, C#, C++ ou GDScript."
outline: [2, 3]
verified: "2.9.1"
---

# Runtime LSDEDE

LSDEDE charge le JSON `lsde-blueprints` et parcourt le graphe des scènes dans le jeu. Le jeu affiche ; le runtime lui dit quoi afficher par des fonctions de rappel. Il existe en TypeScript, C#, C++ et GDScript, sans dépendance.

## Entrées {#input}

| Fichier | Source |
|---|---|
| Les scènes en JSON | [Export des scènes](/fr/scenes/graph-export) |
| L'interface typée | Une option de l'exportateur |
| Les textes par langue | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">Écrire les textes à part</Ui> |

Les conditions et les actions appellent des fonctions que le jeu fournit au runtime.

## Rôles {#roles}

| | Rôle |
|---|---|
| LSDE | Écrit le graphe et le rejoue sans le jeu ([Lecteur de scène](/fr/scenes/blueprint-reader)) |
| Runtime | Parcourt le même graphe dans le jeu, avec les vraies valeurs |
| Jeu | Affiche la boîte de dialogue, les choix, le portrait et la voix |

## Ressources {#resources}

- [Documentation du runtime](https://jonlepage.github.io/LS-Dialog-Editor-Engine/)
- [Guide complet pour un LLM](https://jonlepage.github.io/LS-Dialog-Editor-Engine/llm-full-guide.txt)
- [Démo TypeScript](https://jonlepage.github.io/LSDEDE-DEMO-TS/)
- [Démo Unity](https://jonlepage.github.io/LSDEDE-runtime/)

## Pages liées {#related}

<PageCards pages="scenes/graph-export scenes/blueprints scenes/blueprint-reader integration/unity integration/godot" />
