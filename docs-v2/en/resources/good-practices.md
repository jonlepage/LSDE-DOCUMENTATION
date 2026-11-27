---
title: "Best practices"
description: "Key naming, translatable texts, context for translators and LLMs, a project kept with the game repository."
outline: [2, 3]
verified: "2.9.1"
---

# Best practices

## Keys {#keys}

- A path that reads without the code: `ui.menus.new_game.label`. The <Ui i18n="task.fill">Fill in</Ui> task uses it to write the text.
- The first segment is the namespace: it becomes the language file. See [Key naming](/en/writing/key-naming).
- Write a key in full in the code: `` t(`items.${id}.name`) `` escapes the [scanner](/en/translation/code-scan). A table that maps each value to its full key keeps the link.
- A data field with a unique name, such as `i18nKey`, can be found by an expression; `key` designates anything.

| To avoid | Problem |
|---|---|
| `game.events.001` | Too vague: where is this event used? |
| `scenes.scenes_harbor.intro` | The path repeats itself |
| `ui.menus.new_game_label` | The last segment combines two pieces of information |

## Texts {#writing}

- One whole sentence per key: never two keys put end to end, nor a text cut up by `split()`. Word order changes from one language to another.
- A text that makes sense outside its screen: “Continue to payment” rather than “Click here”.
- Named markers, `{{count}}` rather than `{0}`. A tag carries an identifier, `<img id=1/>`, never a style.
- No idiom or pun in a generic text.
- Plurals and genders as variants (`_one`, `_female`), not in code: each language writes all its forms. See [Contexts](/en/writing/contexts).

## Context {#context}

| Medium | Content |
|---|---|
| [Note](/en/writing/notes) | What is happening and the tone of the line |
| [Property](/en/writing/properties) | A display constraint, a screenshot of the screen |
| [Card](/en/writing/variables) | The character and the way they speak |
| [Custom task](/en/ai/llm-tasks#custom) | The context attached to the LLM request |

## Project and repository {#project}

- Store the `.lsde` in the game repository, and check <Ui i18n="appSettings.projectFolderMirror">Unpacked copy</Ui> to read the differences in Git.
- Set an exporter to run on save: the game files follow the project. See [Scene export](/en/scenes/graph-export).
- Turn on the check for [inconsistencies](/en/translation/cross-language-checks): a lost token shows before the game.
- Approve the reviewed translations: they can no longer be changed by mistake. See [Approval](/en/translation/translation-status).
- Import the game files again before creating the keys the scanner reports as missing.

## Related pages {#related}

<PageCards pages="writing/key-naming writing/contexts writing/notes translation/code-scan translation/cross-language-checks" />
