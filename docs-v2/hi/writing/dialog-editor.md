---
title: "डायलॉग एडिटर"
description: "किसी लाइन को सभी भाषाओं में लिखना और अनुवाद करना: ब्लॉक, टोकन, डेकोरेटर और टूल।"
outline: [2, 3]
verified: "2.9.1"
---

# डायलॉग एडिटर

एडिटर हर चुनी गई key के लिए एक ब्लॉक और हर भाषा के लिए एक पंक्ति दिखाता है। फ़ोल्डर चुनने पर उसकी सभी keys खुलती हैं।

## पैनल {#panel}

<DocShot id="dialog-editor/panel" alt="दो ब्लॉक वाला डायलॉग एडिटर" />

<ShotLegend for="dialog-editor/panel">

1. रेंडरिंग का स्तर: <Ui i18n="panel.dialogEditor.renderDecorated">Full rendering</Ui>, <Ui i18n="panel.dialogEditor.renderTokens">Readable tokens, coloured decorators</Ui>, <Ui i18n="panel.dialogEditor.renderPlain">Plain text, no decoration</Ui>।
2. कॉन्टेक्स्ट फ़िल्टर, जो केवल एक ग्रुप के वेरिएंट दिखाते हैं। [कॉन्टेक्स्ट](/hi/writing/contexts) देखें।
3. दिखाई गई भाषाएँ। क्लिक किसी भाषा को दिखाता या छिपाता है; राइट-क्लिक केवल उसी भाषा को दिखाता है।
4. एक ब्लॉक: एक key और उसकी भाषाएँ।

</ShotLegend>

## ब्लॉक {#block}

<DocShot id="dialog-editor/block" alt="एक key का ब्लॉक और उसके टूल" />

<ShotLegend for="dialog-editor/block">

1. <Ui i18n="panel.dialogEditor.selectKey">Work on this key</Ui>: इस key को ट्री में चुनता है।
2. टेक्स्ट का [इतिहास](/hi/writing/text-history)।
3. <Ui i18n="panel.dialogEditor.openMirror">Open this block in the block mirror</Ui>: केवल यह ब्लॉक, अपनी अलग विंडो में।
4. <Ui i18n="panel.dialogEditor.padlock">Keep this block on screen</Ui>: सिलेक्शन बदलने पर भी ब्लॉक दिखता रहता है।
5. <Ui i18n="panel.dialogEditor.summarize">Summarise this text into the key properties</Ui>। [सारांश](/hi/writing/key-summary) देखें।
6. <Ui i18n="panel.dialogEditor.tasks">AI tasks on this key</Ui>। [LLM टास्क](/hi/ai/llm-tasks) देखें।
7. Key पर लगाया गया एक [नोट](/hi/writing/notes)।
8. भाषा का कोड। उसका टूलटिप आखिरी बदलाव की तारीख बताता है।
9. <Ui i18n="panel.dialogEditor.approve">Mark this translation as approved</Ui>: पंक्ति रीड-ओनली हो जाती है। [अप्रूवल](/hi/translation/translation-status) देखें।

</ShotLegend>

## टोकन और डेकोरेटर {#tokens}

| तत्व | भूमिका |
|---|---|
| टोकन | किसी लाइन का बदलने वाला हिस्सा, जैसे `{{count}}`। वाक्य सुधारते समय यह टूटता नहीं। |
| डेकोरेटर | प्रोजेक्ट का अपना पैटर्न, जैसे इंजन का कोई टैग, जो [प्रोजेक्ट सेटिंग्स](/hi/settings/project-settings) में तय होता है। |

<Ui i18n="panel.dialogEditor.renderPlain">Plain text, no decoration</Ui> वही सटीक टेक्स्ट दिखाता है जो गेम को मिलेगा।

## टेक्स्ट में राइट-क्लिक {#text-menu}

<SideBySide media="right" width="320px">
<template #media>
<DocShot id="dialog-editor/text-menu" alt="टेक्स्ट में राइट-क्लिक का मेन्यू" />
</template>

<ShotLegend for="dialog-editor/text-menu">

1. Key पर <Ui i18n="panel.notes.addNote">Add a note</Ui>, चुना गया हिस्सा कोट के रूप में साथ रहता है।
2. <Ui i18n="common.aiTasks">AI tasks</Ui>: टेक्स्ट का अनुवाद करना, उसे सुधारना या दोबारा लिखना। [LLM टास्क](/hi/ai/llm-tasks) देखें।

</ShotLegend>
</SideBySide>

## पहले और बाद {#diff}

कोई प्रस्ताव (LLM टास्क, MCP एजेंट, रिप्लेसमेंट) अपनी पंक्ति पर शब्द-दर-शब्द दिखता है। आप एक हिस्सा या पूरी पंक्ति स्वीकार या अस्वीकार करते हैं। [लंबित बदलाव](/hi/translation/pending-changes) देखें।

## संबंधित पेज {#related}

<PageCards pages="writing/keys-tree writing/properties writing/notes translation/translation-status translation/pending-changes ai/llm-tasks" />
