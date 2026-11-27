---
title: "Inconsistencies"
description: "Tokens lost or added in a translation, compared with the main language: setting, marks, filter."
outline: [2, 3]
verified: "2.9.1"
---

# Inconsistencies

LSDE compares each translation with the main language and flags lost or extra tokens. Only the tokens of decorators that designate a key or a card are compared.

## Setting {#setting}

<Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="panel.appSettings.sectionGeneral">General</Ui> → <Ui i18n="appSettings.divergenceWatch">Cross-language inconsistencies</Ui>. The check is off by default.

<DocShot id="cross-language-checks/setting" alt="Cross-language inconsistencies group of the app settings" />

<ShotLegend for="cross-language-checks/setting">

1. <Ui i18n="appSettings.divergenceWatchTokens">Flag tokens lost in translation</Ui> turns the check on.
2. <Ui i18n="appSettings.divergenceLetterCase">Distinguish letter case</Ui>: `(lia)` and `(Lia)` become two different tokens.

</ShotLegend>

## Editor {#editor}

<DocShot id="cross-language-checks/editor" alt="Block tinted red: the French translation has lost a token present in the English" />

<ShotLegend for="cross-language-checks/editor">

1. The block header turns red.
2. The faulty row. Its tooltip names the difference: <Ui i18n="panel.divergence.missing">fr — amount is missing</Ui>.
3. The token at fault, highlighted in the main language.

</ShotLegend>

## Keys tree {#tree}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="cross-language-checks/tree" alt="Keys tree: a triangle on the faulty key" />
</template>

<ShotLegend for="cross-language-checks/tree">

1. The triangle of the faulty key. Its tooltip names the differences.

</ShotLegend>

The <Ui i18n="panel.keysTree.filterDivergent">Language mismatch</Ui> filter shows only these keys.

</SideBySide>

## Details {#good-to-know}

- An empty translation is never flagged: it is a missing translation.
- A disabled decorator leaves the check.
- If every language is marked, the main language is the one that lost the token.

## Related pages {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/translation-status settings/app-settings settings/project-settings" />
