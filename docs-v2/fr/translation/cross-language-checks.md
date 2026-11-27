---
title: "Incohérences"
description: "Jetons perdus ou en trop dans une traduction, comparée à la langue principale : réglage, marques, filtre."
outline: [2, 3]
verified: "2.9.1"
---

# Incohérences

LSDE compare chaque traduction à la langue principale et signale les jetons perdus ou en trop. Seuls les jetons des décorateurs qui désignent une clé ou une fiche sont comparés.

## Réglage {#setting}

<Ui i18n="panel.appSettings.title" en="App settings">Paramètres globaux</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">Général</Ui> → <Ui i18n="appSettings.divergenceWatch" en="Cross-language inconsistencies">Incohérences entre langues</Ui>. La surveillance est éteinte par défaut.

<DocShot id="cross-language-checks/setting" alt="Groupe Incohérences entre langues des paramètres de l'application" />

<ShotLegend for="cross-language-checks/setting">

1. <Ui i18n="appSettings.divergenceWatchTokens" en="Flag tokens lost in translation">Signaler les jetons perdus en traduction</Ui> allume la surveillance.
2. <Ui i18n="appSettings.divergenceLetterCase" en="Distinguish letter case">Distinguer les majuscules</Ui> : `(lia)` et `(Lia)` deviennent deux jetons différents.

</ShotLegend>

## Éditeur {#editor}

<DocShot id="cross-language-checks/editor" alt="Bloc teinté de rouge : la traduction française a perdu un jeton présent dans l'anglais" />

<ShotLegend for="cross-language-checks/editor">

1. L'entête du bloc passe au rouge.
2. La rangée fautive. Son infobulle nomme l'écart : <Ui i18n="panel.divergence.missing" en="fr — amount is missing">fr — il manque amount</Ui>.
3. Le jeton en cause, surligné dans la langue principale.

</ShotLegend>

## Arbre des clés {#tree}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="cross-language-checks/tree" alt="Arbre des clés : un triangle sur la clé fautive" />
</template>

<ShotLegend for="cross-language-checks/tree">

1. Le triangle de la clé fautive. Son infobulle nomme les écarts.

</ShotLegend>

Le filtre <Ui i18n="panel.keysTree.filterDivergent" en="Language mismatch">Langues discordantes</Ui> n'affiche que ces clés.

</SideBySide>

## Détails {#good-to-know}

- Une traduction vide n'est jamais signalée : c'est une traduction manquante.
- Un décorateur désactivé sort de la surveillance.
- Si toutes les langues sont marquées, c'est la langue principale qui a perdu le jeton.

## Pages liées {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/translation-status settings/app-settings settings/project-settings" />
