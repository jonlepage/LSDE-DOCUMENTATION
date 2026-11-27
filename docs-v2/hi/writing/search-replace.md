---
title: "खोज"
description: "डायलॉग एडिटर में खोजना: केस, पूरा शब्द, regular expression और प्रस्तावित रिप्लेसमेंट।"
outline: [2, 3]
verified: "2.9.1"
---

# खोज

खोज वही देखती है जो एडिटर दिखाता है: चुना गया फ़ोल्डर और दिख रही भाषाएँ। पूरे प्रोजेक्ट के लिए [key ट्री](/hi/writing/keys-tree) की खोज इस्तेमाल करें।

<kbd>Ctrl</kbd> + <kbd>F</kbd> खोज खोलता है; <kbd>Alt</kbd> + <kbd>F</kbd> इसे रिप्लेस वाली पंक्ति के साथ खोलता है।

## खोज बॉक्स {#hud}

<DocShot id="search-replace/hud" alt="एडिटर के ऊपर खुला खोज बॉक्स, टेक्स्ट में मैच हाइलाइट किए हुए" />

<ShotLegend for="search-replace/hud">

1. <Ui i18n="common.search">Search…</Ui>: मैच लाइनों में हाइलाइट होते हैं।
2. मौजूदा मैच की स्थिति, कुल में से।
3. <Ui i18n="common.matchCase">Match case</Ui>, <Ui i18n="panel.search.wholeWord">Whole word</Ui>, <Ui i18n="common.regularExpression">Regular expression</Ui>।
4. <Ui i18n="panel.search.previous">Previous match</Ui>, <Ui i18n="panel.search.next">Next match</Ui>, <Ui i18n="panel.search.close">Close search</Ui>।
5. <Ui i18n="panel.search.toggleReplace">Show replace</Ui> रिप्लेस वाली पंक्ति खोलता है।
6. <Ui i18n="panel.search.replacePlaceholder">Replace with…</Ui>: रिप्लेसमेंट टेक्स्ट।
7. <Ui i18n="panel.search.replace">Propose replacing this match</Ui>, <Ui i18n="panel.search.replaceAll">Propose replacing every match</Ui>।

</ShotLegend>

| कुंजी | असर |
|---|---|
| <kbd>Enter</kbd> | अगला मैच |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | पिछला मैच |
| <kbd>Esc</kbd> | खोज बंद करता है |

## रिप्लेसमेंट {#proposal}

रिप्लेसमेंट सीधे नहीं लिखा जाता: हर प्रभावित टेक्स्ट को भाषा-दर-भाषा एक प्रस्ताव मिलता है।

<DocShot id="search-replace/proposal" alt="रिप्लेसमेंट का प्रस्ताव: मौजूदा टेक्स्ट, प्रस्तावित रिप्लेसमेंट, Refuse और Accept बटन" />

<ShotLegend for="search-replace/proposal">

1. <Ui i18n="panel.dialogEditor.taskSource">Current text</Ui>: टेक्स्ट, जैसा वह प्रोजेक्ट में है।
2. <Ui i18n="panel.dialogEditor.replaceProposal">Proposed replacement</Ui>: लाल में जो हटेगा, हरे में जो आएगा।
3. <Ui i18n="common.refuse">Refuse</Ui>: टेक्स्ट नहीं बदलता।
4. <Ui i18n="common.accept">Accept</Ui>: रिप्लेसमेंट प्रोजेक्ट में लिखा जाता है।

</ShotLegend>

[लंबित बदलाव](/hi/translation/pending-changes) देखें।

## सीमाएँ {#good-to-know}

- रिप्लेसमेंट को शब्दशः लिया जाता है, regular expression में भी: `$1` वैसे ही `$1` लिखा जाता है।
- LLM टास्क में लगी key छोड़ दी जाती है, और अलग से गिनी जाती है।
- 2,000 से ज़्यादा मैच होने पर गिनती के साथ `+` लगता है, पर सभी रिप्लेस होते हैं।

## संबंधित पेज {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/pending-changes writing/text-history" />
