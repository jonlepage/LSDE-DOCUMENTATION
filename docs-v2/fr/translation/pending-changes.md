---
title: "Changements en attente"
description: "Accepter ou refuser les propositions des LLM, des remplacements et des agents MCP, une par une ou en bloc."
outline: [2, 3]
verified: "2.9.1"
---

# Changements en attente

Une réponse de LLM, un remplacement ou une écriture d'agent MCP n'écrit pas directement : elle devient une proposition sur sa rangée, verrouillée jusqu'au verdict.

## Sur la rangée {#row}

<DocShot id="pending-changes/row" alt="Proposition sur la rangée japonaise : texte de départ, texte proposé, boutons Refuser et Accepter" />

<ShotLegend for="pending-changes/row">

1. <Ui i18n="common.refuse" en="Refuse">Refuser</Ui> : la rangée garde son texte.
2. <Ui i18n="common.accept" en="Accept">Accepter</Ui> : le texte proposé s'écrit dans le projet.

</ShotLegend>

À gauche, le texte de départ ; sur une rangée vide, celui de la langue source. À droite, la proposition, mot à mot. Un clic sur un changement l'écarte avant d'accepter le reste.

## Pied de fenêtre {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="pending-changes/footer" alt="Compteur des changements en attente dans le pied de fenêtre" />
</template>

<ShotLegend for="pending-changes/footer">

1. Valide tous les changements en attente, tels quels.
2. Refuse tous les changements en attente, après confirmation.
3. Le nombre de changements prêts sur le total.

</ShotLegend>

</SideBySide>

- Valider en bloc écrit chaque proposition entière, même les changements écartés à la main.
- Le ✕ annule d'abord les tâches inachevées : <Ui i18n="status.tasksCancelUnfinished" en="Cancel the 3 running or failed task(s)">Annuler les 3 tâche(s) en cours ou en échec</Ui>.
- Un second clic sur le ✕ refuse ce qui est revenu.
- Une proposition dont le texte de départ a changé entre-temps n'est pas écrite par la validation en bloc.
- La [génération de scène](/fr/scenes/sequence-generation) a son propre circuit, dans le canevas.

## Pages liées {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/translate-with-llm ai/llm-tasks ai/mcp" />
