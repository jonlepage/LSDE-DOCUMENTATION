---
title: "Journal d'événements"
description: "Erreurs, avertissements et informations de la séance : compteurs, filtres, codes, explication d'un message."
outline: [2, 3]
verified: "2.9.1"
---

# Journal d'événements

Le journal garde chaque message affiché en bas à droite, avec son code et son détail. Il vit le temps de la séance et garde les 500 dernières lignes.

## Compteurs {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="event-log/footer" alt="Compteurs d'avertissements et d'erreurs dans le pied de fenêtre" />
</template>

<ShotLegend for="event-log/footer">

1. Les avertissements : le geste a eu lieu, avec une réserve.
2. Les erreurs : le geste demandé n'a pas eu lieu.

</ShotLegend>

Un clic ouvre le journal sur cette nature. Les compteurs reviennent à zéro quand on vide le journal ou change de projet.

</SideBySide>

## Journal {#log}

<DocShot id="event-log/log" alt="Fenêtre du journal : filtres par nature, recherche, lignes avec leur code" />

<ShotLegend for="event-log/log">

1. Les filtres : <Ui i18n="common.errors" en="Errors">Erreurs</Ui>, <Ui i18n="common.warnings" en="Warnings">Avertissements</Ui>, <Ui i18n="common.information" en="Information">Informations</Ui>.
2. <Ui i18n="eventLog.search" en="Search an event or a code">Chercher un événement ou un code</Ui>.
3. <Ui i18n="eventLog.copyAll" en="Copy everything shown">Copier tout ce qui est affiché</Ui>, <Ui i18n="eventLog.clear" en="Clear the log">Vider le journal</Ui>.
4. Le code du message. Un clic le copie : c'est lui qu'on transmet au support.

</ShotLegend>

Une ligne se déplie sur son détail, par exemple la réponse exacte d'un fournisseur. Un message répété s'additionne sur une seule ligne.

| Bouton de ligne | Effet |
|---|---|
| <Ui i18n="eventLog.explain" en="Ask the assistant what this message means">Demander à l’assistant ce que ce message veut dire</Ui> | Prépare une question sur ce message dans l'[Assistance](/fr/ai/assistant#explain) |
| <Ui i18n="eventLog.copyEntry" en="Copy this line">Copier cette ligne</Ui> | Copie le message et son code |
| <Ui i18n="eventLog.reveal" en="Show in the file explorer">Montrer dans l'explorateur</Ui> | Ouvre le dossier que le message nomme, après un export par exemple |

La durée d'un message à l'écran se règle dans <Ui i18n="appSettings.messages" en="On-screen messages">Messages à l'écran</Ui>, dans les paramètres de l'application.

## Pages liées {#related}

<PageCards pages="ai/assistant settings/app-settings ai/mcp translation/localization resources/faq" />
