---
title: "Doublage"
description: "Voix des personnages, distribution des répliques, prises générées, traitement du son, export audio."
outline: [2, 3]
verified: "2.10.0"
---

# Doublage

Chaque personnage assigné à une clé dit le texte avec sa propre voix ; le jeu choisit qui parle à l'exécution. Les voix viennent d'ElevenLabs ou d'un serveur compatible OpenAI, avec vos clés.

## Voix d'un personnage {#character}

<Ui i18n="panel.projectSettings.title" en="Project settings">Paramètres du projet</Ui> → <Ui i18n="feature.voices" en="Voices">Voix</Ui> → <Ui i18n="panel.voiceSettings.actorVoices" en="Character voices">Voix des personnages</Ui>.

<DocShot id="voices/character-voice" alt="Voix des personnages : un personnage déplié, avec sa voix, sa vitesse et sa consigne de jeu" />

<ShotLegend for="voices/character-voice">

1. La voix retenue, ou <Ui i18n="common.noVoice" en="No voice">Aucune voix</Ui>.
2. La voix, choisie dans la liste du fournisseur ou tapée par son identifiant.
3. <Ui i18n="panel.voices.speed" en="Speed">Vitesse</Ui> : `1` est le débit naturel du modèle.
4. <Ui i18n="panel.voices.instructions" en="Instructions">Instructions</Ui> : la consigne de jeu envoyée avec le texte, pour les modèles qui la lisent.

</ShotLegend>

- <Ui i18n="common.processing" en="Processing">Traitement</Ui> regroupe les filtres du son : hauteur, égaliseur, réverbération, écho…
- Les onglets de langue règlent une voix par langue. Une langue non réglée hérite de la langue principale.
- La ligne d'essai enregistre un échantillon avant de donner la voix à tout le rôle.
- Chaque fournisseur garde ses propres réglages ; revenir à l'un les ramène.

## Panneau {#panel}

<DocShot id="voices/panel" alt="Panneau des voix d'une réplique : un personnage assigné, la langue anglaise enregistrée" />

<ShotLegend for="voices/panel">

1. Les personnages. Un clic assigne ou retire un personnage à cette clé.
2. Une langue : <Ui i18n="panel.voices.localeCount" en="1 line(s) to record">1 réplique(s) à enregistrer</Ui>, et l'avancement des prises retenues.
3. La ligne d'un personnage, avec le début du texte.
4. Sa voix pour cette réplique seulement.
5. Son traitement pour cette réplique seulement.

</ShotLegend>

- Sur une réplique de scène, la distribution est celle du bloc dans le canevas.
- Un filet d'accent signale un réglage propre à la réplique. <Ui i18n="panel.voices.restoreDefaults" en="Back to this character's project default">Revenir au défaut du projet pour ce personnage</Ui> l'efface.
- Sur un dossier, le panneau liste les prises retenues de toutes ses clés. <Ui i18n="panel.voices.playFolder" en="Play the whole scene, in order">Écouter la scène entière, dans l'ordre</Ui> les enchaîne.

## Prises {#takes}

<DocShot id="voices/take" alt="Une part du texte et sa prise : boutons de génération, onde, recette de la prise" />

<ShotLegend for="voices/take">

1. <Ui i18n="panel.voices.generate" en="Generate this part">Générer cette part</Ui> : un appel au fournisseur, facturé s'il facture.
2. <Ui i18n="panel.voices.improveForSpeech" en="Improve for TTS">Améliorer pour le TTS</Ui> : une tâche de LLM réécrit le texte pour la voix. Le texte de la clé ne change pas.
3. <Ui i18n="panel.voices.importTake" en="Import an audio file for this chunk">Importer un fichier audio pour ce morceau</Ui> : un enregistrement fait ailleurs.
4. <Ui i18n="panel.voices.acceptTake" en="Check the take that ships to the game">Cocher la prise qui part au jeu</Ui>. Suivent le numéro, la date, la durée, le poids et la recette de la prise.
5. Écouter la prise, avec son traitement.

</ShotLegend>

