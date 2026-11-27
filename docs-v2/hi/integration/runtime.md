---
title: "LSDEDE रनटाइम"
description: "एक्सपोर्ट किए गए दृश्यों का एक्सीक्यूशन इंजन, TypeScript, C#, C++ या GDScript में।"
outline: [2, 3]
verified: "2.9.1"
---

# LSDEDE रनटाइम

LSDEDE `lsde-blueprints` JSON लोड करता है और गेम के अंदर दृश्यों का ग्राफ़ चलाता है। गेम दिखाता है; रनटाइम callbacks के ज़रिए उसे बताता है कि क्या दिखाना है। यह TypeScript, C#, C++ और GDScript में उपलब्ध है, बिना किसी dependency के।

## इनपुट {#input}

| फ़ाइल | स्रोत |
|---|---|
| JSON में दृश्य | [दृश्य एक्सपोर्ट](/hi/scenes/graph-export) |
| टाइप्ड इंटरफ़ेस | एक्सपोर्टर का एक विकल्प |
| हर भाषा के टेक्स्ट | <Ui i18n="panel.projectSettings.exporterBpTextFiles">Write texts separately</Ui> |

कंडीशन और एक्शन उन फ़ंक्शनों को बुलाते हैं जो गेम रनटाइम को देता है।

## भूमिकाएँ {#roles}

| | भूमिका |
|---|---|
| LSDE | ग्राफ़ लिखता है और उसे गेम के बिना दोबारा चलाता है ([दृश्य रीडर](/hi/scenes/blueprint-reader)) |
| रनटाइम | वही ग्राफ़ गेम के अंदर चलाता है, असली वैल्यू के साथ |
| गेम | डायलॉग बॉक्स, विकल्प, पोर्ट्रेट और आवाज़ दिखाता है |

## संसाधन {#resources}

- [रनटाइम डॉक्यूमेंटेशन](https://jonlepage.github.io/LS-Dialog-Editor-Engine/)
- [LLM के लिए पूरी गाइड](https://jonlepage.github.io/LS-Dialog-Editor-Engine/llm-full-guide.txt)
- [TypeScript डेमो](https://jonlepage.github.io/LSDEDE-DEMO-TS/)
- [Unity डेमो](https://jonlepage.github.io/LSDEDE-runtime/)

## संबंधित पेज {#related}

<PageCards pages="scenes/graph-export scenes/blueprints scenes/blueprint-reader integration/unity integration/godot" />
