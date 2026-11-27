---
title: "सारांश"
description: "किसी टेक्स्ट या दृश्य का छोटा रूप, जिसे सक्रिय LLM लिखता है; टेक्स्ट बदलने पर यह आउटडेटेड चिह्नित होता है।"
outline: [2, 3]
verified: "2.9.1"
---

# सारांश

सारांश किसी लंबे टेक्स्ट का छोटा रूप है, जो <Ui i18n="metaField.summary">Summary</Ui> प्रॉपर्टी में रखा जाता है। सक्रिय LLM इसे एक क्लिक में लिखता है, लंबित बदलावों से गुज़रे बिना; आप इसे हाथ से भी सुधार सकते हैं।

## एडिटर में {#editor}

<DocShot id="key-summary/editor" alt="एडिटर का ब्लॉक, हेडर के नीचे उसका सारांश" />

<ShotLegend for="key-summary/editor">

1. <Ui i18n="panel.dialogEditor.summarize">Summarise this text into the key properties</Ui>, फिर <Ui i18n="panel.dialogEditor.summaryRedo">Redo the summary</Ui>।
2. सारांश, ब्लॉक के हेडर के नीचे।

</ShotLegend>

30 कैरेक्टर से कम टेक्स्ट होने पर, या कोई LLM उपलब्ध न होने पर, बटन नहीं दिखता।

| बटन | स्थिति |
|---|---|
| एनिमेटेड बार | सारांश बन रहा है। |
| धुँधला | सारांश मौजूदा टेक्स्ट से मेल खाता है। |
| एम्बर, त्रिकोण | सारांश के बाद टेक्स्ट बदल गया है। क्लिक करने पर सारांश फिर से बनता है। |
| लाल | पिछली रिक्वेस्ट विफल रही; कुछ नहीं लिखा गया। |

## फ़ोल्डर {#folder}

<DocShot id="key-summary/folder" alt="Properties पैनल में किसी फ़ोल्डर का Summary फ़ील्ड, एडिट मोड में" />

<ShotLegend for="key-summary/folder">

1. <Ui i18n="panel.properties.summaryRun">Summarise</Ui>: सक्रिय LLM key या फ़ोल्डर का सारांश बनाता है।
2. <Ui i18n="panel.properties.summaryClear">Clear the summary</Ui>।

</ShotLegend>

फ़ोल्डर पर, LLM को उसके अंदर की हर key के टेक्स्ट ट्री के क्रम में मिलते हैं। इसी तरह किसी दृश्य का सारांश बनता है।

## नियम {#source}

- LLM को केवल मुख्य भाषा का टेक्स्ट भेजा जाता है।
- सारांश टेक्स्ट के शब्दों का अधिकतम 30 % होता है, और कम से कम 8 शब्द।
- खाली जवाब, या टेक्स्ट जैसा ही जवाब, अस्वीकार किया जाता है।
- सारांश तभी आउटडेटेड होता है जब टेक्स्ट का अर्थ बदले: केस, विराम चिह्न और स्पेस नहीं गिने जाते।
- हाथ से या MCP एजेंट द्वारा लिखा गया सारांश अप-टू-डेट माना जाता है।
- एक [कस्टम टास्क](/hi/ai/llm-tasks) सारांश को कॉन्टेक्स्ट के रूप में ले सकता है।
- यह पट्टी ऐप सेटिंग्स में छिपाई जा सकती है: <Ui i18n="appSettings.summariesInBlocks">Summaries under block headers</Ui>।

## संबंधित पेज {#related}

<PageCards pages="writing/properties writing/dialog-editor ai/llm-providers ai/llm-tasks settings/app-settings" />
