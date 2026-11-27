---
title: "MCP"
description: "Brancher Claude Code, Cursor ou un autre agent MCP sur le projet ouvert : installation, écritures, sécurité."
outline: [2, 3]
verified: "2.9.1"
---

# MCP

Un agent MCP, comme Claude Code ou Cursor, travaille dans le projet ouvert : il lit, crée, règle et traduit.

## Installation {#setup}

Ajoutez le serveur au fichier `.mcp.json`, à la racine du projet du jeu :

```json
{
  "mcpServers": {
    "lsde": {
      "command": "npx",
      "args": ["-y", "@lsde/mcp-server@2"]
    }
  }
}
```

Redémarrez l'agent, LSDE ouvert. `@2` vise LSDE 2 ; `@1` reste celui de LSDE 1.

| Outil | Rôle |
|---|---|
| `lsde_describe_capabilities` | Liste les outils ; la liste vient du LSDE ouvert, pas du paquet |
| `lsde_connection_status` | Dit pourquoi aucun outil n'apparaît : LSDE fermé, pont éteint, licence |

## Écritures {#writes}

| Action de l'agent | Effet |
|---|---|
| Lire | Rien ne change |
| Structure : clés, fiches, scènes, réglages | Écrit dans le projet ouvert ; le disque change à l'enregistrement |
| Texte du jeu | Devient une proposition à accepter. Voir [Changements en attente](/fr/translation/pending-changes) |
| Exporter, générer une voix | Écrit sur le disque, ou dépense un appel facturé |

Chaque appel s'annonce par un message en bas à droite : <Ui i18n="toast.mcpReads" en="Assistant — read">Assistant — lecture</Ui>, <Ui i18n="toast.mcpWritesProject" en="Assistant — project changed">Assistant — projet modifié</Ui>, <Ui i18n="toast.mcpProposes" en="Assistant — changes to review">Assistant — changements à valider</Ui>, <Ui i18n="toast.mcpSpends" en="Assistant — paid generation">Assistant — génération payante</Ui>.

Fermer le projet sans l'enregistrer défait tout ce que l'agent a écrit depuis le dernier enregistrement.

Pour une scène entière, voir [Génération de scène](/fr/scenes/sequence-generation).

## Réglages du pont {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">Paramètres globaux</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">Général</Ui> :

| Réglage | Défaut | Effet |
|---|---|---|
| <Ui i18n="appSettings.mcpBridgeOpen" en="Open the bridge port">Ouvrir le port du pont</Ui> | coché | Décoché, aucun agent n'atteint le projet |
| <Ui i18n="appSettings.mcpBridgePort" en="Port">Port</Ui> | 9225 | L'agent le découvre seul |
| <Ui i18n="appSettings.mcpBridgeFollow" en="Follow the agent">Suivre l’agent</Ui> | | Chaque modification ouvre l'écran qu'elle touche, sauf pendant la frappe |

## Sécurité {#security}

- Le pont n'écoute que la machine elle-même.
- Un jeton de 32 octets, tiré à chaque démarrage, est écrit dans `~/.lsde/mcp-bridge.json`.
- Une requête venue d'un navigateur est refusée.
- Le pont fait partie des plans Professional, Enterprise et Education, et de l'essai. Voir [Licence](/fr/getting-started/license).

## Pages liées {#related}

<PageCards pages="translation/pending-changes scenes/sequence-generation integration/deep-links ai/llm-providers getting-started/license" />
