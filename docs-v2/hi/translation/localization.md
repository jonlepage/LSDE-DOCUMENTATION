---
title: "लोकलाइज़ेशन"
description: "गेम की अनुवाद फ़ाइलें: टेक्नोलॉजी, स्मार्ट इम्पोर्ट, हर namespace और भाषा के पाथ, फ़ॉर्मैट और एक्सपोर्ट।"
outline: [2, 3]
verified: "2.9.1"
---

# लोकलाइज़ेशन

<Ui i18n="panel.localization.title">Localization</Ui> पैनल इम्पोर्ट पर गेम की अनुवाद फ़ाइलें पढ़ता है और एक्सपोर्ट पर उन्हें दोबारा लिखता है। हर namespace की हर भाषा के लिए एक फ़ाइल होती है।

## टेक्नोलॉजी और इम्पोर्ट {#import}

<DocShot id="localization/hero" alt="Localization पैनल का ऊपरी हिस्सा: टेक्नोलॉजी, फ़ॉर्मैट, डॉक्यूमेंटेशन और स्मार्ट इम्पोर्ट" />

<ShotLegend for="localization/hero">

1. गेम की टेक्नोलॉजी: i18next, Unity, Godot, Unreal Engine, RPG Maker, GameMaker, Roblox, SugarCube 2…
2. इस टेक्नोलॉजी का फ़ॉर्मैट (CSV, XLIFF, JSON…), जब उसके कई फ़ॉर्मैट हों।
3. चुनी गई टेक्नोलॉजी का डॉक्यूमेंटेशन।
4. <Ui i18n="panel.localization.smartImport">Smart import</Ui>: अनुवाद फ़ाइलों का फ़ोल्डर चुनें।
5. <Ui i18n="panel.localization.advanced">Advanced options</Ui>: पाथ का पैटर्न और फ़ाइलों का फ़ॉर्मैट।

</ShotLegend>

कुछ भी लिखने से पहले, इम्पोर्ट मिली हुई keys, भाषाएँ और namespace दिखाता है।

::: warning इम्पोर्ट सब कुछ बदल देता है
<Ui i18n="panel.localization.importReplace">Replace and import</Ui> प्रोजेक्ट की सभी keys को बदल देता है। स्क्रीन पहले उन keys की सूची दिखाती है जो गायब होंगी, और उनकी भी जिनकी प्रॉपर्टीज़ खो जाएँगी।
:::

## पाथ और एक्सपोर्ट {#export}

<DocShot id="first-project/export" alt="एक namespace, हर भाषा के लिए एक फ़ाइल पाथ, और Export files बटन" />

<ShotLegend for="first-project/export">

1. एक namespace, असाइन की गई फ़ाइलों की संख्या के साथ।
2. हर भाषा के लिए एक पाथ। <Ui i18n="panel.localization.pathPlaceholder">No file</Ui>: यह भाषा नहीं लिखी जाएगी। राइट-क्लिक पाथ मिटा देता है।
3. <Ui i18n="panel.localization.export">Export files</Ui> हर फ़ाइल को उसके पाथ पर लिखता है।

</ShotLegend>

| एक्शन | असर |
|---|---|
| <Ui i18n="panel.localization.fillAll">Fill every namespace path from one folder</Ui> | पैटर्न के हिसाब से सभी पाथ भरता है, कुछ लिखे बिना। |
| <Ui i18n="common.exportAs">Export as…</Ui> | वही फ़ाइलें किसी दूसरे फ़ोल्डर में लिखता है, पाथ बदले बिना। |

एक ही जगह लिखने वाली दो फ़ाइलें एक्सपोर्ट को रोक देती हैं।

## फ़ॉर्मैट {#format}

<Ui i18n="panel.localization.advanced">Advanced options</Ui> इस प्रोजेक्ट के लिए फ़ॉर्मैट तय करता है:

| सेटिंग | वैल्यू |
|---|---|
| पाथ का पैटर्न | `{locale}` और `{namespace}` टोकन के साथ |
| <Ui i18n="panel.localization.flag.keyNesting">Key structure</Ui> | नेस्टेड ऑब्जेक्ट या डॉट वाली keys |
| फ़ाइल | <Ui i18n="panel.localization.flag.jsonIndentation">Indentation</Ui>, <Ui i18n="panel.localization.flag.lineEnding">EOL</Ui>, <Ui i18n="panel.localization.flag.finalNewline">Final newline</Ui>, <Ui i18n="panel.localization.flag.byteOrderMark">BOM (UTF-8)</Ui> |
| कंटेंट | <Ui i18n="panel.localization.flag.writeKeysWithoutTranslation">Write untranslated keys</Ui>, <Ui i18n="panel.localization.flag.sortKeysAlphabetically">Sort keys</Ui> |

प्रीव्यू <Ui i18n="panel.localization.previewWrites">What LSDE will write</Ui> और <Ui i18n="panel.localization.previewReads">What it understands from it</Ui> को साथ-साथ दिखाता है, किसी प्रोजेक्ट फ़ाइल या पेस्ट की गई फ़ाइल पर।

## विवरण {#good-to-know}

- दृश्यों के टेक्स्ट `__blueprints__` namespace के तहत जाते हैं।
- कई डेस्टिनेशन के लिए, या केवल अप्रूव किए गए अनुवादों के लिए, एक्सपोर्टर इस्तेमाल करें: [दृश्य एक्सपोर्ट](/hi/scenes/graph-export)।

## संबंधित पेज {#related}

<PageCards pages="getting-started/first-project writing/key-naming scenes/graph-export translation/translation-status integration/unity" />
