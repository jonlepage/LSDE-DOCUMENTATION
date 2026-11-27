---
title: "ब्लूप्रिंट"
description: "जुड़े हुए ब्लॉकों से बना दृश्य: ब्लॉक के प्रकार, कैनवास के कंट्रोल और ऑटो लेआउट।"
outline: [2, 3]
verified: "2.9.1"
---

# ब्लूप्रिंट

दृश्य कनेक्शनों से जुड़े ब्लॉकों का एक ग्राफ़ है। हर दृश्य `__blueprints__` के अंदर एक फ़ोल्डर है, और हर ब्लॉक एक key (`DIALOG-001`)।

## स्क्रीन {#window}

<Ui i18n="layouts.factoryBlueprint">BLUEPRINT</Ui> लेआउट में दृश्य बनाने के लिए ज़रूरी सब कुछ एक साथ है।

<DocShot id="blueprints/window" alt="BLUEPRINT लेआउट: दृश्यों का ट्री, कैनवास, प्रॉपर्टीज़ और डायलॉग एडिटर" />

<ShotLegend for="blueprints/window">

1. प्रोजेक्ट के दृश्य और उनके ब्लॉक।
2. एक्शन कॉलम: <Ui i18n="panel.blueprints.actionTemplate">Create from a block template</Ui>, <Ui i18n="common.undo">Undo</Ui>, <Ui i18n="common.redo">Redo</Ui>, <Ui i18n="panel.blueprints.actionAi">Generate with AI</Ui>, <Ui i18n="panel.blueprints.actionOpenReader">Open the reader</Ui>।
3. दृश्य में ब्लॉकों की संख्या, प्रकार के हिसाब से।
4. शॉर्टकट की रिमाइंडर सूची, सिलेक्शन के हिसाब से। <kbd>H</kbd> इसे छिपाता है।
5. <Ui i18n="panel.blueprints.settingsTitle">Graph settings</Ui>: ग्रिड, स्नैपिंग, इनर्शिया, कनेक्शन, मिनीमैप, इमेज के रूप में एक्सपोर्ट।
6. दृश्य के <Ui i18n="panel.blueprints.layoutsTitle">Auto layouts</Ui>।
7. चुने गए ब्लॉक की प्रॉपर्टीज़ और टेक्स्ट, सभी भाषाओं में।

</ShotLegend>

## ब्लॉक {#blocks}

<DocShot id="blueprints/scene" alt="पाँच ब्लॉकों का दृश्य: एक लाइन, दो विकल्पों वाला एक चॉइस, दो जवाब और एक नोट" />

| कुंजी | प्रकार | कंटेंट | एग्ज़िट |
|---|---|---|---|
| <kbd>D</kbd> | <Ui i18n="panel.blueprints.kindDialog">Dialogue</Ui> | एक अनुवादित लाइन और उसे बोलने वाला किरदार | एक |
| <kbd>C</kbd> | <Ui i18n="panel.blueprints.kindChoice">Choice</Ui> | खिलाड़ी के विकल्प, हर एक अनुवादित | हर विकल्प के लिए एक |
| <kbd>B</kbd> | <Ui i18n="panel.blueprints.kindCondition">Condition</Ui> | क्रम से जाँचे जाने वाले केस: पहला सही केस जीतता है | हर केस के लिए एक + डिफ़ॉल्ट |
| <kbd>R</kbd> | <Ui i18n="panel.blueprints.kindRouter">Router</Ui> | सभी केस जाँचे जाते हैं: हर सही केस अपना ट्रैक शुरू करता है | हर केस के लिए एक + `then`, `catch` |
| <kbd>A</kbd> | <Ui i18n="panel.blueprints.kindAction">Action</Ui> | गेम इंजन के फ़ंक्शन कॉल | `then`, `catch` |
| <kbd>N</kbd> | <Ui i18n="panel.blueprints.kindNote">Note</Ui> | टीम के लिए एक टेक्स्ट, जो कभी एक्सपोर्ट नहीं होता | कोई नहीं |

- ब्लॉक चुना हुआ हो तो नया ब्लॉक उसकी सक्रिय एग्ज़िट से जुड़ जाता है। सिलेक्शन न हो तो वह व्यू के बीच में बिना कनेक्शन के आता है।
- डिलीट किए गए ब्लॉक का नंबर कभी दोबारा इस्तेमाल नहीं होता।
- दृश्य का नाम बदलने पर उसके ब्लॉकों की keys के नाम भी बदल जाते हैं।
- Key ट्री में लाइनें धुँधली दिखती हैं: उनका अनुवाद वहाँ होता है, पर वे कैनवास से बनाई और डिलीट की जाती हैं।

