---
title: "Key naming"
description: "Rules for a key path: refused at creation, tolerated at import, blocked at export."
outline: [2, 3]
verified: "2.9.1"
---

# Key naming

A key's path is its identifier: it is what the game code calls.

```text
menu.options.audio
│    │       └─ the key
│    └───────── a folder
└────────────── the namespace
```

- A key placed at the root has no namespace: the export flags it.
- The `__blueprints__` folder is reserved for scenes.

## Refused at creation {#refused}

<DocShot id="key-naming/refused-path" alt="Path refused in the New key window" />

While you type the path <Zone for="key-naming/refused-path" n="1" />, the reason for the refusal appears below it <Zone for="key-naming/refused-path" n="2" />.

| Refusal | Example |
|---|---|
| Two consecutive dots | `menu..audio` |
| Dot at the start or the end | `.menu`, `menu.` |
| Space at the edge or around a dot | `menu. audio` |
| Invisible character | a non-breaking space pasted from a spreadsheet |
| More than 512 characters | |
| Parent that is already a key | `menu.audio.volume` if `menu.audio` holds a text |
| Existing path, case included | `Menu.Audio` and `menu.audio` |
| In a namespace: `< > : " / \ \| ? *` | `ui:menu` |
| Name reserved by Windows | `con`, `aux`, `nul`, `com1`, `lpt1` |

::: warning Losses avoided
- A parent that is already a key: on export as nested objects, the parent's text would disappear.
- Case: `main.json` and `Main.json` are the same file on Windows and macOS.
:::

## Import and export {#import-export}

| Moment | Faulty path |
|---|---|
| Creation | Refused, with the reason. |
| Import | Accepted and flagged, so that no text is lost. Only an empty segment is dropped. |
| Export | Blocked when one file would overwrite another. |

## Conventions {#conventions}

- Name the location, not the text: `menu.pause.resume` stays correct when the text changes.
- Keep a single letter case: some engines confuse `Start` and `start`.

Renaming a key does not modify the game code. See [Code scanner](/en/translation/code-scan).

## Related pages {#related}

<PageCards pages="writing/keys-tree translation/localization translation/code-scan resources/good-practices" />
