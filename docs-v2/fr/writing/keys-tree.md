---
title: "Arbre des clés"
description: "Créer, renommer, déplacer et filtrer les clés du projet."
outline: [2, 3]
verified: "2.9.1"
---

# Arbre des clés

L'arbre range les textes du projet en dossiers.

- Une **clé** est un texte, désigné par un chemin à points : `menu.options.audio`.
- Les segments avant le dernier sont des **dossiers**. Ceux du premier niveau sont les **espaces de noms**.

<DocShot id="keys-tree/in-window" dim alt="Fenêtre de LSDE, arbre des clés à gauche" />

## Le panneau {#anatomy}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/overview" alt="Panneau de l'arbre des clés, onze zones numérotées" />
</template>

<ShotLegend for="keys-tree/overview">

1. <Ui i18n="panel.keysTree.filters" icon="FILTER" en="Filters">Filtres</Ui>
2. <Ui i18n="panel.keysTree.flatPaths" icon="FLAT_LIST" en="Show full paths, without folders">Afficher les chemins complets, sans les dossiers</Ui>
3. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">Nouvelle clé…</Ui>
4. <Ui i18n="panel.keysTree.newFolder" icon="FOLDER_COMPACT" en="New folder…">Nouveau dossier…</Ui>
5. <Ui i18n="panel.keysTree.collapseAll" icon="COLLAPSE_ALL" en="Collapse around the selection">Replier autour de la sélection</Ui>. Un clic droit replie tout l'arbre.
6. Le champ de recherche.
7. <Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES" en="Search inside key texts, not their names">Chercher dans les textes des clés, pas dans leurs noms</Ui>
8. <Ui i18n="common.matchCase" icon="MATCH_CASE" en="Match case">Respecter la casse</Ui> et <Ui i18n="common.regularExpression" icon="USE_REGEX" en="Regular expression">Expression régulière</Ui>
9. L'étoile marque un espace de noms.
10. Le crochet vert : la traduction est validée dans toutes les langues. Voir [Approbation](/fr/translation/translation-status).
11. La clé sélectionnée.

</ShotLegend>
</SideBySide>

La barre d'outils n'apparaît qu'au survol du panneau.

## Créer une clé ou un dossier {#create}

<DocShot id="keys-tree/create-key" alt="Fenêtre Nouvelle clé" />

<Steps>

1. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">Nouvelle clé…</Ui>, ou clic droit sur une ligne. La fenêtre part de la ligne sélectionnée.
2. <Ui i18n="common.key" en="Key">Clé</Ui> ou <Ui i18n="common.folder" en="Folder">Dossier</Ui> <Zone for="keys-tree/create-key" n="1" />.
3. <Ui i18n="modal.newKey.domain" en="Domain">Domaine</Ui> <Zone for="keys-tree/create-key" n="2" /> : l'espace de noms qui reçoit la clé.
4. <Ui i18n="modal.newKey.path" en="Structure path">Chemin de structure</Ui> <Zone for="keys-tree/create-key" n="3" />. Les dossiers manquants sont créés.
5. <Ui i18n="common.create" en="Create">Créer</Ui> <Zone for="keys-tree/create-key" n="5" /> ou <kbd>Entrée</kbd>.

</Steps>

<Ui i18n="modal.newKey.keepOpen" en="Keep going">Enchaîner</Ui> <Zone for="keys-tree/create-key" n="4" /> garde la fenêtre ouverte pour créer plusieurs clés à la suite. Les règles d'un chemin sont dans [Nommage des clés](/fr/writing/key-naming).

### Gabarits {#templates}

Un chemin peut contenir des variables `${nom}` <Zone for="keys-tree/create-template" n="1" />, avec leurs valeurs séparées par des virgules <Zone for="keys-tree/create-template" n="2" />. Une clé est créée par combinaison <Zone for="keys-tree/create-template" n="3" />.

<DocShot id="keys-tree/create-template" alt="Gabarit à deux variables, quatre clés à créer" />

```text
ui.${screen}.${action}     screen = title,pause     action = open,close

→ ui.title.open   ui.title.close   ui.pause.open   ui.pause.close
```

## Chercher {#search}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/search" alt="Recherche par nom dans l'arbre des clés" />
</template>

L'arbre garde les lignes trouvées <Zone for="keys-tree/search" n="1" /> et leurs dossiers parents. Un dossier trouvé montre son contenu.

<Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">Chercher dans les textes des clés, pas dans leurs noms</Ui> cherche dans toutes les langues du projet.

</SideBySide>

## Filtrer {#filters}

<SideBySide media="right" width="330px">
<template #media>
<DocShot id="keys-tree/filters" alt="Liste des filtres de l'arbre des clés" />
</template>

Les filtres cochés se cumulent. Un clic droit sur l'entonnoir <Zone for="keys-tree/filters" n="1" /> les éteint tous ; un second clic droit les rallume.

</SideBySide>

| Filtre | Clés gardées |
|---|---|
| <Ui i18n="panel.keysTree.filterMissing" icon="GLOBE">Traduction manquante</Ui> | Une langue est vide. Les codes des langues vides s'affichent au bout de la ligne. |
| <Ui i18n="panel.keysTree.filterTasks" icon="RUNNING">Tâche en cours</Ui> | Une tâche de LLM les vise : en attente, en cours ou revenue. |
| <Ui i18n="panel.keysTree.filterDeadKeys" icon="KEY_UNUSED">Clés mortes</Ui> | Le code du jeu ne les appelle pas, d'après le dernier [balayage](/fr/translation/code-scan). |
| <Ui i18n="panel.keysTree.filterOutdated" icon="HISTORY">Traductions périmées</Ui> | Le texte de référence a changé depuis la traduction. |
| <Ui i18n="panel.keysTree.filterDivergent" icon="WARNING">Langues discordantes</Ui> | Les langues ne portent pas les mêmes jetons. |
| <Ui i18n="panel.keysTree.filterDuplicateNames" icon="BLUEPRINT_NAMING">Noms en double</Ui> | Le dernier segment existe ailleurs dans l'arbre. |

## Clavier {#keyboard}

| Touche | Effet |
|---|---|
| <kbd>→</kbd> | Déplie le dossier, puis descend dedans |
| <kbd>←</kbd> | Replie le dossier, ou remonte au parent |
| <kbd>F2</kbd> | Renomme la ligne |
| <kbd>Suppr</kbd> | Supprime la sélection, après confirmation |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | Copie le chemin de la clé |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> | Sélectionne les clés affichées, sans les dossiers |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> · <kbd>Ctrl</kbd> + <kbd>Y</kbd> | Annule ou rétablit un geste sur l'arbre |
| <kbd>Maj</kbd> + clic | Sélectionne une plage de lignes |

## Déplacer {#move}

| Lâchée sur | La clé va |
|---|---|
| le centre d'un dossier | dans ce dossier, à la fin |
| le bord haut ou bas d'une ligne | à cette place, dans le même dossier |
| le centre d'une clé | juste après elle |
| le vide sous l'arbre | à la racine |

Si le nom existe déjà à l'arrivée, la clé déplacée est renommée.

## Menu contextuel {#context-menu}

<SideBySide media="left" width="380px">
<template #media>
<DocShot id="keys-tree/context-menu" alt="Menu contextuel d'une clé" />
</template>

<ShotLegend for="keys-tree/context-menu">

1. <Ui i18n="common.rename" en="Rename">Renommer</Ui>. Sur un dossier, renomme le chemin de tout son contenu.
2. <Ui i18n="keyMenu.createVariants" en="Create contexts…">Créer des contextes…</Ui> Voir [Contextes](/fr/writing/contexts).
3. <Ui i18n="common.copyKey" en="Copy key">Copier la clé</Ui> : copie le chemin complet.
4. <Ui i18n="keyMenu.batchTasks" en="Batch tasks">Tâches par lot</Ui> : traduire, corriger ou résumer la sélection. Voir [Tâches LLM](/fr/ai/llm-tasks).
5. <Ui i18n="common.delete" en="Delete">Supprimer</Ui>, après confirmation. <kbd>Ctrl</kbd> + <kbd>Z</kbd> annule.

</ShotLegend>
</SideBySide>

::: warning Renommer ne touche pas le code du jeu
Le code garde l'ancien chemin. Le [scanner de code](/fr/translation/code-scan) montre où une clé est appelée.
:::

## Pages liées {#related}

<PageCards pages="writing/key-naming writing/dialog-editor writing/contexts translation/translation-status translation/code-scan ai/llm-tasks" />
