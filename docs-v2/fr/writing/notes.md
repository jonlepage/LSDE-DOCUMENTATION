---
title: "Notes"
description: "Question ou remarque posée sur une réplique, hors du texte exporté, à classer une fois réglée."
outline: [2, 3]
verified: "2.9.1"
---

# Notes

Une note est une question posée sur une réplique, à côté du texte. Elle ne part jamais dans le jeu.

## Poser une note {#add}

1. Sélectionnez le passage dans une rangée de l'[éditeur de dialogue](/fr/writing/dialog-editor).
2. Clic droit → <Ui i18n="panel.notes.addNote" en="Add a note">Ajouter une note</Ui>.
3. Écrivez la question dans le panneau <Ui i18n="feature.notes" en="Notes">Notes</Ui>.

La note vise la clé et la langue de la rangée. Elle reste permise sur une traduction validée.

## Dans l'éditeur {#editor}

<DocShot id="notes/editor" alt="Bloc de l'éditeur avec la note des propriétés et une note en attente sous l'entête" />

<ShotLegend for="notes/editor">

1. L'icône indique que la clé porte une note.
2. La propriété <Ui i18n="common.note" en="Note">Note</Ui> de la clé : le contexte durable, modifiable dans [Propriétés](/fr/writing/properties).
3. Une note en attente. Un clic l'ouvre dans le panneau.

</ShotLegend>

## Panneau {#panel}

<DocShot id="notes/panel" alt="Panneau Notes avec une note en attente" />

<ShotLegend for="notes/panel">

1. Le nombre de notes en attente.
2. <Ui i18n="panel.notes.showResolved" en="Show resolved">Voir les classées</Ui>
3. Le chemin de la clé. Un clic la sélectionne.
4. L'âge de la note depuis sa création.
5. La citation : le passage tel qu'il était au moment de la note.
6. Le corps de la note, modifiable sur place.
7. <Ui i18n="panel.notes.resolved" en="Resolved">Classée</Ui> : la note quitte la liste et l'éditeur.
8. <Ui i18n="panel.notes.remove" en="Delete this note">Supprimer cette note</Ui>, sans confirmation.

</ShotLegend>

- Une note suit sa clé quand celle-ci est renommée ou déplacée.
- Les rappels dans les blocs se règlent dans les paramètres : <Ui i18n="appSettings.permanentNotesInBlocks" en="Permanent notes under block headers">Notes permanentes sous l'entête des blocs</Ui> et <Ui i18n="appSettings.transientNotesInBlocks" en="Working notes under block headers">Notes de travail sous l'entête des blocs</Ui>.

## Pages liées {#related}

<PageCards pages="writing/dialog-editor writing/properties writing/keys-tree settings/app-settings" />
