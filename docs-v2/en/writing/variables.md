---
title: "Cards"
description: "The game's characters, items and places: cards, tags cited in the text, categories and roles."
outline: [2, 3]
verified: "2.10.0"
---

# Cards

A card describes a character, an item or a place, cited in the text by a tag. Cards are managed in <Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="panel.projectSettings.sectionVariables">Variables</Ui>.

## List {#list}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="variables/list" alt="List of categories and cards" />
</template>

<ShotLegend for="variables/list">

1. <Ui i18n="common.category">Category</Ui> creates a category.
2. <Ui i18n="panel.projectSettings.addCard">Card</Ui> creates a card in the selected category.
3. A category, with the icon of its role and its number of cards.
4. A card. A double-click renames it; <kbd>Del</kbd> deletes it, without confirmation.

</ShotLegend>
</SideBySide>

| Right-click on | Menu |
|---|---|
| A card | <Ui i18n="panel.references.findAll">Find all references</Ui>, <Ui i18n="common.rename">Rename</Ui>, <Ui i18n="panel.projectSettings.deleteCard">Delete card</Ui> |
| A category | <Ui i18n="panel.projectSettings.addCardHere">New card here</Ui>, <Ui i18n="common.rename">Rename</Ui>, <Ui i18n="panel.projectSettings.deleteCategory">Delete category</Ui> |

Deleting a category keeps its cards: they move to <Ui i18n="panel.projectSettings.unclassified">Unfiled</Ui>.

## Card {#card}

<DocShot id="variables/card" alt="Card detail: tags, name key, appearance, export name" />

<ShotLegend for="variables/card">

1. <Ui i18n="common.enabled">Active</Ui>. Unchecked, the card is no longer recognized: its token is shown raw, and it leaves the scenes and the suggestions.
2. <Ui i18n="panel.projectSettings.tagsLabel">Tags</Ui>: what the text cites. A tag is unique, letter case included. Prefer an identifier (`a1`) to the name.
3. <Ui i18n="panel.projectSettings.nameKeyLabel">Name key</Ui>: the key that holds the card's name in each language.
4. <Ui i18n="panel.projectSettings.inlineIcon">Icon in text</Ui>: an emoji or an image that replaces the token in the editor. The image takes precedence over the emoji.
5. <Ui i18n="panel.projectSettings.portraitIcon">Card portrait</Ui>: the image of the hover card. Empty, the hover card uses the icon in text.
6. <Ui i18n="common.textColor">Text colour</Ui> and <Ui i18n="common.background">Background</Ui> of the token.
7. <Ui i18n="panel.projectSettings.extraLabel">Extra</Ui>: free text, shown in the top right corner of the hover card.
8. <Ui i18n="panel.projectSettings.exportNameLabel">Export name</Ui>: the name the game receives. Empty, it is the first tag.

</ShotLegend>

<DocShot id="variables/card-texts" alt="Properties, note and LLM directive of a card" />

<ShotLegend for="variables/card-texts">

1. <Ui i18n="common.properties">Properties</Ui>: the fields defined by the category.
2. <Ui i18n="common.configure">Configure</Ui> opens the category to set up its properties.
3. <Ui i18n="common.note">Note</Ui>: a text for the team, shown at the bottom of the hover card and in the detail of the [suggestions](/en/writing/suggestions).
4. <Ui i18n="panel.projectSettings.llmDirectiveLabel">LLM directive</Ui>: instructions for an LLM, such as the character's tone. It is not shown on the hover card.

</ShotLegend>

## Category {#category}

<DocShot id="variables/category" alt="Category detail: role, card properties, export names" />

<ShotLegend for="variables/category">

1. <Ui i18n="panel.projectSettings.categoryRole">Role in the software</Ui>: decides where the cards are used (table below).
2. The checkbox shows the property on the hover cards. Unchecked, the values remain.
3. The property type: <Ui i18n="common.text">Text</Ui>, <Ui i18n="common.longText">Long text</Ui>, <Ui i18n="common.number">Number</Ui>, <Ui i18n="panel.projectSettings.fieldTypeBoolean">Boolean</Ui>, <Ui i18n="common.color">Colour</Ui>.
4. The number of cards that fill in the property.
5. Move up, move down, delete. A property recreated under the same name gets its values back.
6. <Ui i18n="panel.projectSettings.addFieldButton">Property</Ui> adds a property to every card of the category.
7. <Ui i18n="panel.projectSettings.exportNamesLabel">Export names</Ui> of the cards, used if the category has a role.

</ShotLegend>

| Role | Use |
|---|---|
| <Ui i18n="common.none">None</Ui> | Organization only |
| <Ui i18n="panel.projectSettings.roleCharacters">Characters</Ui> | Cast of the scene blocks and of the voices |
| <Ui i18n="panel.projectSettings.roleEmotions">Emotions</Ui> | Vocabulary of the scene blocks |
| <Ui i18n="panel.projectSettings.rolePlaces">Places</Ui> | Setting offered to [scene generation](/en/scenes/sequence-generation) |

Below the role, <Ui i18n="panel.projectSettings.categoryUnspoken">Not spoken</Ui> is for markers meant for the engine, such as `{{eye10:800}}`. Their tokens no longer split the lines and are left out of the text sent to the voice; they stay in the game text.

Checking the box makes the takes that contained these tokens outdated. See [Voice acting](/en/voice/voices#takes).

## In the text {#in-text}

<DocShot id="variables/hover" alt="A card’s hover card, opened over a token in the editor" />

<ShotLegend for="variables/hover">

1. The token, shown with the card's icon.
2. The card's tags.
3. The filled-in properties.
4. The card's note.
5. <Ui i18n="variableCard.usageCount">references in the project</Ui>: a click opens the references panel.

</ShotLegend>

When the pointer is over the token, the hover card opens, then closes. With the caret in the token, it stays open and can be clicked.

A new project cites a card with three decorators: `{{@a1}}`, `{{a1}}` and `{:a1}`. See <Ui i18n="panel.projectSettings.sectionDecorators">Decorators</Ui>.

## References {#references}

The <Ui i18n="panel.references.title">References</Ui> panel lists the places where a card is cited, one row per citation: the key, the language and the passage of text. A click on a row brings the key into the editor.

It opens with a right-click on a card → <Ui i18n="panel.references.findAll">Find all references</Ui>, or with the reference count at the bottom of its hover card. The list stays up to date while you write, and has as many rows as the citation count on the hover card.

Only the key texts are read: notes, properties and scene block fields are not included.

## Related pages {#related}

<PageCards pages="writing/dialog-editor writing/suggestions scenes/blueprints scenes/sequence-generation voice/voices settings/project-settings" />
