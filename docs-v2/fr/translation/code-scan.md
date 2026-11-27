---
title: "Scanner de code"
description: "Balayer le code du jeu : appels de clés, clés manquantes, clés inutilisées, texte en dur."
outline: [2, 3]
verified: "2.9.1"
---

# Scanner de code

Le scanner lit le code source du jeu avec des expressions régulières et le compare aux clés du projet. Il ne modifie jamais le code. Il fait partie des plans Professionnel, Entreprise et Éducation.

## Réglages {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">Paramètres du projet</Ui> → <Ui i18n="feature.codeScan" en="Code scanner">Scanner de code</Ui> → <Ui i18n="codeScanSettings.sourceTitle" en="Source folder">Dossier source</Ui> :

| Réglage | Valeur |
|---|---|
| <Ui i18n="codeScanSettings.root" en="Folder path">Chemin du dossier</Ui> | La racine du code du jeu |
| <Ui i18n="codeScanSettings.exclude" en="Excluded folders">Dossiers exclus</Ui> | `node_modules`, `.git`, `dist` et d'autres, par défaut |
| <Ui i18n="codeScanSettings.extensions" en="Scanned extensions">Extensions balayées</Ui> | À réduire aux langages du jeu |

Un balayage part une seconde après chaque changement de réglage. Après une modification du code, <Ui i18n="codeScan.rescan" en="Rescan now">Rebalayer maintenant</Ui> relit le disque.

<DocShot id="code-scan/patterns" alt="Éditeur des expressions du scanner : la liste à gauche, l'expression i18next à droite" />

<ShotLegend for="code-scan/patterns">

1. Les expressions du projet. Le badge `I18N` cherche des clés, `RAW` du texte en dur ; une expression grisée est désactivée.
2. <Ui i18n="common.regularExpression" en="Regular expression">Expression régulière</Ui>, colorée groupe par groupe.
3. <Ui i18n="codeScanSettings.reject" en="Reject when the line">Rejeter si la ligne</Ui> : écarte une correspondance selon sa ligne, les commentaires par défaut.
4. <Ui i18n="codeScanSettings.groupsTitle" en="Group assignment">Attribution des groupes</Ui> : quel groupe porte la clé, le texte par défaut et l'espace de noms. Les groupes nommés `?<key>`, `?<value>` et `?<namespace>` se décrivent seuls.
5. <Ui i18n="codeScanSettings.testTitle" en="Test">Essai</Ui> : collez du code pour éprouver l'expression.

</ShotLegend>

Le `+` ajoute une expression vide ou un modèle : i18next, Godot, C#, Lua, Roblox, JSX.

## Références {#references}

<DocShot id="code-scan/references" alt="Panneau du scanner en mode références : les appels de quatre clés dans un fichier" />

<ShotLegend for="code-scan/references">

1. Les quatre modes : <Ui i18n="codeScan.modeReferences" en="References in code">Références dans le code</Ui>, <Ui i18n="codeScan.modeMissing" en="Keys missing from the project">Clés manquantes du projet</Ui>, <Ui i18n="codeScan.modeOrphans" en="Keys no code calls">Clés qu'aucun code n'appelle</Ui>, <Ui i18n="common.hardcodedText" en="Hardcoded text">Texte en dur</Ui>.
2. La portée : <Ui i18n="codeScan.scopeCurrentKey" en="Current key and its descendants">La clé courante et sa descendance</Ui>, <Ui i18n="codeScan.scopeWholeProject" en="Whole project">Tout le projet</Ui>.
3. Le bilan du dernier balayage, et <Ui i18n="codeScan.rescan" en="Rescan now">Rebalayer maintenant</Ui>.
4. La ligne du code et la clé trouvée. Un clic sélectionne la clé dans l'arbre.
5. <Ui i18n="codeScan.ignore" en="Stop showing this">Ne plus montrer</Ui> : écarte un faux positif.
6. <Ui i18n="codeScan.revealFile" en="Reveal file">Montrer le fichier</Ui> dans l'explorateur de Windows.

</ShotLegend>

- Un appel sans espace de noms, `t('menu.main.start')`, retrouve la clé `ui.menu.main.start`.
- Un clic sur la ligne de code ouvre le fichier dans l'éditeur externe réglé dans les paramètres de l'application.

## Clés manquantes {#missing}

<DocShot id="code-scan/missing" alt="Mode clés manquantes : deux clés appelées par le code, prêtes à être créées sous l'espace ui" />

<ShotLegend for="code-scan/missing">

1. <Ui i18n="codeScan.selectAll" en="Select all">Tout retenir</Ui>. Chaque clé a aussi sa case.
2. <Ui i18n="codeScan.createUnder" en="Create under">Créer sous</Ui> : l'espace de noms placé devant le chemin trouvé dans le code.
3. <Ui i18n="codeScan.createSelected" en="Create 2 key(s)">Créer 2 clé(s)</Ui> crée les clés retenues.
4. Le chemin qui sera créé.

</ShotLegend>

Le texte par défaut de l'appel, `t('menu.main.credits', 'Credits')`, est écrit dans la langue de référence.

::: warning Comparé au projet, pas aux fichiers du jeu
Si le projet est en retard sur les fichiers de traduction du jeu, réimportez d'abord ([Localisation](/fr/translation/localization)) : sinon les clés seront créées vides.
:::

Une clé construite à l'exécution, `` t(`${id}.description`) ``, n'est jamais proposée. Son expression se règle dans <Ui i18n="codeScanSettings.dynamicKeyTemplate" en="Keys built at runtime">Clés construites à l'exécution</Ui>.

## Clés inutilisées {#orphans}

Les clés que le balayage n'a trouvées nulle part. Le filtre <Ui i18n="panel.keysTree.filterDeadKeys" en="Dead keys">Clés mortes</Ui> de l'arbre montre la même liste.

- Les répliques de scène, les noms de fiches et les variantes d'une clé appelée n'y figurent jamais.
- Une clé appelée seulement par une construction à l'exécution y figure quand même : vérifiez avant de supprimer.

## Texte en dur {#hardcoded}

Le texte affiché sans passer par une clé, comme un attribut `title`. Ce mode demande une expression `RAW` active. <Ui i18n="codeScanSettings.skipHardcodedText" en="Hardcoded text to skip">Texte en dur à écarter</Ui> retire les textes qu'on ne traduira jamais.

## Détails {#good-to-know}

- Les plafonds du balayage (fichiers, taille, délai) se règlent dans les paramètres de l'application.
- Un rapport bruyant se corrige d'abord en réduisant les extensions et les expressions.

## Pages liées {#related}

<PageCards pages="translation/localization writing/keys-tree writing/key-naming settings/project-settings ai/mcp" />