- Une prise ne se modifie jamais : on en génère une autre.
- La première prise est retenue d'office.
- Plusieurs prises cochées sont des variantes : le jeu en tire une au hasard.
- Un texte long se découpe en parts aux marqueurs, chacune avec ses prises. Les jetons d'une catégorie qui [ne se prononce pas](/fr/writing/variables#category) ne coupent pas : ils sortent du texte dit.

Une prise retenue devient <Ui i18n="panel.voices.outdated" en="outdated">obsolète</Ui> quand elle ne dit plus ce qu'on entendrait en régénérant. L'infobulle de l'en-tête du personnage donne les raisons :

| Raison | Cause |
|---|---|
| <Ui i18n="panel.voices.stale" en="text changed">texte modifié</Ui> | Le texte de la réplique a changé depuis la prise. |
| `Lise → Harry` | Le personnage n'a plus la même voix chez ce fournisseur. |
| <Ui i18n="panel.voices.pronunciationOutdated" en="pronunciation changed">prononciation changée</Ui> | Une prononciation de la langue contredit la prise. |

- Sur un dossier, une clé obsolète passe en alerte, et l'en-tête de la langue compte les prises obsolètes.
- Dans la recette d'une prise retenue, une voix que le personnage n'a plus s'écrit en orange.
- Changer de fournisseur, de modèle ou de curseur ne rend aucune prise obsolète. Une prise importée ne l'est jamais pour sa voix.

## Contexte vocal {#voice-context}

Une scène découpée en clés donne des intonations décousues : chaque réplique part seule chez le fournisseur. Le contexte vocal envoie avec chaque prise les textes dits juste avant. La voix les lit pour son intonation, sans les prononcer.

Cochez la propriété <Ui i18n="metaField.voiceContext" en="Voice context">Contexte vocal</Ui> d'un dossier, dans le panneau [Propriétés](/fr/writing/properties). Elle vaut pour toutes les clés du dossier ; chaque clé garde sa propre prise.

| Où | Ce qui est « avant » |
|---|---|
| Dans un dossier | Les clés précédentes, dans l'ordre de l'arbre des clés. |
| Dans une scène | Les répliques en amont, en remontant les connexions. Après une option, on remonte depuis le bloc de choix. |
| Pour une part 2 ou plus | Les textes d'avant, puis les parts précédentes de la même clé. |

- Le contexte remonte jusqu'à réunir au moins 15 caractères, la réplique la plus proche d'abord.
- Les jetons sont retirés : le contexte est le texte tel que la voix le dit.
- Un astérisque au pied d'une part signale qu'un contexte partira ; son infobulle le montre. Il passe à l'orange quand le modèle choisi refuse le contexte.

::: warning Modèles qui refusent le contexte
Chez ElevenLabs, `eleven_v3` et `eleven_v3_conversational` refusent le contexte ; un serveur compatible OpenAI n'en reçoit jamais. La prise est alors générée sans contexte, après un avertissement qui propose <Ui i18n="panel.voices.precedingContextWarningSilence" en="Don't warn again in this project">Ne plus avertir dans ce projet</Ui>.
:::

## Prononciations {#pronunciations}

Un clic droit sur un mot apprend à la voix une autre prononciation, pour toute la langue ; le texte écrit ne change pas. La liste complète : <Ui i18n="panel.voices.pronunciations" en="Pronunciations of this language">Prononciations de cette langue</Ui>.

## Export audio {#export}

Les prises retenues partent avec un exportateur qui coche <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">Fichiers audio</Ui>. <Ui i18n="panel.projectSettings.exporterVoiceNaming" en="File naming">Nommage des fichiers</Ui> compose le nom de chaque fichier. Voir [Export des scènes](/fr/scenes/graph-export).

- Le son part avec son traitement.
- Un fichier déjà écrit et inchangé n'est pas réécrit.
- L'export audio fait partie des plans Professionnel, Entreprise et Éducation.

Les prises sont enregistrées dans le `.lsde`. Le fournisseur se choisit dans [Fournisseurs LLM](/fr/ai/llm-providers).

## Pages liées {#related}

<PageCards pages="voice/lipsync writing/variables scenes/blueprints scenes/graph-export ai/llm-providers" />
