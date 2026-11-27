---
title: "Fichier projet"
description: "Contenu d'un .lsde, enregistrement, sauvegardes de sécurité, copie pour Git."
outline: [2, 3]
verified: "2.9.1"
---

# Fichier projet

Un projet tient dans un fichier `.lsde` : clés, textes de toutes les langues, propriétés, scènes, réglages du projet, images et prises de voix.

Restent sur le poste : les préférences (thème, police, disposition, langue), les clés d'API, la clé courante et les onglets ouverts.

## Menu Fichier {#file-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="project-file/file-menu" alt="Menu Fichier" />
</template>

<ShotLegend for="project-file/file-menu">

1. <Ui i18n="menuItem.newProject" en="New project">Nouveau projet</Ui> <kbd>Ctrl</kbd> + <kbd>N</kbd>
2. <Ui i18n="menuItem.openProject" en="Open project…">Ouvrir un projet…</Ui> <kbd>Ctrl</kbd> + <kbd>O</kbd>
3. <Ui i18n="common.save" en="Save">Enregistrer</Ui> <kbd>Ctrl</kbd> + <kbd>S</kbd>
4. <Ui i18n="menuItem.saveAs" en="Save as…">Enregistrer sous…</Ui> <kbd>Ctrl</kbd> + <kbd>Maj</kbd> + <kbd>S</kbd>
5. <Ui i18n="menuItem.revealProject" en="Open the project folder">Ouvrir l'emplacement du projet</Ui>
6. <Ui i18n="menuItem.closeProject" en="Close project">Fermer le projet</Ui>

</ShotLegend>
</SideBySide>

L'enregistrement est atomique : une coupure pendant l'écriture laisse l'ancien fichier intact.

## Modifications non enregistrées {#unsaved}

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="project-file/unsaved-changes" alt="Question avant de perdre des modifications" />
</template>

<ShotLegend for="project-file/unsaved-changes">

1. <Ui i18n="common.cancel" en="Cancel">Annuler</Ui> : rien ne change. <kbd>Échap</kbd> et la croix font de même.
2. <Ui i18n="modal.confirm.discard" en="Don't save">Ne pas enregistrer</Ui> : les modifications sont perdues.
3. <Ui i18n="common.save" en="Save">Enregistrer</Ui>, puis continuer. Un enregistrement échoué ne ferme rien.

</ShotLegend>
</SideBySide>

## Sauvegardes de sécurité {#backups}

<Ui i18n="panel.appSettings.title" en="App settings">Paramètres globaux</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">Sauvegarde</Ui> :

| Réglage | Effet |
|---|---|
| <Ui i18n="appSettings.backupAutomatic">À intervalle régulier</Ui> | Copie le projet pendant le travail, seulement s'il a changé. |
| <Ui i18n="appSettings.backupRoot">Emplacement</Ui> | Le dossier des copies. Sans emplacement, aucune copie. |
| <Ui i18n="appSettings.backupInterval">Intervalle</Ui> | Le temps entre deux copies. |
| <Ui i18n="appSettings.backupKept">Copies gardées</Ui> | Au-delà de ce nombre, la plus ancienne copie est supprimée. |
| <Ui i18n="appSettings.backupCaptureNow">Sauvegarder maintenant</Ui> | Fait une copie tout de suite. |

::: warning
Une copie de sécurité n'enregistre pas le projet : <kbd>Ctrl</kbd> + <kbd>S</kbd> reste nécessaire.
:::

## Git {#git}

<Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> → <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">Copie décompressée</Ui> : à chaque enregistrement, le projet est aussi écrit en dossier de fichiers lisibles par Git, un sous-dossier par projet.

::: warning Dossier géré par LSDE
Tout ce qui n'appartient pas au projet y est supprimé, sauf les fichiers et dossiers dont le nom commence par un point.
:::

## Double-clic {#double-click}

Pour ouvrir un `.lsde` par double-clic : <Ui i18n="common.help" en="Help">Aide</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Intégration Windows</Ui> → <Ui i18n="menuItem.registerProjectFileAssociation" en="Associate project files">Associer les fichiers de projet</Ui>.

## Pages liées {#related}

<PageCards pages="getting-started/welcome-screen getting-started/v1-projects settings/app-settings translation/localization" />
