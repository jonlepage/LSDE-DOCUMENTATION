---
title: "वर्कस्पेस"
description: "पैनल, टैब, अलग की गई विंडो, सेव किए गए लेआउट और View मेन्यू।"
outline: [2, 3]
verified: "2.9.1"
---

# वर्कस्पेस

वर्कस्पेस सेल में रखे पैनलों से बना है, और हर पैनल का अपना टैब होता है।

<DocShot id="workspace/window" alt="LSDE की विंडो, WRITE लेआउट" />

<ShotLegend for="workspace/window">

1. ऐप्लिकेशन के मेन्यू।
2. बिंदु बताता है कि कुछ बदलाव सेव नहीं हुए हैं।
3. सेव किए गए लेआउट।
4. पैनलों के शॉर्टकट: एक क्लिक पैनल को खोलता या बंद करता है।
5. एक सेल के टैब।
6. विंडो का फ़ुटर: काउंटर, लंबित बदलाव, LLM प्रोवाइडर।

</ShotLegend>

## पैनल {#panels}

- दूसरी टैब बार पर ड्रैग किया गया टैब वहीं स्टैक हो जाता है।
- सेपरेटर सेल का आकार बदलते हैं।
- पैनल बंद करने से कुछ नहीं खोता: उसका कंटेंट प्रोजेक्ट में रहता है।
- सभी पैनलों की सूची View → <Ui i18n="viewMenu.panels">Panels</Ui> में है।

<SideBySide media="right" width="220px">
<template #media>
<DocShot id="workspace/tab-bar" alt="टैब बार के आखिर में बटन" />
</template>

होवर करने पर टैब बार के आखिर में तीन बटन दिखते हैं:

<ShotLegend for="workspace/tab-bar">

1. <Ui i18n="dock.detachView">Detach view into a window</Ui>
2. <Ui i18n="dock.maximize">Maximize panel</Ui>
3. <Ui i18n="common.advancedActions">Advanced actions</Ui>

</ShotLegend>
</SideBySide>

## अलग विंडो {#detach}

सिलेक्शन मुख्य विंडो के साथ साझा रहता है।

| बटन | असर |
|---|---|
| <Ui i18n="dock.reattachView">Bring the view back into the layout</Ui> | पैनल अपनी जगह लौट आता है। |
| <Ui i18n="dock.detachedWindow.pinOnTop">Keep in front of other windows</Ui> | विंडो बाकी विंडो के ऊपर रहती है। |
| क्रॉस | पैनल बंद करता है। दोबारा खोलने पर वह अपनी अलग विंडो में आता है। |

डिस्कनेक्ट किए गए मॉनिटर पर रह गई विंडो, LSDE शुरू होने पर किसी दिखने वाले मॉनिटर पर लौट आती है।

## पैनल मेन्यू {#system-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/system-menu" alt="किसी पैनल का Advanced actions मेन्यू" />
</template>

<Ui i18n="common.advancedActions">Advanced actions</Ui> पैनल की कार्रवाइयों की सूची देता है, फिर:

<ShotLegend for="workspace/system-menu">

1. इस पैनल के बारे में एक सवाल, जो [सहायक](/hi/ai/assistant) में तैयार होता है पर भेजा नहीं जाता।
2. <Ui i18n="feature.documentation">Documentation</Ui>
3. <Ui i18n="viewMenu.panels">Panels</Ui>

</ShotLegend>

<Ui i18n="common.restoreDefaults">Restore defaults</Ui> कुछ करने से पहले बताता है कि क्या रीसेट होगा।

</SideBySide>

## लेआउट {#layouts}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="workspace/layouts-menu" alt="सेव किए गए लेआउट का मेन्यू" />
</template>

हर बैज एक लेआउट वापस लाता है। चार लेआउट साथ आते हैं: WRITE, BLUEPRINT, VOICE, SETTINGS। लेआउट में अलग की गई विंडो भी शामिल होती हैं।

<ShotLegend for="workspace/layouts-menu">

1. <Ui i18n="layouts.new">New layout</Ui>: मौजूदा व्यवस्था को एक नाम से सेव करता है।
2. <Ui i18n="layouts.load">Load a layout</Ui>, या उसे एडिट या डिलीट करें।
3. <Ui i18n="layouts.compact">Compact display</Ui>: हेडर में केवल यही मेन्यू रहता है।
4. <Ui i18n="layouts.lockOrder">Lock the order</Ui>: बैज अब माउस से नहीं खिसकते।
5. <Ui i18n="viewMenu.restoreLayout">Restore the original layout</Ui>: पुष्टि के बाद पैनल और चारों मूल लेआउट वापस लाता है।

</ShotLegend>
</SideBySide>

## View मेन्यू {#view-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/view-menu" alt="View मेन्यू" />
</template>

<ShotLegend for="workspace/view-menu">

1. <Ui i18n="viewMenu.panels">Panels</Ui>
2. <Ui i18n="feature.zenMode">Focus mode</Ui>: <Ui i18n="viewMenu.zenOff">Show everything</Ui>, <Ui i18n="viewMenu.zenPanels">Without panel headers</Ui>, <Ui i18n="viewMenu.zenFull">Nothing around</Ui>। <kbd>F11</kbd> इनके बीच बारी-बारी से बदलता है।
3. <Ui i18n="common.theme">Theme</Ui>
4. <Ui i18n="viewMenu.layouts">Layouts</Ui>

</ShotLegend>
</SideBySide>

बंद करते समय LSDE लेआउट, अलग की गई विंडो और प्रोजेक्ट में आपकी जगह याद रखता है।

## संबंधित पेज {#related}

<PageCards pages="getting-started/project-file settings/app-settings ai/assistant resources/shortcuts" />
