---
title: "असंगतियाँ"
description: "मुख्य भाषा की तुलना में किसी अनुवाद में खोए या अतिरिक्त टोकन: सेटिंग, निशान और फ़िल्टर।"
outline: [2, 3]
verified: "2.9.1"
---

# असंगतियाँ

LSDE हर अनुवाद की तुलना मुख्य भाषा से करता है और खोए या अतिरिक्त टोकन चिह्नित करता है। केवल उन डेकोरेटर के टोकन की तुलना होती है जो किसी key या कार्ड को दर्शाते हैं।

## सेटिंग {#setting}

<Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="panel.appSettings.sectionGeneral">General</Ui> → <Ui i18n="appSettings.divergenceWatch">Cross-language inconsistencies</Ui>। यह जाँच डिफ़ॉल्ट रूप से बंद रहती है।

<DocShot id="cross-language-checks/setting" alt="ऐप सेटिंग्स का Cross-language inconsistencies ग्रुप" />

<ShotLegend for="cross-language-checks/setting">

1. <Ui i18n="appSettings.divergenceWatchTokens">Flag tokens lost in translation</Ui> जाँच चालू करता है।
2. <Ui i18n="appSettings.divergenceLetterCase">Distinguish letter case</Ui>: `(lia)` और `(Lia)` दो अलग टोकन बन जाते हैं।

</ShotLegend>

## एडिटर {#editor}

<DocShot id="cross-language-checks/editor" alt="लाल रंग वाला ब्लॉक: फ़्रेंच अनुवाद में अंग्रेज़ी में मौजूद एक टोकन खो गया है" />

<ShotLegend for="cross-language-checks/editor">

1. ब्लॉक का हेडर लाल हो जाता है।
2. गलत पंक्ति। उसका टूलटिप अंतर बताता है: <Ui i18n="panel.divergence.missing">fr — amount is missing</Ui>।
3. ज़िम्मेदार टोकन, मुख्य भाषा में हाइलाइट किया हुआ।

</ShotLegend>

## Key ट्री {#tree}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="cross-language-checks/tree" alt="Key ट्री: गलत key पर एक त्रिकोण" />
</template>

<ShotLegend for="cross-language-checks/tree">

1. गलत key का त्रिकोण। उसका टूलटिप अंतर बताता है।

</ShotLegend>

<Ui i18n="panel.keysTree.filterDivergent">Language mismatch</Ui> फ़िल्टर केवल इन्हीं keys को दिखाता है।

</SideBySide>

## विवरण {#good-to-know}

- खाली अनुवाद कभी चिह्नित नहीं होता: वह छूटा हुआ अनुवाद है।
- बंद किया गया डेकोरेटर जाँच से बाहर हो जाता है।
- अगर सभी भाषाएँ चिह्नित हैं, तो टोकन मुख्य भाषा में ही खोया है।

## संबंधित पेज {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/translation-status settings/app-settings settings/project-settings" />
