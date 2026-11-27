---
title: "Nommage des clés"
description: "Règles d'un chemin de clé : refus à la création, tolérance à l'import, blocage à l'export."
outline: [2, 3]
verified: "2.9.1"
---

# Nommage des clés

Le chemin d'une clé est son identifiant : c'est lui que le code du jeu appelle.

```text
menu.options.audio
│    │       └─ la clé
│    └───────── un dossier
└────────────── l'espace de noms
```

- Une clé posée à la racine n'a pas d'espace de noms : l'export la signale.
- Le dossier `__blueprints__` est réservé aux scènes.

## Refusé à la création {#refused}

<DocShot id="key-naming/refused-path" alt="Chemin refusé dans la fenêtre Nouvelle clé" />

Pendant la frappe du chemin <Zone for="key-naming/refused-path" n="1" />, la raison du refus s'affiche dessous <Zone for="key-naming/refused-path" n="2" />.

| Refus | Exemple |
|---|---|
| Deux points consécutifs | `menu..audio` |
| Point au début ou à la fin | `.menu`, `menu.` |
| Espace au bord ou autour d'un point | `menu. audio` |
| Caractère invisible | un espace insécable collé depuis un tableur |
| Plus de 512 caractères | |
| Parent qui est déjà une clé | `menu.audio.volume` si `menu.audio` porte un texte |
| Chemin existant, casse comprise | `Menu.Audio` et `menu.audio` |
| Dans un espace de noms : `< > : " / \ \| ? *` | `ui:menu` |
| Nom réservé par Windows | `con`, `aux`, `nul`, `com1`, `lpt1` |

::: warning Pertes évitées
- Un parent déjà clé : à l'export en objets imbriqués, le texte du parent disparaîtrait.
- La casse : `main.json` et `Main.json` sont le même fichier sous Windows et macOS.
:::

## Import et export {#import-export}

| Moment | Chemin fautif |
|---|---|
| Création | Refusé, avec la raison. |
| Import | Accepté et signalé, pour ne perdre aucun texte. Seul un segment vide est écarté. |
| Export | Bloqué quand un fichier en écraserait un autre. |

## Conventions {#conventions}

- Nommez l'emplacement, pas le texte : `menu.pause.resume` reste juste quand le texte change.
- Gardez une seule casse : certains moteurs confondent `Start` et `start`.

Renommer une clé ne modifie pas le code du jeu. Voir [Scanner de code](/fr/translation/code-scan).

## Pages liées {#related}

<PageCards pages="writing/keys-tree translation/localization translation/code-scan resources/good-practices" />
