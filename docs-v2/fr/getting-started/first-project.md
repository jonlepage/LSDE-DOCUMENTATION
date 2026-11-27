---
title: "Premier projet"
description: "Créer un projet, vérifier ses langues, créer des clés, exporter les fichiers du jeu."
outline: [2, 3]
verified: "2.9.1"
---

# Premier projet

Les étapes de l'écran d'accueil aux fichiers du jeu. Rien n'est écrit dans le dossier du jeu avant l'export.

## 1. Créer le projet {#create}

<DocShot id="first-project/new-project" alt="Fenêtre Créer un projet" />

<Ui i18n="welcome.card.newProject.title" en="New project">Nouveau projet</Ui> sur l'écran d'accueil, puis :

<Steps>

1. <Ui i18n="modal.newProject.nameLabel" en="Project name">Nom du projet</Ui> <Zone for="first-project/new-project" n="1" />.
2. <Ui i18n="modal.newProject.popularLocales" en="Start with the most widely used languages">Démarrer avec les langues les plus répandues</Ui> <Zone for="first-project/new-project" n="2" /> : facultatif.
3. Technologie du jeu <Zone for="first-project/new-project" n="3" /> : elle fixe le format des fichiers.
4. <Ui i18n="modal.newProject.genresTitle" en="Project template">Modèle de projet</Ui> <Zone for="first-project/new-project" n="4" /> : les réglages de départ selon le type de jeu.
5. <Ui i18n="modal.newProject.variantTitle" en="Text format">Format des textes</Ui> <Zone for="first-project/new-project" n="5" />, si la technologie en propose plusieurs.
6. <Ui i18n="common.create" en="Create">Créer</Ui> <Zone for="first-project/new-project" n="6" />.

</Steps>

Le projet reçoit les deux langues de travail de l'écran d'accueil. La n° 1 devient la langue de référence.

## 2. Vérifier les langues {#languages}

<DocShot id="first-project/languages" alt="Langues du projet dans le panneau Localisations" />

Panneau <Ui i18n="panel.localization.title" en="Localization">Localisations</Ui> :

1. <Ui i18n="panel.localization.referenceLocale" en="Main language">Langue principale</Ui> <Zone for="first-project/languages" n="1" /> : la langue de référence, celle d'où l'on traduit.
2. <Ui i18n="panel.localization.addLocale" en="Install a language">Installer une langue</Ui> <Zone for="first-project/languages" n="2" />.
3. Langues du projet <Zone for="first-project/languages" n="3" /> : glissez pour réordonner. L'ordre est celui des lignes de l'éditeur.

## 3. Créer les clés {#keys}

[Arbre des clés](/fr/writing/keys-tree) → <Ui i18n="common.newKey" en="New key…">Nouvelle clé…</Ui>. Un chemin comme `menu.options.audio` crée les dossiers manquants.

::: warning Nommer avant de créer
Le code du jeu appelle la clé par son chemin. Voir [Nommage des clés](/fr/writing/key-naming).
:::

## 4. Écrire {#write}

Sélectionnez une clé : l'[éditeur de dialogue](/fr/writing/dialog-editor) affiche une ligne par langue.

## 5. Exporter {#export}

<DocShot id="first-project/export" alt="Espace de noms, fichiers par langue et export" />

1. Pour chaque espace de noms <Zone for="first-project/export" n="1" />, renseignez le chemin du fichier de chaque langue <Zone for="first-project/export" n="2" />.
2. <Ui i18n="panel.localization.export" en="Export files">Exporter les fichiers</Ui> <Zone for="first-project/export" n="3" />.

Le jeu a déjà des fichiers ? <Ui i18n="panel.localization.smartImport" en="Smart import">Importation intelligente</Ui> les lit. Voir [Localisation](/fr/translation/localization).

## 6. Enregistrer {#save}

<kbd>Ctrl</kbd> + <kbd>S</kbd>. Le premier enregistrement demande où ranger le `.lsde`. Voir [Fichier projet](/fr/getting-started/project-file).

## Pages liées {#related}

<PageCards pages="writing/keys-tree writing/key-naming writing/dialog-editor translation/localization" />
