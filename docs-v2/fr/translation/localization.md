---
title: "Localisation"
description: "Fichiers de traduction du jeu : technologie, importation intelligente, chemins par espace de noms et langue, format, export."
outline: [2, 3]
verified: "2.9.1"
---

# Localisation

Le panneau <Ui i18n="panel.localization.title" en="Localization">Localisations</Ui> lit les fichiers de traduction du jeu à l'import et les réécrit à l'export. Chaque espace de noms a un fichier par langue.

## Technologie et import {#import}

<DocShot id="localization/hero" alt="Haut du panneau Localisations : technologie, format, documentation et importation intelligente" />

<ShotLegend for="localization/hero">

1. La technologie du jeu : i18next, Unity, Godot, Unreal Engine, RPG Maker, GameMaker, Roblox, SugarCube 2…
2. Le format de cette technologie (CSV, XLIFF, JSON…), quand elle en a plusieurs.
3. La documentation de la technologie choisie.
4. <Ui i18n="panel.localization.smartImport" en="Smart import">Importation intelligente</Ui> : choisir le dossier des fichiers de traduction.
5. <Ui i18n="panel.localization.advanced" en="Advanced options">Options avancées</Ui> : le motif des chemins et le format des fichiers.

</ShotLegend>

Avant d'écrire quoi que ce soit, l'import affiche les clés, langues et espaces de noms trouvés.

::: warning L'import remplace
<Ui i18n="panel.localization.importReplace" en="Replace and import">Remplacer et importer</Ui> remplace toutes les clés du projet. L'écran liste d'abord les clés qui disparaîtront et celles qui perdront leurs propriétés.
:::

## Chemins et export {#export}

<DocShot id="first-project/export" alt="Un espace de nom, un chemin de fichier par langue, et le bouton Exporter les fichiers" />

<ShotLegend for="first-project/export">

1. Un espace de noms, avec le nombre de fichiers assignés.
2. Un chemin par langue. <Ui i18n="panel.localization.pathPlaceholder" en="No file">Aucun fichier</Ui> : cette langue ne sera pas écrite. Un clic droit efface le chemin.
3. <Ui i18n="panel.localization.export" en="Export files">Exporter les fichiers</Ui> écrit chaque fichier à son chemin.

</ShotLegend>

| Action | Effet |
|---|---|
| <Ui i18n="panel.localization.fillAll" en="Fill every namespace path from one folder">Renseigner les chemins de tous les espaces de nom depuis un dossier</Ui> | Remplit tous les chemins d'après le motif, sans rien écrire. |
| <Ui i18n="common.exportAs" en="Export as…">Exporter sous…</Ui> | Écrit les mêmes fichiers dans un autre dossier, sans changer les chemins. |

Deux fichiers qui écriraient au même endroit bloquent l'export.

## Format {#format}

<Ui i18n="panel.localization.advanced" en="Advanced options">Options avancées</Ui> règle le format pour ce projet :

| Réglage | Valeurs |
|---|---|
| Motif des chemins | avec les jetons `{locale}` et `{namespace}` |
| <Ui i18n="panel.localization.flag.keyNesting" en="Key structure">Structure des clés</Ui> | objets imbriqués ou clés à points |
| Fichier | <Ui i18n="panel.localization.flag.jsonIndentation" en="Indentation">Indentation</Ui>, <Ui i18n="panel.localization.flag.lineEnding" en="EOL">EOL</Ui>, <Ui i18n="panel.localization.flag.finalNewline" en="Final newline">Saut de ligne final</Ui>, <Ui i18n="panel.localization.flag.byteOrderMark" en="BOM (UTF-8)">BOM (UTF-8)</Ui> |
| Contenu | <Ui i18n="panel.localization.flag.writeKeysWithoutTranslation" en="Write untranslated keys">Écrire les clés sans traduction</Ui>, <Ui i18n="panel.localization.flag.sortKeysAlphabetically" en="Sort keys">Trier les clés</Ui> |

Un aperçu montre côte à côte <Ui i18n="panel.localization.previewWrites" en="What LSDE will write">Ce que LSDE écrira</Ui> et <Ui i18n="panel.localization.previewReads" en="What it understands from it">Ce qu'il y comprend</Ui>, sur un fichier du projet ou sur un fichier collé.

## Détails {#good-to-know}

- Les textes des scènes partent sous l'espace de noms `__blueprints__`.
- Pour plusieurs destinations, ou les traductions validées seulement, utilisez un exportateur : [Export des scènes](/fr/scenes/graph-export).

## Pages liées {#related}

<PageCards pages="getting-started/first-project writing/key-naming scenes/graph-export translation/translation-status integration/unity" />
