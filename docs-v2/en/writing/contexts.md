---
title: "Contexts"
description: "Vary a key by number, gender or other game data, with the engine's suffixes."
outline: [2, 3]
verified: "2.9.1"
---

# Contexts

A variant is a key whose last segment ends with an affix: `menu.save_one`, `menu.save_female`. LSDE reads these affixes the way the game's i18n engine does.

A new project receives three groups: gender, boolean and plural. They are set up in <Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="panel.projectSettings.sectionContexts">Contexts</Ui>.

## Groups {#groups}

<DocShot id="contexts/settings" alt="Contexts section: preview of a varied key and three groups" />

<ShotLegend for="contexts/settings">

1. The preview of a key composed with each group, and the number of context keys in the project.
2. <Ui i18n="contextSettings.add">Add a group</Ui>: an empty group, or a template (plurals, ordinals, gender…).
3. <Ui i18n="contextSettings.enabled">Read this affix in keys</Ui>: unchecked, these keys are read as ordinary keys.
4. The short name, shown on the badges, and the group name.
5. The group color, used on its badges.
6. Move up, move down, duplicate, delete. Deleting a group deletes no key.
7. The values: the recognized affixes.
8. The number of keys that carry an affix of the group.
9. <Ui i18n="contextSettings.llmDescription">Description for the LLM</Ui>: what the group means in this project. It never goes into the game.
10. <Ui i18n="common.advanced">Advanced</Ui>: source of the values, separator, variant without affix.

</ShotLegend>

The order of the groups is the order of the affixes in the key. i18next expects the plural last: `key_male_one`.

### Advanced {#advanced}

<DocShot id="contexts/advanced" alt="Plurals group with its advanced settings expanded" />

<ShotLegend for="contexts/advanced">

1. The values of a CLDR group, deduced from the project languages.
2. <Ui i18n="common.values">Values</Ui>: <Ui i18n="contextSettings.sourceList">List written here</Ui>, <Ui i18n="contextSettings.sourceCldrCardinal">Language plurals (CLDR)</Ui>, <Ui i18n="contextSettings.sourceCldrOrdinal">Language ordinals (CLDR)</Ui>.
3. <Ui i18n="common.separator">Separator</Ui>: what comes before the affix, `_` in i18next. A dot is refused.
4. <Ui i18n="contextSettings.allowsAbsentValue">The variant without this affix is legitimate</Ui>: the key without affix serves as the engine's fallback.

</ShotLegend>

## Vary a key {#decline}

Right-click a key → <Ui i18n="keyMenu.createVariants">Create contexts…</Ui>.

<DocShot id="contexts/modal" alt="Create contexts window: one column per group and the preview of the keys" />

<ShotLegend for="contexts/modal">

1. The group's checkbox checks or unchecks all its values.
2. <Ui i18n="contextVariants.absentValue">(none)</Ui>: also produces the key without this affix.
3. The preview of the keys created, existing and deleted.
4. The button counts what will actually be created and deleted.

</ShotLegend>

Checking creates a variant, unchecking deletes it. Variants that contain text are flagged before deletion.

## Tree and editor {#display}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="contexts/tree" alt="Keys tree: a base key and its plural variants expanded" />
</template>

<ShotLegend for="contexts/tree">

1. The badge of a base key: group letter and number of variants. A click expands them.
2. The variants, arranged under their base key.
3. Another base key, its variants collapsed.

</ShotLegend>

A right-click on a badge expands or collapses every key.

</SideBySide>

<DocShot id="contexts/editor" alt="Dialog editor: a key and its plural variants stacked in one block" />

<ShotLegend for="contexts/editor">

1. The groups whose variants are shown in the blocks.
2. The key's variants and groups.
3. The affix of each row.

</ShotLegend>

## Reading rules {#good-to-know}

- Only the last segment counts: in `menu.one.save`, `one` is not a plural.
- `menu.other` is read as a plural, the way the engine will read it.
- A CLDR group offers only the categories of the project languages: in English and French, `one`, `many` and `other`.

## Related pages {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-naming translation/localization settings/project-settings" />
