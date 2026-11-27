---
title: "ऐप सेटिंग्स"
description: "मशीन की सेटिंग्स, सभी प्रोजेक्ट के लिए साझा, सेक्शन-दर-सेक्शन, और कॉन्फ़िगरेशन ट्रांसफ़र।"
outline: [2, 3]
verified: "2.9.1"
---

# ऐप सेटिंग्स

वे सेटिंग्स जो व्यक्ति के साथ चलती हैं, इसी मशीन पर, कभी किसी `.lsde` में नहीं। ये प्रोजेक्ट के किसी डेटा को नहीं छूतीं।

<DocShot id="app-settings/screen" alt="App settings स्क्रीन: सेक्शन की सूची" />

<ShotLegend for="app-settings/screen">

1. सेक्शन। आखिरी बार खोला गया सेक्शन एक सेशन से दूसरे सेशन तक याद रहता है।

</ShotLegend>

## सेक्शन {#sections}

| सेक्शन | कंटेंट | पेज |
|---|---|---|
| <Ui i18n="panel.appSettings.sectionGeneral">General</Ui> | कॉम्पैक्शन, संदेशों की अवधि, फ़ुटर के काउंटर, MCP ब्रिज, LLM छिपाना | [MCP](/hi/ai/mcp#settings) |
| <Ui i18n="common.appearance">Appearance</Ui> | थीम, रंग, घनत्व | [वर्कस्पेस](/hi/getting-started/workspace) |
| <Ui i18n="panel.appSettings.sectionTypography">Typography</Ui> | फ़ॉन्ट, साइज़, मोटाई, लाइन स्पेसिंग | |
| <Ui i18n="common.languages">Languages</Ui> | दोनों कामकाजी भाषाएँ; नंबर 1 इंटरफ़ेस की भाषा है, <kbd>F1</kbd> दोनों की जगह बदलता है | [पहला प्रोजेक्ट](/hi/getting-started/first-project) |
| <Ui i18n="panel.appSettings.sectionExternalEditor">External editor</Ui> | स्कैनर से खुलने वाला सॉफ़्टवेयर | [कोड स्कैनर](/hi/translation/code-scan) |
| <Ui i18n="feature.codeScan">Code scanner</Ui> | स्कैन की सीमाएँ | [कोड स्कैनर](/hi/translation/code-scan) |
| <Ui i18n="panel.appSettings.sectionProviders">AI providers</Ui> | API keys, मॉडल, डिफ़ॉल्ट LLM | [LLM प्रोवाइडर](/hi/ai/llm-providers) |
| <Ui i18n="common.aiTasks">AI tasks</Ui> | निर्देश, सिस्टम मैसेज | [LLM टास्क](/hi/ai/llm-tasks) |
| <Ui i18n="panel.appSettings.sectionSpelling">Spelling</Ui> | जाँची जाने वाली भाषाएँ, स्वीकार किए गए शब्द | |
| <Ui i18n="panel.appSettings.sectionGit">Git</Ui> | अनपैक की गई कॉपी | [प्रोजेक्ट फ़ाइल](/hi/getting-started/project-file#git) |
| <Ui i18n="panel.appSettings.sectionBackup">Backup</Ui> | बैकअप, कॉन्फ़िगरेशन ट्रांसफ़र | [प्रोजेक्ट फ़ाइल](/hi/getting-started/project-file) |

## ट्रांसफ़र {#transfer}

<Ui i18n="panel.appSettings.sectionBackup">Backup</Ui> → <Ui i18n="appSettings.configurationTransfer">Application configuration</Ui> सेटिंग्स को एक JSON फ़ाइल में लिखता है, जिसे पढ़ा और बदला जा सकता है।

- हर विषय के लिए एक चेकबॉक्स: जो चेक नहीं है, उसे छुआ नहीं जाता, न एक्सपोर्ट में, न इम्पोर्ट में।
- API keys मशीन के क्रेडेंशियल वॉल्ट में ही रहती हैं।
- इम्पोर्ट V1 से एक्सपोर्ट की गई फ़ाइल भी स्वीकार करता है।

## संबंधित पेज {#related}

<PageCards pages="settings/project-settings ai/llm-providers getting-started/workspace getting-started/project-file settings/event-log" />
