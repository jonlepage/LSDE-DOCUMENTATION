---
title: "दृश्य रीडर"
description: "दृश्य को गेम की तरह चलाना: डायलॉग बॉक्स, चॉइस, रनटाइम प्रॉपर्टीज़ और लॉग।"
outline: [2, 3]
verified: "2.9.1"
---

# दृश्य रीडर

रीडर खुले दृश्य को वैसे ही चलाता है जैसे गेम का इंजन चलाता। यह प्रोजेक्ट में कभी कुछ नहीं लिखता।

कैनवास के एक्शन कॉलम में <Ui i18n="panel.blueprints.actionOpenReader">Open the reader</Ui> इसे खोलता है। प्लेबैक चुने गए ब्लॉक से शुरू होता है, नहीं तो दृश्य के शुरुआती बिंदु (स्टार) से।

## लाइन {#line}

<DocShot id="blueprint-reader/line" alt="दृश्य रीडर: किरदार के चेहरे और नाम के साथ दिखाई गई एक लाइन, और नीचे लॉग" />

<ShotLegend for="blueprint-reader/line">

1. चलाएँ और रोकें। <Ui i18n="panel.blueprintReader.pause">Pause</Ui> ठीक बगल में है।
2. <Ui i18n="panel.blueprintReader.back">Back to the previous line</Ui>।
3. <Ui i18n="panel.blueprintReader.music">Load background music</Ui>। यह संगीत प्रोजेक्ट में शामिल नहीं होता।
4. <Ui i18n="panel.blueprintReader.auto">Auto-advance</Ui>: क्लिक का इंतज़ार किए बिना अगले ब्लॉक पर जाता है, सिवाय `waitInput` ब्लॉक के।
5. <Ui i18n="panel.blueprintReader.natives">Native props</Ui>: `delay`, `timeout`, `waitInput`, `isAsync`, `debug` और `waitForBlocks` लागू करता है। अनचेक होने पर प्लेबैक स्टेप-दर-स्टेप चलता है।
6. <Ui i18n="panel.blueprintReader.speed">Reading speed, in characters per second</Ui>।
7. <Ui i18n="panel.blueprintReader.language">Language played, in the reader only</Ui>।
8. दृश्य के वेरिएबल: गेम की वह स्थिति जिसे कंडीशन और राउटर पढ़ते हैं।
9. डायलॉग बॉक्स: चेहरा, किरदार का नाम और लाइन।
10. लॉग: पार किए गए हर ब्लॉक के लिए एक पंक्ति, बीते समय के साथ। क्लिक करने पर कैनवास में वह ब्लॉक दिखता है।

</ShotLegend>

| इनपुट | असर |
|---|---|
| लाइन दिखते समय क्लिक | पूरी लाइन एक साथ दिखाता है |
| पूरी दिख चुकी लाइन पर क्लिक | अगले ब्लॉक पर जाता है |
| राइट-क्लिक | पिछली लाइन पर लौटता है |

## चॉइस {#choice}

<DocShot id="blueprint-reader/choice" alt="चॉइस ब्लॉक पर दृश्य रीडर: खिलाड़ी के सामने दो विकल्प" />

<ShotLegend for="blueprint-reader/choice">

1. एक विकल्प, चलाई जा रही भाषा में। क्लिक करने पर उसकी एग्ज़िट ली जाती है।
2. दूसरा विकल्प।
3. लॉग में मौजूदा चॉइस ब्लॉक।

</ShotLegend>

## अंत और आवाज़ {#good-to-know}

- जिस ब्लॉक की कोई एग्ज़िट जुड़ी न हो, उस पर प्लेबैक रुक जाता है: <Ui i18n="panel.blueprintReader.hintEnd">No wired exit: the run stops here.</Ui>
- बिना शुरुआती बिंदु वाला दृश्य शुरू नहीं होता: कैनवास में किसी ब्लॉक को एंट्री के रूप में चिह्नित करें।
- डब की गई लाइन अपना टेक सुनाती है; अगर टेक में [लिप सिंक](/hi/voice/lipsync) है, तो चेहरा हिलता है। टेक न हो तो: <Ui i18n="panel.blueprintReader.voiceMissing">No voice in fr</Ui>।

## संबंधित पेज {#related}

<PageCards pages="scenes/blueprints scenes/graph-export voice/voices voice/lipsync" />
