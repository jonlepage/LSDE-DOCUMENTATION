---
title: "Synchronisation labiale"
description: "Instants des sons d'une prise, corrections par syllabe, bouches du jeu, fichier .lipsync.json."
outline: [2, 3]
verified: "2.10.0"
---

# Synchronisation labiale

LSDE calcule l'instant de chaque son d'une prise retenue ; le jeu anime les bouches à partir du fichier livré. Par défaut, le calcul se fait sur le poste, sans frais.

## Panneau {#panel}

<DocShot id="lipsync/panel" alt="Panneau de synchronisation labiale : prise, moteur, visage animé, chronologie et lecture" />

<ShotLegend for="lipsync/panel">

1. <Ui i18n="lipsync.take" en="Take">Prise</Ui> : la prise retenue analysée, par personnage, langue et part.
2. <Ui i18n="lipsync.calibration.engine" en="Engine">Moteur</Ui> qui place les sons dans le temps. <Ui i18n="lipsync.engineName.auto" en="Automatic (recommended)">Automatique (recommandé)</Ui> prend le meilleur disponible.
3. Le visage et le texte, animés pendant la lecture.
4. La chronologie : niveau du son, mots, syllabes, bouches, respirations. La molette zoome.
5. La lecture, <Ui i18n="lipsync.repeat" en="Loop">En boucle</Ui>, la vitesse d'écoute (sans effet sur le fichier) et le niveau du son.

</ShotLegend>

| Moteur | Source des instants |
|---|---|
| <Ui i18n="lipsync.engineName.provider" en="ElevenLabs — included">ElevenLabs — incluse</Ui> | Rendue par ElevenLabs avec la prise, sans frais de plus |
| <Ui i18n="lipsync.engineName.alignment" en="ElevenLabs — standalone">ElevenLabs — générique</Ui> | Un alignement payant, pour un son importé ; jamais automatique |
| <Ui i18n="lipsync.engineName.nativeGuided" en="Local, using the text">Calcul local, avec le texte</Ui> | Le moteur de LSDE, guidé par le texte |
| <Ui i18n="lipsync.engineName.nativeFree" en="Local, without the text">Calcul local, sans le texte</Ui> | Le signal seul : moins précis, valable pour toute langue |

## Corrections {#corrections}

<DocShot id="lipsync/syllables" alt="Liste des syllabes : une syllabe visée, avec ses gestes de correction" />

<ShotLegend for="lipsync/syllables">

1. Une syllabe : rang, texte, instant et ouverture. Un clic la vise et y amène la lecture.
2. Les décalages : 20 ms, ou 100 ms pour elle et les suivantes. Le dernier bouton annule la correction.
3. La bouche, quand celle du moteur n'est pas la bonne.

</ShotLegend>

Une correction s'attache au texte : elle survit à un changement de moteur. <Ui i18n="lipsync.correct.clearAll" en="Undo all">Tout annuler</Ui> retire toutes les corrections de la prise.

## Calibration {#calibration}

La calibration règle la réplique affichée. Le défaut d'un personnage se règle dans les paramètres du projet, à côté de sa voix.

| Réglage | Effet |
|---|---|
| <Ui i18n="lipsync.calibration.blend" en="Responsiveness">Réactivité</Ui> | Le temps de passage d'une forme à l'autre |
| <Ui i18n="lipsync.calibration.amplitude" en="Amplitude">Amplitude</Ui> | L'ouverture de la bouche selon le volume |
| <Ui i18n="lipsync.calibration.closeGap" en="Close after">Fermer après</Ui> | La durée de silence qui ferme la bouche |
| <Ui i18n="lipsync.calibration.offset" en="Offset">Décalage</Ui> | Décale toute la piste dans le temps |
| <Ui i18n="lipsync.calibration.detectHeld" en="Detect held sounds">Détecter les sons tenus</Ui> | Repère les voyelles anormalement longues |

Les réglages fins se déplient sous <Ui i18n="lipsync.calibration.placementGroup" en="Placement">Placement</Ui>, <Ui i18n="lipsync.calibration.blinkGroup" en="Gaze">Regard</Ui>.

## Bouches du jeu {#mouths}

<Ui i18n="panel.projectSettings.title" en="Project settings">Paramètres du projet</Ui> → <Ui i18n="feature.voices" en="Voices">Voix</Ui> → <Ui i18n="panel.projectSettings.sectionMouths" en="Mouths">Bouches</Ui>.

<DocShot id="lipsync/mouths" alt="Section Bouches : dictionnaire, thème, export et import de la planche, grille des formes" />

<ShotLegend for="lipsync/mouths">

1. <Ui i18n="common.dictionary" en="Dictionary">Dictionnaire</Ui> : quelles bouches existent et quels sons chacune couvre.
2. <Ui i18n="common.theme" en="Theme">Thème</Ui>, épaisseur du trait et couleurs : le dessin de l'aperçu, sans effet sur le fichier livré.
3. <Ui i18n="mouths.exportSheet" en="Export">Exporter</Ui>, <Ui i18n="common.import" en="Import">Importer</Ui> la planche : on la redessine dans un logiciel de dessin, puis on la réimporte.
4. Une forme : sa case la garde ou la retire, et ses sons sont listés dessous. Une forme retirée renvoie ses sons vers une autre.

</ShotLegend>

| Dictionnaire | Usage |
|---|---|
| <Ui i18n="mouths.dictionaryName.prestonBlair9" en="Preston Blair · 9 shapes (2D cartoon)">Preston Blair · 9 formes (dessin animé 2D)</Ui> | Le dessin animé 2D ; le défaut |
| <Ui i18n="mouths.dictionaryName.ovr15" en="Meta OVRLipSync · 15 visemes (3D rigs)">Meta OVRLipSync · 15 visèmes (rigs 3D)</Ui> | Les personnages 3D d'Unity et d'Unreal |
| <Ui i18n="mouths.dictionaryName.azure22" en="Azure · 22 visemes (phonetic reference)">Azure · 22 visèmes (référence phonétique)</Ui> | Le plus fin |

## Fichier livré {#export}

Les pistes calculées sont enregistrées dans le projet : rouvrir un projet ne les recalcule pas. Une nouvelle version du moteur les recalcule une fois, à la demande.

À l'export audio, chaque prise calculée reçoit un fichier `<nom>.lipsync.json` à côté de son son. Il porte les instants, le texte et les bouches dans les trois conventions. Voir [Doublage](/fr/voice/voices#export).

## Pages liées {#related}

<PageCards pages="voice/voices scenes/blueprint-reader scenes/graph-export integration/unity integration/runtime" />
