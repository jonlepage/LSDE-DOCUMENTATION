---
title: "Écran d'accueil"
description: "Créer ou ouvrir un projet, projets récents, langue de l'interface, projets de démonstration."
outline: [2, 3]
verified: "2.9.1"
---

# Écran d'accueil

L'écran affiché quand aucun projet n'est ouvert.

<DocShot id="welcome-screen/welcome" alt="Écran d'accueil de LSDE" />

<ShotLegend for="welcome-screen/welcome">

1. Les deux langues de travail. La n° 1 est celle de l'interface ; <kbd>F1</kbd> échange les deux.
2. <Ui i18n="welcome.card.loadProject.title" en="Load a project">Charger un projet</Ui> : ouvre un fichier `.lsde`.
3. <Ui i18n="welcome.card.newProject.title" en="New project">Nouveau projet</Ui>. Voir [Premier projet](/fr/getting-started/first-project).
4. <Ui i18n="welcome.card.demoProject.title" en="Demo project">Projet de démonstration</Ui>
5. <Ui i18n="welcome.recent.title" en="Recent projects">Projets récents</Ui>
6. <Ui i18n="welcome.whatsNew" en="What's new">Quoi de neuf</Ui>, <Ui i18n="feature.documentation" en="Documentation">Documentation</Ui>, <Ui i18n="welcome.support" en="Support">Support</Ui>.

</ShotLegend>

## Projets récents {#recent}

| Action | Effet |
|---|---|
| <Ui i18n="welcome.recent.pin" en="Pin">Épingler</Ui> | Protège l'entrée de <Ui i18n="welcome.recent.clear" en="Clear history (keeps pinned)">Vider l'historique</Ui>. |
| <Ui i18n="welcome.recent.reveal" en="Show in folder">Ouvrir l'emplacement</Ui> | Montre le fichier dans l'explorateur. |
| <Ui i18n="welcome.recent.forget" en="Remove from list">Retirer de la liste</Ui> | Efface l'entrée. |

La liste n'a pas de limite. Une entrée dont le fichier a disparu se retire au clic. La colonne de version indique la version de LSDE qui a écrit le fichier.

## Démonstrations {#demo-projects}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="welcome-screen/demo-projects" alt="Fenêtre des projets de démonstration" />
</template>

1. La recherche <Zone for="welcome-screen/demo-projects" n="1" />, dans le nom et la description.
2. Les filtres par technologie <Zone for="welcome-screen/demo-projects" n="2" />, cumulables.
3. La carte d'un projet <Zone for="welcome-screen/demo-projects" n="3" /> : technologie, contenu, langues et version.

Le projet livré n'est jamais modifié : le premier enregistrement demande où ranger votre copie.

</SideBySide>

Pour ajouter une démonstration, déposez un `.lsde` dans le dossier indiqué au pied de la fenêtre (<Ui i18n="common.revealFolder" en="Show folder">Montrer le dossier</Ui>).

## Pages liées {#related}

<PageCards pages="getting-started/first-project getting-started/project-file getting-started/license settings/app-settings" />
