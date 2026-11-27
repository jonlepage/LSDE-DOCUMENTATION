---
title: "Installation"
description: "Télécharger LSDE, l'installer, le mettre à jour."
outline: [2, 3]
verified: "2.9.1"
---

# Installation

LSDE fonctionne sous Windows.

## Installer {#install}

<Steps>

1. Téléchargez l'installateur sur [lepasoft.com](https://lepasoft.com/fr/software/ls-dialog-editor#download).
2. Lancez-le et choisissez le dossier d'installation.

</Steps>

Pour ouvrir les `.lsde` par double-clic et accepter les liens `lsde://` : <Ui i18n="common.help" en="Help">Aide</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Intégration Windows</Ui>.

Le premier lancement demande une licence ou un essai. Voir [Licence](/fr/getting-started/license).

## Mettre à jour {#update}

Quand une nouvelle version existe, une pastille apparaît dans le pied de fenêtre. <Ui i18n="common.help" en="Help">Aide</Ui> → <Ui i18n="menuItem.checkUpdates" en="Check for updates">Vérifier les mises à jour</Ui> ouvre le même écran.

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="installation/update-screen" alt="Écran de mise à jour du logiciel" />
</template>

<ShotLegend for="installation/update-screen">

1. <Ui i18n="update.installedVersion" en="Installed version">Version installée</Ui> et <Ui i18n="update.newVersion" en="New version">Nouvelle version</Ui>.
2. Les versions publiées, avec leurs notes, leur date et leur taille.
3. <Ui i18n="update.option.checkAtStartup" en="Check on startup">Vérifier au démarrage</Ui> et <Ui i18n="update.option.offerPrereleases" en="Offer prereleases">Proposer les préversions</Ui>.

</ShotLegend>

</SideBySide>

| Bouton | Effet |
|---|---|
| <Ui i18n="update.installNow" en="Update now">Mettre à jour</Ui> | Télécharge la version, remplace les fichiers dans un terminal et relance LSDE. |
| <Ui i18n="update.ignoreThisVersion" en="Skip this version">Ignorer cette version</Ui> | Cette version ne sera plus proposée. |
| <Ui i18n="common.later" en="Later">Plus tard</Ui> | La version sera proposée au prochain démarrage. |

::: warning Licence
Seules les versions publiées pendant la période de mises à jour de la licence s'installent. Au-delà, le bouton devient <Ui i18n="update.renewToUpdate" en="Renew to update">Renouveler pour mettre à jour</Ui>.
:::

## Pages liées {#related}

<PageCards pages="getting-started/license getting-started/first-project getting-started/project-file integration/deep-links" />
