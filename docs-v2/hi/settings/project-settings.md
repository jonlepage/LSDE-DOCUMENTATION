---
title: "प्रोजेक्ट सेटिंग्स"
description: ".lsde में सेव होने वाली सेटिंग्स, सेक्शन-दर-सेक्शन, और कॉन्फ़िगरेशन ट्रांसफ़र।"
outline: [2, 3]
verified: "2.9.1"
---

# प्रोजेक्ट सेटिंग्स

वे सेटिंग्स जो प्रोजेक्ट के साथ चलती हैं, `.lsde` में सेव होती हैं। निजी सेटिंग्स [ऐप सेटिंग्स](/hi/settings/app-settings) में हैं।

<DocShot id="project-settings/screen" alt="Project settings स्क्रीन: खोज और सेक्शन की सूची" />

<ShotLegend for="project-settings/screen">

1. खोज किसी सेटिंग को उसके नाम से ढूँढती है, सभी सेक्शन में।
2. सेक्शन, जिनका विवरण उनके सिस्टम के पेज में है।

</ShotLegend>

## सेक्शन {#sections}

| सेक्शन | कंटेंट | पेज |
|---|---|---|
| <Ui i18n="panel.projectSettings.sectionVariables">Variables</Ui> | कार्डों की श्रेणियाँ, फ़ील्ड | [कार्ड](/hi/writing/variables) |
| <Ui i18n="panel.projectSettings.sectionDecorators">Decorators</Ui> | टेक्स्ट पैटर्न, रंग, जिस कार्ड का ज़िक्र है | [डायलॉग एडिटर](/hi/writing/dialog-editor) |
| <Ui i18n="feature.properties">Properties</Ui> | Keys के फ़ील्ड | [प्रॉपर्टीज़](/hi/writing/properties) |
| <Ui i18n="feature.blueprints">Blueprints</Ui> | इंजन की शब्दावली, ब्लॉक प्रॉपर्टीज़, फ़ंक्शन | [ब्लूप्रिंट](/hi/scenes/blueprints) |
| <Ui i18n="feature.voices">Voices</Ui> | किरदारों की आवाज़ें, मुँह | [डबिंग](/hi/voice/voices), [लिप सिंक](/hi/voice/lipsync) |
| <Ui i18n="panel.projectSettings.sectionContexts">Contexts</Ui> | बहुवचन, लिंग, ऑर्डिनल | [कॉन्टेक्स्ट](/hi/writing/contexts) |
| <Ui i18n="panel.projectSettings.sectionSuggestions">Suggestions</Ui> | ट्रिगर | [सुझाव](/hi/writing/suggestions) |
| <Ui i18n="panel.projectSettings.sectionCustomTasks">Custom tasks</Ui> | प्रोजेक्ट के LLM टास्क | [LLM टास्क](/hi/ai/llm-tasks#custom) |
| <Ui i18n="feature.codeScan">Code scanner</Ui> | सोर्स फ़ोल्डर, एक्सप्रेशन | [कोड स्कैनर](/hi/translation/code-scan) |
| <Ui i18n="panel.projectSettings.sectionExporters">Exporters</Ui> | एक्सपोर्ट के डेस्टिनेशन | [दृश्य एक्सपोर्ट](/hi/scenes/graph-export) |
| <Ui i18n="common.dictionary">Dictionary</Ui> | टेक्स्ट पर लागू शब्दावली | |
| <Ui i18n="common.images">Images</Ui> | स्क्रीनशॉट की क्वालिटी और साइज़ | [प्रॉपर्टीज़](/hi/writing/properties) |
| <Ui i18n="panel.projectSettings.sectionHistory">History</Ui> | हर टेक्स्ट के रखे जाने वाले वर्ज़न | [इतिहास](/hi/writing/text-history) |

## ट्रांसफ़र {#transfer}

<Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="panel.appSettings.sectionBackup">Backup</Ui> → <Ui i18n="appSettings.projectConfigurationTransfer">Project configuration</Ui> किसी प्रोजेक्ट की सेटिंग्स को उसके कंटेंट के बिना सेव करता है, ताकि वे दूसरे प्रोजेक्ट पर लगें।

- हर विषय के लिए एक चेकबॉक्स: केवल चेक किए गए विषय जाते और लौटते हैं।
- Keys, टेक्स्ट, दृश्य, टेक और इमेज कभी नहीं जाते।

## संबंधित पेज {#related}

<PageCards pages="settings/app-settings getting-started/project-file writing/variables scenes/graph-export translation/localization" />
