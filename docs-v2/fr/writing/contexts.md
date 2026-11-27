---
title: "Contextes"
description: "Décliner une clé par nombre, genre ou autre donnée du jeu, avec les suffixes du moteur."
outline: [2, 3]
verified: "2.9.1"
---

# Contextes

Une variante est une clé dont le dernier segment finit par un affixe : `menu.save_one`, `menu.save_female`. LSDE lit ces affixes comme le moteur i18n du jeu.

Un projet neuf reçoit trois groupes : genre, booléen et pluriel. Ils se règlent dans <Ui i18n="panel.projectSettings.title" en="Project settings">Paramètres du projet</Ui> → <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">Contextes</Ui>.

## Groupes {#groups}

<DocShot id="contexts/settings" alt="Section Contextes : aperçu d'une clé déclinée et trois groupes" />

<ShotLegend for="contexts/settings">

1. L'aperçu d'une clé composée avec chaque groupe, et le nombre de clés à contexte du projet.
2. <Ui i18n="contextSettings.add" en="Add a group">Ajouter un groupe</Ui> : un groupe vide, ou un modèle (pluriels, ordinaux, genre…).
3. <Ui i18n="contextSettings.enabled" en="Read this affix in keys">Lire cet affixe dans les clés</Ui> : décoché, ces clés se lisent comme des clés ordinaires.
4. Le nom court, affiché sur les pastilles, et le nom du groupe.
5. La couleur du groupe, reprise sur ses pastilles.
6. Monter, descendre, dupliquer, supprimer. Supprimer un groupe ne supprime aucune clé.
7. Les valeurs : les affixes reconnus.
8. Le nombre de clés qui portent un affixe du groupe.
9. <Ui i18n="contextSettings.llmDescription" en="Description for the LLM">Description pour le LLM</Ui> : ce que le groupe veut dire dans ce projet. Elle ne part jamais dans le jeu.
10. <Ui i18n="common.advanced" en="Advanced">Avancé</Ui> : source des valeurs, séparateur, variante sans affixe.

</ShotLegend>

L'ordre des groupes est l'ordre des affixes dans la clé. i18next attend le pluriel en dernier : `clé_male_one`.

### Avancé {#advanced}

<DocShot id="contexts/advanced" alt="Groupe Pluriels avec ses réglages avancés dépliés" />

<ShotLegend for="contexts/advanced">

1. Les valeurs d'un groupe CLDR, déduites des langues du projet.
2. <Ui i18n="common.values" en="Values">Valeurs</Ui> : <Ui i18n="contextSettings.sourceList" en="List written here">Liste écrite ici</Ui>, <Ui i18n="contextSettings.sourceCldrCardinal" en="Language plurals (CLDR)">Pluriels de la langue (CLDR)</Ui>, <Ui i18n="contextSettings.sourceCldrOrdinal" en="Language ordinals (CLDR)">Ordinaux de la langue (CLDR)</Ui>.
3. <Ui i18n="common.separator" en="Separator">Séparateur</Ui> : ce qui précède l'affixe, `_` chez i18next. Un point est refusé.
4. <Ui i18n="contextSettings.allowsAbsentValue" en="The variant without this affix is legitimate">La variante sans cet affixe est légitime</Ui> : la clé sans affixe sert de repli au moteur.

</ShotLegend>

## Décliner une clé {#decline}

Clic droit sur une clé → <Ui i18n="keyMenu.createVariants" en="Create contexts…">Créer des contextes…</Ui>.

<DocShot id="contexts/modal" alt="Fenêtre Créer des contextes : une colonne par groupe et l'aperçu des clés" />

<ShotLegend for="contexts/modal">

1. La case du groupe coche ou décoche toutes ses valeurs.
2. <Ui i18n="contextVariants.absentValue" en="(none)">(aucune)</Ui> : produit aussi la clé sans cet affixe.
3. L'aperçu des clés créées, existantes et supprimées.
4. Le bouton compte ce qui sera réellement créé et supprimé.

</ShotLegend>

Cocher crée une variante, décocher la supprime. Les variantes qui contiennent du texte sont signalées avant la suppression.

## Arbre et éditeur {#display}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="contexts/tree" alt="Arbre des clés : une clé de base et ses variantes de pluriel dépliées" />
</template>

<ShotLegend for="contexts/tree">

1. La pastille d'une clé de base : lettre du groupe et nombre de variantes. Un clic les déplie.
2. Les variantes, rangées sous leur clé de base.
3. Une autre clé de base, ses variantes repliées.

</ShotLegend>

Un clic droit sur une pastille déplie ou replie toutes les clés.

</SideBySide>

<DocShot id="contexts/editor" alt="Éditeur de dialogue : une clé et ses variantes de pluriel empilées dans un bloc" />

<ShotLegend for="contexts/editor">

1. Les groupes dont les variantes s'affichent dans les blocs.
2. Les variantes et les groupes de la clé.
3. L'affixe de chaque rangée.

</ShotLegend>

## Règles de lecture {#good-to-know}

- Seul le dernier segment compte : dans `menu.one.save`, `one` n'est pas un pluriel.
- `menu.other` se lit comme un pluriel, comme le moteur la lira.
- Un groupe CLDR ne propose que les catégories des langues du projet : en anglais et en français, `one`, `many` et `other`.

## Pages liées {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-naming translation/localization settings/project-settings" />
