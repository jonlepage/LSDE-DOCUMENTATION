---
title: "Génération de scène"
description: "Requête de séquence écrite par un LLM ou un agent MCP, relue en mode différence avant acceptation."
outline: [2, 3]
verified: "2.9.1"
---

# Génération de scène

Un LLM ou un agent MCP propose des blocs, et la scène passe en mode différence. Rien n'est gardé sans un clic sur <Ui i18n="common.accept" en="Accept">Accepter</Ui>.

<Ui i18n="panel.blueprints.actionAi" en="Generate with AI">Générer avec l'IA</Ui>, dans la colonne d'actions du canevas, ouvre la requête. Le modèle utilisé est le LLM par défaut des textes ; sans LLM, la requête attend un agent MCP. La scène reste verrouillée pendant la session.

## Requête {#window}

<DocShot id="sequence-generation/window" alt="Fenêtre Générer une séquence : portée, consigne, issues, garde-fous et réglages" />

<ShotLegend for="sequence-generation/window">

1. La portée : <Ui i18n="sequence.window.scopeExtendTitle" en="Extend">Prolonger</Ui>, <Ui i18n="sequence.window.scopeRewriteTitle" en="Rewrite the texts">Réécrire les textes</Ui>, <Ui i18n="sequence.window.scopeReplaceTitle" en="Replace everything">Tout remplacer</Ui>, qui propose de supprimer tous les blocs.
2. <Ui i18n="sequence.window.directive" en="Directive">Directive</Ui> : ce que la séquence doit raconter. <kbd>↑</kbd> rappelle les directives précédentes.
3. <Ui i18n="sequence.window.issues" en="Outcomes">Issues</Ui> et <Ui i18n="sequence.window.guardrails" en="Guardrails">Garde-fous</Ui> : ce que la scène doit atteindre, et ce que le texte ne doit jamais révéler.
4. <Ui i18n="sequence.window.sectionPath" en="Path">Parcours</Ui> : <Ui i18n="sequence.window.anchor" en="Starting block">Bloc de départ</Ui>, <Ui i18n="sequence.window.blocksRange" en="Blocks">Blocs</Ui>, <Ui i18n="sequence.window.wordsRange" en="Words per line">Mots par réplique</Ui>. Une borne à `0` est libre.
5. Les tons. Un clic ajoute un ton puis monte son intensité, sur trois crans ; un clic droit le retire.
6. <Ui i18n="sequence.window.kinds" en="Allowed blocks">Blocs autorisés</Ui> dans la proposition.
7. <Ui i18n="sequence.window.shuffle" en="Random">Au hasard</Ui> tire des réglages, <Ui i18n="common.clear" en="Clear">Effacer</Ui> les remet, <Ui i18n="sequence.window.generate" en="Generate">Générer</Ui> ouvre la session.

</ShotLegend>

La section <Ui i18n="sequence.window.sectionContext" en="Context">Contexte</Ui> règle la <Ui i18n="sequence.window.cast" en="Cast">Distribution</Ui>, les personnages <Ui i18n="sequence.window.cited" en="Mentioned only">Seulement cités</Ui> et les <Ui i18n="sequence.window.variables" en="Game data">Données du jeu</Ui>.

## Mode différence {#diff}

<DocShot id="sequence-generation/diff" alt="Scène en mode différence : un bloc ajouté bordé de vert, les autres estompés, et le HUD de génération" />

<ShotLegend for="sequence-generation/diff">

1. Le HUD : temps écoulé, nombre de passes, et le compte des blocs ajoutés, modifiés et supprimés.
2. <Ui i18n="sequence.hud.retry" en="Retry">Recommencer</Ui> : un commentaire, et la proposition repart de la scène actuelle.
3. <Ui i18n="common.refuse" en="Refuse">Refuser</Ui> : la scène revient exactement à son état d'avant.
4. <Ui i18n="common.accept" en="Accept">Accepter</Ui> : la proposition devient la scène, en une seule étape d'annulation.

</ShotLegend>

| Bordure | État |
|---|---|
| Verte | Bloc ajouté |
| Jaune | Bloc modifié : texte, distribution, propriétés, options ou cas |
| Rouge, en fantôme | Bloc supprimé |
| Estompé | Bloc intact |

Un bloc proposé se déplace mais ne s'édite pas. Avant de recommencer, un double-clic marque les blocs à reprendre.

## Échec {#failed}

Le HUD affiche la raison, puis <Ui i18n="sequence.hud.resume" en="Resume">Reprendre</Ui>, <Ui i18n="sequence.hud.acceptPartial" en="Accept what is there">Accepter ce qui est là</Ui>, <Ui i18n="common.refuse" en="Refuse">Refuser</Ui>. <Ui i18n="sequence.hud.transcript" en="See what was sent to the model">Voir ce qui a été envoyé au modèle</Ui> montre la requête exacte.

## Agent MCP {#agent}

Un agent MCP peut tenir le rôle du LLM : il lit la requête et envoie ses blocs par passes. En attendant, le HUD affiche <Ui i18n="sequence.hud.waitingForAgent" en="Waiting for your agent">En attente de ton agent</Ui>. Il peut aussi ouvrir la session lui-même ([MCP](/fr/ai/mcp)).

## Pages liées {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader ai/llm-providers ai/mcp writing/variables" />
