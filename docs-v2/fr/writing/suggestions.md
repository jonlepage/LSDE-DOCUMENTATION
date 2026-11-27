---
title: "Suggestions"
description: "Liste de choix au caret sur une touche déclencheuse : clés, fiches, tags audio, texte inséré autour."
outline: [2, 3]
verified: "2.9.1"
---

# Suggestions

Une touche déclencheuse ouvre une liste de choix au caret ; l'entrée choisie remplace le caractère tapé. La liste s'ouvre dans l'éditeur de dialogue, les voix et les blocs des scènes.

## La liste {#list}

<DocShot id="suggestions/list" alt="Liste ouverte par la touche $ au bout d'une réplique, avec le bloc de détail" />

<ShotLegend for="suggestions/list">

1. <Ui i18n="suggest.search" en="Filter…">Filtrer…</Ui> : la recherche par sous-séquence, où `mnt` trouve `menu.title`.
2. La valeur insérée : le chemin d'une clé, ou le premier tag d'une fiche.
3. Le détail de l'entrée : le texte de la clé dans la langue de référence, ou la note de la fiche. <kbd>Ctrl</kbd> + <kbd>Espace</kbd> l'affiche ou le masque.

</ShotLegend>

| Touche | Effet |
|---|---|
| <kbd>Entrée</kbd> | Insère l'entrée. |
| <kbd>Échap</kbd> | Ferme la liste ; le caractère tapé reste. |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | Après une insertion, retire l'entrée et rend le caractère. |

## Déclencheurs {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">Paramètres du projet</Ui> → <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">Suggestions</Ui>.

<DocShot id="suggestions/settings" alt="Section Suggestions des paramètres du projet, premier déclencheur déplié" />

<ShotLegend for="suggestions/settings">

1. <Ui i18n="panel.projectSettings.suggestEnabledHint" en="Active">Actif</Ui> : décoché, la touche n'ouvre plus rien.
2. Le nom du déclencheur.
3. <Ui i18n="panel.projectSettings.suggestRowKeystroke" en="Keystroke">Frappe</Ui> : le caractère, et les modificateurs exigés.
4. <Ui i18n="panel.projectSettings.suggestRowInsert" en="Insertion">Insertion</Ui> : le texte écrit avant et après l'entrée.
5. <Ui i18n="panel.projectSettings.suggestRowSources" en="Sources">Sources</Ui> : <Ui i18n="suggest.groupProjectKeys" en="Project keys">Clés du projet</Ui>, <Ui i18n="suggest.audioTagsToken" en="Audio tags">Tags audio</Ui>, ou une catégorie de fiches. L'ordre des pastilles est celui des groupes dans la liste.
6. <Ui i18n="panel.projectSettings.suggestRowLocales" en="Languages">Langues</Ui> où la touche ouvre la liste. Un clic droit ne garde que cette langue.
7. La poignée pour réordonner, et la suppression.
8. <Ui i18n="common.trigger" en="Trigger">Déclencheur</Ui> : ajoute un déclencheur vide.

</ShotLegend>

## Règle de frappe {#matching}

- Un modificateur coché est exigé.
- Décochés, <kbd>Maj</kbd> et <kbd>AltGr</kbd> restent tolérés : `$` et `{` se tapent ainsi selon le clavier.
- <kbd>Ctrl</kbd> ou <kbd>Alt</kbd> seul n'ouvre jamais la liste : <kbd>Ctrl</kbd> + <kbd>V</kbd> reste un collage.
- Quand plusieurs déclencheurs correspondent, le plus exigeant gagne, puis le premier de la liste.

## Projet neuf {#defaults}

| Touche | Sources | Insertion |
|---|---|---|
| `$` | <Ui i18n="suggest.groupProjectKeys" en="Project keys">Clés du projet</Ui> | `$t(…)` |
| `<` | Aucune | `<…/>` |
| `#` | Aucune | L'entrée seule |

<Ui i18n="common.restoreDefaults" en="Restore defaults">Rétablir les valeurs par défaut</Ui>, dans le menu « … », ramène ces trois déclencheurs.

## Détails {#good-to-know}

- Une fiche sans tag ou désactivée n'apparaît pas dans la liste.
- Quand toutes les langues sont cochées, les langues ajoutées plus tard le sont aussi.
- Les déclencheurs sont enregistrés dans le projet. L'affichage du détail est un réglage personnel : <Ui i18n="appSettings.suggestionDetails" en="Details during a suggestion">Détails pendant une suggestion</Ui>, dans les paramètres de l'application.

## Pages liées {#related}

<PageCards pages="writing/dialog-editor writing/variables writing/keys-tree voice/voices settings/project-settings settings/app-settings" />