## कंट्रोल {#gestures}

| इनपुट | असर |
|---|---|
| माउस व्हील | कर्सर के आसपास ज़ूम करता है |
| दायाँ या बीच का बटन दबाकर खींचना | व्यू को खिसकाता है |
| राइट-क्लिक | होवर किए गए ऑब्जेक्ट का मेन्यू खोलता है |
| किसी एग्ज़िट से खींचना | कनेक्शन बनाता है, जिसे किसी ब्लॉक पर छोड़ना होता है |
| किसी ब्लॉक को खींचना | सिलेक्शन को खिसकाता है, स्नैपिंग और गाइड के साथ |
| डबल-क्लिक | होवर की गई लाइन या विकल्प में लिखना शुरू करता है |
| <kbd>F</kbd> | <Ui i18n="panel.blueprints.fit">Fit to content</Ui> |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> · <kbd>Esc</kbd> · <kbd>Del</kbd> | सब चुनना · सिलेक्शन हटाना · डिलीट करना |
| <kbd>↑</kbd> <kbd>↓</kbd> | चुने गए ब्लॉक की <Ui i18n="panel.blueprints.hintPort">Active exit</Ui> |
| <kbd>←</kbd> <kbd>→</kbd> | एक ब्लॉक से दूसरे तक <Ui i18n="panel.blueprints.hintFollow">Follow the wires</Ui> |
| <kbd>Ctrl</kbd> + ऐरो | <Ui i18n="panel.blueprints.hintNudge">Move the block</Ui> |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | अनडू करता है, केवल खुले दृश्य में |

## कैनवास मेन्यू {#menu}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="blueprints/menu" alt="कैनवास की खाली जगह पर राइट-क्लिक का मेन्यू, New सब-मेन्यू खुला हुआ" />
</template>

<ShotLegend for="blueprints/menu">

1. <Ui i18n="panel.blueprints.newBlock">New</Ui>: कर्सर के नीचे एक ब्लॉक बनाता है।
2. ब्लॉक के छह प्रकार, अपने अक्षर के साथ।

</ShotLegend>

इसी मेन्यू से <Ui i18n="panel.blueprints.snap">Snap to grid</Ui>, <Ui i18n="panel.blueprints.settingsMinimap">Minimap</Ui>, <Ui i18n="panel.blueprints.settingsMainTrack">Main track number</Ui> और <Ui i18n="common.shortcuts">Shortcuts</Ui> चालू या बंद होते हैं।

</SideBySide>

## ऑटो लेआउट {#layouts}

<SideBySide media="left" width="60px">
<template #media>
<DocShot id="blueprints/layouts" alt="ऑटो लेआउट का कॉलम" />
</template>

| लेआउट | असर |
|---|---|
| <Ui i18n="panel.blueprints.layoutFlow">Flow</Ui> | गहराई के कॉलम में व्यवस्थित करता है, कम से कम क्रॉसिंग के साथ |
| <Ui i18n="panel.blueprints.layoutTree">Tree</Ui> | हर ब्रांच के लिए एक पट्टी रखता है |
| <Ui i18n="panel.blueprints.layoutLanes">Lanes</Ui> | हर किरदार को उसकी अपनी पंक्ति में रखता है |
| <Ui i18n="common.grid">Grid</Ui> | नाम से व्यवस्थित करता है, कनेक्शनों को देखे बिना |
| <Ui i18n="panel.blueprints.layoutCompact">Compact</Ui> | व्यवस्था बनाए रखता है और खाली जगहें हटाता है |
| <Ui i18n="panel.blueprints.spaceIn">Tighten</Ui>, <Ui i18n="panel.blueprints.spaceOut">Spread out</Ui> | सभी दूरियाँ एक स्टेप बदलता है |

</SideBySide>

लॉक किया गया ब्लॉक कभी नहीं हिलता: बाकी ब्लॉक उसके आसपास व्यवस्थित होते हैं।

## संबंधित पेज {#related}

<PageCards pages="scenes/blueprint-reader scenes/sequence-generation scenes/graph-export writing/variables writing/dialog-editor" />
