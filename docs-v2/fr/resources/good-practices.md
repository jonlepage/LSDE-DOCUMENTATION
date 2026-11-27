---
title: "Bonnes pratiques"
description: "Nommage des clés, textes traduisibles, contexte pour traducteurs et LLM, projet tenu avec le dépôt du jeu."
outline: [2, 3]
verified: "2.9.1"
---

# Bonnes pratiques

## Clés {#keys}

- Un chemin qui se lit sans le code : `ui.menus.new_game.label`. La tâche <Ui i18n="task.fill" en="Fill in">Remplir</Ui> s'en sert pour écrire le texte.
- Le premier segment est l'espace de noms : il devient le fichier de langue. Voir [Nommage des clés](/fr/writing/key-naming).
- Une clé s'écrit en toutes lettres dans le code : `` t(`items.${id}.name`) `` échappe au [scanner](/fr/translation/code-scan). Une table qui associe chaque valeur à sa clé complète garde le lien.
- Un champ de données au nom unique, comme `i18nKey`, se retrouve par une expression ; `key` désigne n'importe quoi.

| À éviter | Défaut |
|---|---|
| `game.events.001` | Trop vague : où sert cet événement ? |
| `scenes.scenes_harbor.intro` | Le chemin se répète |
| `ui.menus.new_game_label` | Le dernier segment colle deux informations |

## Textes {#writing}

- Une phrase entière par clé : jamais deux clés mises bout à bout, ni un texte découpé par `split()`. L'ordre des mots change d'une langue à l'autre.
- Un texte compréhensible hors de son écran : « Continuer vers le paiement » plutôt que « Cliquez ici ».
- Des marqueurs nommés, `{{count}}` plutôt que `{0}`. Une balise porte un identifiant, `<img id=1/>`, jamais un style.
- Pas d'idiome ni de jeu de mots dans un texte générique.
- Les pluriels et les genres en variantes (`_one`, `_female`), pas en code : chaque langue écrit toutes ses formes. Voir [Contextes](/fr/writing/contexts).

## Contexte {#context}

| Support | Contenu |
|---|---|
| [Note](/fr/writing/notes) | Ce qui se passe et le ton de la réplique |
| [Propriété](/fr/writing/properties) | Une contrainte d'affichage, une capture de l'écran |
| [Fiche](/fr/writing/variables) | Le personnage et sa façon de parler |
| [Tâche personnalisée](/fr/ai/llm-tasks#custom) | Les contextes joints à la requête du LLM |

## Projet et dépôt {#project}

- Rangez le `.lsde` dans le dépôt du jeu, et cochez <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">Copie décompressée</Ui> pour lire les différences dans Git.
- Réglez un exportateur sur l'enregistrement : les fichiers du jeu suivent le projet. Voir [Export des scènes](/fr/scenes/graph-export).
- Allumez la surveillance des [incohérences](/fr/translation/cross-language-checks) : un jeton perdu se voit avant le jeu.
- Validez les traductions relues : elles ne se modifient plus par erreur. Voir [Approbation](/fr/translation/translation-status).
- Réimportez les fichiers du jeu avant de créer les clés que le scanner dit manquantes.

## Pages liées {#related}

<PageCards pages="writing/key-naming writing/contexts writing/notes translation/code-scan translation/cross-language-checks" />
