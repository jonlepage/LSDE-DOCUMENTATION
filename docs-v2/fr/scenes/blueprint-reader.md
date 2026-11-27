---
title: "Lecteur de scène"
description: "Jouer une scène comme le jeu : boîte de dialogue, choix, propriétés d'exécution, journal."
outline: [2, 3]
verified: "2.9.1"
---

# Lecteur de scène

Le lecteur rejoue la scène ouverte comme le ferait le moteur du jeu. Il n'écrit jamais dans le projet.

<Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">Ouvrir le lecteur</Ui>, dans la colonne d'actions du canevas, l'ouvre. La lecture part du bloc sélectionné, sinon du point de départ de la scène (l'étoile).

## Réplique {#line}

<DocShot id="blueprint-reader/line" alt="Lecteur de scène : une réplique affichée avec le visage et le nom du personnage, et le journal dessous" />

<ShotLegend for="blueprint-reader/line">

1. Lire et arrêter. <Ui i18n="panel.blueprintReader.pause" en="Pause">Suspendre</Ui> est juste à côté.
2. <Ui i18n="panel.blueprintReader.back" en="Back to the previous line">Revenir à la ligne précédente</Ui>.
3. <Ui i18n="panel.blueprintReader.music" en="Load background music">Charger une musique d'ambiance</Ui>. Elle n'entre pas dans le projet.
4. <Ui i18n="panel.blueprintReader.auto" en="Auto-advance">Enchaîner</Ui> : passe au bloc suivant sans attendre le clic, sauf sur un bloc `waitInput`.
5. <Ui i18n="panel.blueprintReader.natives" en="Native props">Props natives</Ui> : applique `delay`, `timeout`, `waitInput`, `isAsync`, `debug` et `waitForBlocks`. Décochée, la lecture avance pas à pas.
6. <Ui i18n="panel.blueprintReader.speed" en="Reading speed, in characters per second">Vitesse de lecture, en caractères par seconde</Ui>.
7. <Ui i18n="panel.blueprintReader.language" en="Language played, in the reader only">Langue jouée, dans le lecteur seulement</Ui>.
8. Les variables de la scène : l'état de partie que lisent les conditions et les routeurs.
9. La boîte de dialogue : visage, nom du personnage et réplique.
10. Le journal : une ligne par bloc traversé, avec le temps écoulé. Un clic mène au bloc dans le canevas.

</ShotLegend>

| Geste | Effet |
|---|---|
| Clic pendant l'affichage | Affiche toute la réplique d'un coup |
| Clic sur une réplique complète | Continue vers le bloc suivant |
| Clic droit | Revient à la ligne précédente |

## Choix {#choice}

<DocShot id="blueprint-reader/choice" alt="Lecteur de scène sur un bloc de choix : deux options proposées au joueur" />

<ShotLegend for="blueprint-reader/choice">

1. Une option, dans la langue jouée. Un clic prend sa sortie.
2. L'autre option.
3. Le bloc de choix en cours, dans le journal.

</ShotLegend>

## Fin et voix {#good-to-know}

- Sur un bloc sans sortie reliée, la lecture s'arrête : <Ui i18n="panel.blueprintReader.hintEnd" en="No wired exit: the run stops here.">Aucune sortie branchée : le parcours s'arrête ici.</Ui>
- Une scène sans point de départ ne se lance pas : marquez un bloc comme entrée dans le canevas.
- Une réplique doublée fait entendre sa prise ; le visage bouge si la prise a une [synchronisation labiale](/fr/voice/lipsync). Sans prise : <Ui i18n="panel.blueprintReader.voiceMissing" en="No voice in fr">Aucune voix en fr</Ui>.

## Pages liées {#related}

<PageCards pages="scenes/blueprints scenes/graph-export voice/voices voice/lipsync" />
