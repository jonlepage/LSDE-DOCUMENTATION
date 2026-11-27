---
title: "अप्रूवल"
description: "किसी अनुवाद को अप्रूव करके लॉक करना, जानबूझकर खाली पंक्ति चिह्नित करना और आउटडेटेड अनुवाद पहचानना।"
outline: [2, 3]
verified: "2.9.1"
---

# अप्रूवल

हर पंक्ति बताती है कि उसका अनुवाद अप्रूव हुआ है या नहीं, और क्या वह अब भी मुख्य भाषा के टेक्स्ट से मेल खाता है।

## एडिटर में {#row}

<DocShot id="translation-status/row" alt="एडिटर का ब्लॉक: फ़्रेंच पंक्ति अप्रूव की हुई, तीन अनुवाद आउटडेटेड चिह्नित" />

<ShotLegend for="translation-status/row">

1. <Ui i18n="panel.dialogEditor.approve">Mark this translation as approved</Ui>: पंक्ति रीड-ओनली हो जाती है। दूसरा क्लिक उसे फिर खोलता है।
2. <Ui i18n="panel.dialogEditor.translationOutdated">The source text changed after this translation</Ui>: आउटडेटेड अनुवाद की एम्बर घड़ी।
3. भाषा का कोड। उसका टूलटिप आखिरी बदलाव की तारीख बताता है।

</ShotLegend>

## अप्रूवल के नियम {#reset}

- टेक्स्ट में कोई भी बदलाव अप्रूवल हटा देता है: टाइपिंग, स्वीकार किया गया टास्क, रिप्लेसमेंट, इम्पोर्ट, MCP एजेंट।
- बिल्कुल वही टेक्स्ट दोबारा लिखने से अप्रूवल नहीं हटता।
- अप्रूव की गई पंक्ति पर भी <Ui i18n="panel.notes.addNote">Add a note</Ui> किया जा सकता है।
- एक्सपोर्टर केवल अप्रूव किए गए अनुवाद लिख सकता है। [दृश्य एक्सपोर्ट](/hi/scenes/graph-export) देखें।

## जानबूझकर खाली पंक्ति {#empty}

खाली पंक्ति पर चेक मार्क का मतलब है <Ui i18n="panel.dialogEditor.approveEmpty">Nothing to translate in this language</Ui>: वह पंक्ति अब छूटे हुए अनुवाद में नहीं गिनी जाती।

## आउटडेटेड अनुवाद {#outdated}

एम्बर घड़ी ऐसा अनुवाद दिखाती है जो मुख्य भाषा के किसी ऐसे टेक्स्ट से बना था जो बाद में बदल गया।

- मूल टेक्स्ट पर लौटने से घड़ी बंद हो जाती है।
- केस, विराम चिह्न या स्पेस का सुधार कुछ भी आउटडेटेड नहीं करता।
- Key ट्री इन keys को फ़िल्टर करता है: <Ui i18n="panel.keysTree.filterOutdated">Outdated translations</Ui>।
- किसी प्रोजेक्ट को पहली बार खोलने पर सभी अनुवाद अप-टू-डेट माने जाते हैं।

## संबंधित पेज {#related}

<PageCards pages="writing/dialog-editor translation/cross-language-checks translation/pending-changes writing/keys-tree scenes/graph-export" />
