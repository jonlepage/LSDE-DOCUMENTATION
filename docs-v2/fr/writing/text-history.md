---
title: "Historique"
description: "Versions précédentes d'un texte, par langue : comparer, restaurer tout ou partie."
outline: [2, 3]
verified: "2.9.1"
---

# Historique

Chaque texte garde ses versions précédentes, langue par langue. Elles sont enregistrées dans le projet.

## Comparer et restaurer {#compare}

<DocShot id="text-history/compare" alt="Comparaison entre le texte actuel et une version précédente, boutons Fermer et Restaurer" />

<ShotLegend for="text-history/compare">

1. La pastille : la langue du texte où se trouve le caret et son nombre de versions. Chaque clic recule d'une version.
2. <Ui i18n="common.close" en="Close">Fermer</Ui> quitte la comparaison sans rien écrire.
3. <Ui i18n="common.restore" en="Restore">Restaurer</Ui> remet la version comparée.

</ShotLegend>

En vert ce que la restauration ajouterait, en rouge ce qu'elle retirerait. Un clic sur un changement l'écarte : seule une partie de la version est alors restaurée.

| Pastille | État |
|---|---|
| Éteinte | <Ui i18n="panel.dialogEditor.historyNone" en="No earlier version for this text">Aucune version antérieure pour ce texte</Ui> |
| `en 3` | Le texte anglais a trois versions antérieures |
| `en 2/3` | La comparaison est ouverte sur la deuxième |

## Enregistrement d'une version {#when}

- En quittant un texte modifié : toute la saisie forme une seule version.
- Pour une écriture hors clavier (proposition acceptée, scène) : après une minute sans changement.
- Un texte identique à une version déjà gardée n'est pas enregistré deux fois.
- Une restauration crée aussi une version, qui se défait comme les autres.

## Réglages {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">Paramètres du projet</Ui> → <Ui i18n="panel.projectSettings.sectionHistory" en="History">Historique</Ui>.

<DocShot id="text-history/settings" alt="Section Historique des paramètres du projet" />

<ShotLegend for="text-history/settings">

1. <Ui i18n="historySettings.keep" en="Keep text history">Garder l'historique des textes</Ui> : éteint, plus rien n'est retenu ; l'existant reste.
2. <Ui i18n="historySettings.maxPerText" en="Versions per text">Versions par texte</Ui> : 20 par défaut, par clé et par langue. Baisser ce nombre supprime aussitôt les plus anciennes.
3. <Ui i18n="historySettings.weightTitle" en="Weight">Ce que ça pèse</Ui>, et <Ui i18n="historySettings.clearAll" en="Forget everything">Tout oublier</Ui>, qui vide l'historique du projet sans confirmation.

</ShotLegend>

## Pages liées {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/pending-changes settings/project-settings" />
