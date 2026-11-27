---
title: "इतिहास"
description: "किसी टेक्स्ट के पिछले वर्ज़न, हर भाषा के लिए: तुलना करें, पूरा या कुछ हिस्सा रिस्टोर करें।"
outline: [2, 3]
verified: "2.9.1"
---

# इतिहास

हर टेक्स्ट अपने पिछले वर्ज़न रखता है, भाषा-दर-भाषा। ये प्रोजेक्ट में सेव होते हैं।

## तुलना और रिस्टोर {#compare}

<DocShot id="text-history/compare" alt="मौजूदा टेक्स्ट और पिछले वर्ज़न की तुलना, Close और Restore बटन" />

<ShotLegend for="text-history/compare">

1. बैज: उस टेक्स्ट की भाषा जहाँ कैरेट है, और उसके वर्ज़नों की संख्या। हर क्लिक एक वर्ज़न पीछे जाता है।
2. <Ui i18n="common.close">Close</Ui> कुछ लिखे बिना तुलना से बाहर निकलता है।
3. <Ui i18n="common.restore">Restore</Ui> तुलना वाला वर्ज़न वापस लाता है।

</ShotLegend>

हरे में वह है जो रिस्टोर जोड़ेगा, लाल में वह जो हटाएगा। किसी बदलाव पर क्लिक करने से वह छूट जाता है: तब वर्ज़न का केवल एक हिस्सा रिस्टोर होता है।

| बैज | स्थिति |
|---|---|
| बंद | <Ui i18n="panel.dialogEditor.historyNone">No earlier version for this text</Ui> |
| `en 3` | अंग्रेज़ी टेक्स्ट के तीन पिछले वर्ज़न हैं |
| `en 2/3` | तुलना दूसरे वर्ज़न पर खुली है |

## वर्ज़न का सेव होना {#when}

- बदले गए टेक्स्ट से बाहर निकलने पर: पूरी टाइपिंग एक ही वर्ज़न बनती है।
- कीबोर्ड के बिना हुए बदलाव के लिए (स्वीकार किया गया प्रस्ताव, दृश्य): एक मिनट तक कोई बदलाव न होने के बाद।
- पहले से रखे वर्ज़न जैसा ही टेक्स्ट दोबारा सेव नहीं होता।
- रिस्टोर भी एक वर्ज़न बनाता है, जिसे बाकी वर्ज़नों की तरह अनडू किया जा सकता है।

## सेटिंग्स {#settings}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="panel.projectSettings.sectionHistory">History</Ui>।

<DocShot id="text-history/settings" alt="प्रोजेक्ट सेटिंग्स का History सेक्शन" />

<ShotLegend for="text-history/settings">

1. <Ui i18n="historySettings.keep">Keep text history</Ui>: बंद होने पर आगे कुछ नहीं रखा जाता; जो मौजूद है वह बना रहता है।
2. <Ui i18n="historySettings.maxPerText">Versions per text</Ui>: डिफ़ॉल्ट 20, हर key और हर भाषा के लिए। यह संख्या घटाने पर सबसे पुराने वर्ज़न तुरंत डिलीट हो जाते हैं।
3. <Ui i18n="historySettings.weightTitle">Weight</Ui>, और <Ui i18n="historySettings.clearAll">Forget everything</Ui>, जो बिना पुष्टि के प्रोजेक्ट का इतिहास खाली कर देता है।

</ShotLegend>

## संबंधित पेज {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/pending-changes settings/project-settings" />
