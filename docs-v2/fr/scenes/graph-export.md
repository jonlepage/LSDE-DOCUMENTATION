---
title: "Export des scènes"
description: "Exportateurs : dossier, contenu (langues, audio, scènes, clés typées), déclenchement, format JSON des scènes."
outline: [2, 3]
verified: "2.9.1"
---

# Export des scènes

Un exportateur écrit les fichiers du jeu dans un dossier : textes, audio, scènes et clés typées. Un projet peut en avoir plusieurs, et chaque système écrit dans son sous-dossier : `localization/`, `voices/`, `blueprints/`.

<Ui i18n="panel.projectSettings.title" en="Project settings">Paramètres du projet</Ui> → <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">Exportateurs</Ui>. <kbd>Ctrl</kbd> + <kbd>E</kbd> lance tous les exportateurs prêts.

## Exportateur {#exporter}

<DocShot id="graph-export/exporter" alt="Carte d'un exportateur dépliée : dossier, ce qui part, quand ça part, fichiers produits" />

<ShotLegend for="graph-export/exporter">

1. Le crochet vert indique que l'exportateur est prêt ; la case l'active. À droite : monter, descendre, dupliquer, supprimer.
2. <Ui i18n="common.folder" en="Folder">Dossier</Ui> de destination, dans le dépôt du jeu.
3. <Ui i18n="panel.projectSettings.exporterApprovedOnly" en="Approved translations only">Traductions validées seulement</Ui> : n'exporte que les traductions approuvées.
4. <Ui i18n="panel.projectSettings.exporterBlueprintGraphFiles" en="Scenes">Scènes</Ui> : le graphe des scènes ; le bloc se déplie sur ses réglages.
5. <Ui i18n="panel.projectSettings.exporterTypedKeys" en="Typed keys">Clés typées</Ui> : un fichier de constantes, une par clé, pour le code du jeu.
6. <Ui i18n="common.onEverySave" en="On every save">À chaque enregistrement</Ui> : exporte à chaque enregistrement du projet.
7. <Ui i18n="panel.projectSettings.exporterRunsWithHeaderButton" en="With the Export button">Avec le bouton Exporter</Ui> : le bouton de l'entête lance cet exportateur.
8. <Ui i18n="panel.projectSettings.exporterPreview" en="Files produced">Fichiers produits</Ui> : ce que l'export écrira, avant de le lancer.
9. <Ui i18n="common.export" en="Export">Exporter</Ui> écrit ce qui est coché, sans enregistrer le projet. <Ui i18n="common.exportAs" en="Export as…">Exporter sous…</Ui> écrit dans un autre dossier, pour essayer.

</ShotLegend>

Les autres contenus se cochent de la même façon : <Ui i18n="panel.projectSettings.exporterLocalizationFiles" en="Language files">Fichiers de langue</Ui> ([Localisation](/fr/translation/localization)), <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">Fichiers audio</Ui> ([Doublage](/fr/voice/voices)).

## Réglages des scènes {#scenes}

<DocShot id="graph-export/scenes-block" alt="Bloc Scènes déplié : découpage, format, convention de nommage, contenu, interface typée" width="380px" />

| Réglage | Valeurs |
|---|---|
| <Ui i18n="panel.projectSettings.exporterFileMode" en="File split">Découpage</Ui> | <Ui i18n="panel.projectSettings.exporterFileModeSingle" en="A single file">Un seul fichier</Ui>, <Ui i18n="panel.projectSettings.exporterFileModePerScene" en="One file per scene">Un fichier par scène</Ui> |
| <Ui i18n="panel.projectSettings.exporterConvention" en="Naming convention">Convention de nommage</Ui> | <Ui i18n="panel.projectSettings.exporterConventionAsIs" en="As is">Tel quel</Ui> garde les chemins de l'arbre ; les autres imposent une casse |
| <Ui i18n="panel.projectSettings.exporterBpContent" en="Content">Contenu</Ui> | Textes des répliques, noms, propriétés de bloc, notes d'équipe, JSON Schema |
| Fichiers | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">Écrire les textes à part</Ui>, <Ui i18n="panel.projectSettings.exporterBpMinified" en="Minified">Minifié</Ui> |
| <Ui i18n="panel.projectSettings.exporterBpInterface" en="Typed interface">Interface typée</Ui> | TypeScript, C#, GDScript, C++ ou Luau : le compilateur du jeu vérifie les scènes citées |

## Format {#format}

Le fichier des scènes est un JSON au format `lsde-blueprints` :

```json
{
  "format": "lsde-blueprints",
  "version": 1,
  "locales": ["en", "fr"],
  "referenceLocale": "en",
  "cards": [{ "id": "var1", "name": "a1", "role": "characters" }],
  "scenes": [{
    "scene": "intro",
    "id": "sc_x1y2z3",
    "start": "DIALOG-001",
    "blocks": [{
      "id": "DIALOG-001",
      "key": "__blueprints__.intro.DIALOG-001",
      "type": "dialog",
      "actors": ["var1"],
      "text": { "en": "Hello.", "fr": "Bonjour." },
      "next": [{ "port": "out", "to": "CHOICE-001", "toPort": "in" }]
    }]
  }]
}
```

| Champ | Contenu |
|---|---|
| `cards` | Les fiches citées, avec leur nom d'exportation et leur rôle |
| `scenes[].id` | L'identifiant de la scène, inchangé quand on la renomme : c'est lui que le code retient |
| `blocks[]` | Chaque bloc : clé, type, distribution, texte par langue et sorties `next` |

Les textes des scènes partent aussi dans les fichiers de langue, sous l'espace de noms `__blueprints__`.

## Pages liées {#related}

<PageCards pages="scenes/blueprints translation/localization voice/voices settings/project-settings integration/runtime" />
