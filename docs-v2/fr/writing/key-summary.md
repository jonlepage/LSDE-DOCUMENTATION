---
title: "Résumés"
description: "Version courte d'un texte ou d'une scène, écrite par le LLM actif, marquée périmée quand le texte change."
outline: [2, 3]
verified: "2.9.1"
---

# Résumés

Le résumé est la version courte d'un texte long, rangée dans la propriété <Ui i18n="metaField.summary" en="Summary">Résumé</Ui>. Le LLM actif l'écrit d'un clic, sans passer par les changements en attente ; il se corrige aussi à la main.

## Dans l'éditeur {#editor}

<DocShot id="key-summary/editor" alt="Bloc de l'éditeur avec son résumé sous l'entête" />

<ShotLegend for="key-summary/editor">

1. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">Résumer ce texte dans les propriétés de la clé</Ui>, puis <Ui i18n="panel.dialogEditor.summaryRedo" en="Redo the summary">Refaire le résumé</Ui>.
2. Le résumé, sous l'entête du bloc.

</ShotLegend>

Le bouton n'apparaît pas sous 30 caractères de texte, ni sans LLM disponible.

| Bouton | État |
|---|---|
| Barres animées | Le résumé est en cours. |
| Assourdi | Le résumé correspond au texte actuel. |
| Ambre, triangle | Le texte a changé depuis le résumé. Un clic le refait. |
| Rouge | La dernière demande a échoué ; rien n'a été écrit. |

## Dossier {#folder}

<DocShot id="key-summary/folder" alt="Champ Résumé d'un dossier dans le panneau Propriétés, en édition" />

<ShotLegend for="key-summary/folder">

1. <Ui i18n="panel.properties.summaryRun" en="Summarise">Résumer</Ui> : le LLM actif résume la clé ou le dossier.
2. <Ui i18n="panel.properties.summaryClear" en="Clear the summary">Effacer le résumé</Ui>.

</ShotLegend>

Sur un dossier, le LLM reçoit les textes de toute sa descendance, dans l'ordre de l'arbre. C'est ainsi qu'on obtient le résumé d'une scène.

## Règles {#source}

- Seul le texte de la langue principale part au LLM.
- Le résumé fait au plus 30 % des mots du texte, et au moins 8 mots.
- Une réponse vide ou identique au texte est refusée.
- Un résumé n'est périmé que si le texte change de sens : casse, ponctuation et espaces ne comptent pas.
- Un résumé écrit à la main ou par un agent MCP est considéré comme à jour.
- Une [tâche personnalisée](/fr/ai/llm-tasks) peut recevoir le résumé comme contexte.
- La bande se masque dans les paramètres de l'application : <Ui i18n="appSettings.summariesInBlocks" en="Summaries under block headers">Résumés sous l'entête des blocs</Ui>.

## Pages liées {#related}

<PageCards pages="writing/properties writing/dialog-editor ai/llm-providers ai/llm-tasks settings/app-settings" />
