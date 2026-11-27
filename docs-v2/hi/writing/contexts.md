---
title: "कॉन्टेक्स्ट"
description: "Key के वेरिएंट बनाना: संख्या, लिंग या गेम के दूसरे डेटा के हिसाब से, इंजन के सफ़िक्स के साथ।"
outline: [2, 3]
verified: "2.9.1"
---

# कॉन्टेक्स्ट

वेरिएंट वह key है जिसका आखिरी सेगमेंट किसी एफ़िक्स पर खत्म होता है: `menu.save_one`, `menu.save_female`। LSDE इन एफ़िक्स को वैसे ही पढ़ता है जैसे गेम का i18n इंजन पढ़ता है।

नए प्रोजेक्ट को तीन ग्रुप मिलते हैं: लिंग, बूलियन और बहुवचन। इन्हें <Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="panel.projectSettings.sectionContexts">Contexts</Ui> में सेट किया जाता है।

## ग्रुप {#groups}

<DocShot id="contexts/settings" alt="Contexts सेक्शन: वेरिएंट वाली एक key का प्रीव्यू और तीन ग्रुप" />

<ShotLegend for="contexts/settings">

1. हर ग्रुप के साथ बनी एक key का प्रीव्यू, और प्रोजेक्ट में कॉन्टेक्स्ट वाली keys की संख्या।
2. <Ui i18n="contextSettings.add">Add a group</Ui>: एक खाली ग्रुप, या एक टेम्पलेट (बहुवचन, ऑर्डिनल, लिंग…)।
3. <Ui i18n="contextSettings.enabled">Read this affix in keys</Ui>: अनचेक होने पर ये keys आम keys की तरह पढ़ी जाती हैं।
4. छोटा नाम, जो बैज पर दिखता है, और ग्रुप का नाम।
5. ग्रुप का रंग, जो उसके बैज पर भी आता है।
6. ऊपर ले जाना, नीचे ले जाना, डुप्लिकेट करना, डिलीट करना। ग्रुप डिलीट करने से कोई key डिलीट नहीं होती।
7. वैल्यू: पहचाने जाने वाले एफ़िक्स।
8. उन keys की संख्या जिनमें इस ग्रुप का कोई एफ़िक्स है।
9. <Ui i18n="contextSettings.llmDescription">Description for the LLM</Ui>: इस प्रोजेक्ट में ग्रुप का मतलब। यह कभी गेम में नहीं जाता।
10. <Ui i18n="common.advanced">Advanced</Ui>: वैल्यू का स्रोत, सेपरेटर, बिना एफ़िक्स वाला वेरिएंट।

</ShotLegend>

ग्रुप का क्रम ही key में एफ़िक्स का क्रम है। i18next बहुवचन को आखिर में चाहता है: `key_male_one`।

### एडवांस्ड {#advanced}

<DocShot id="contexts/advanced" alt="Plurals ग्रुप, उसकी एडवांस्ड सेटिंग्स खुली हुई" />

<ShotLegend for="contexts/advanced">

1. CLDR ग्रुप की वैल्यू, जो प्रोजेक्ट की भाषाओं से निकाली जाती हैं।
2. <Ui i18n="common.values">Values</Ui>: <Ui i18n="contextSettings.sourceList">List written here</Ui>, <Ui i18n="contextSettings.sourceCldrCardinal">Language plurals (CLDR)</Ui>, <Ui i18n="contextSettings.sourceCldrOrdinal">Language ordinals (CLDR)</Ui>।
3. <Ui i18n="common.separator">Separator</Ui>: एफ़िक्स से पहले आने वाला कैरेक्टर, i18next में `_`। डॉट स्वीकार नहीं होता।
4. <Ui i18n="contextSettings.allowsAbsentValue">The variant without this affix is legitimate</Ui>: बिना एफ़िक्स वाली key इंजन के लिए फ़ॉलबैक का काम करती है।

</ShotLegend>

## Key के वेरिएंट बनाना {#decline}

किसी key पर राइट-क्लिक → <Ui i18n="keyMenu.createVariants">Create contexts…</Ui>।

<DocShot id="contexts/modal" alt="Create contexts विंडो: हर ग्रुप के लिए एक कॉलम और keys का प्रीव्यू" />

<ShotLegend for="contexts/modal">

1. ग्रुप का चेकबॉक्स उसकी सभी वैल्यू को चेक या अनचेक करता है।
2. <Ui i18n="contextVariants.absentValue">(none)</Ui>: इस एफ़िक्स के बिना वाली key भी बनाता है।
3. बनने वाली, मौजूदा और डिलीट होने वाली keys का प्रीव्यू।
4. बटन गिनता है कि असल में क्या बनेगा और क्या डिलीट होगा।

</ShotLegend>

चेक करने से वेरिएंट बनता है, अनचेक करने से डिलीट होता है। जिन वेरिएंट में टेक्स्ट है, उन्हें डिलीट से पहले चिह्नित किया जाता है।

## ट्री और एडिटर {#display}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="contexts/tree" alt="Key ट्री: एक बेस key और उसके खुले हुए बहुवचन वेरिएंट" />
</template>

<ShotLegend for="contexts/tree">

1. बेस key का बैज: ग्रुप का अक्षर और वेरिएंट की संख्या। क्लिक करने पर वे खुल जाते हैं।
2. वेरिएंट, अपनी बेस key के नीचे।
3. दूसरी बेस key, उसके वेरिएंट समेटे हुए।

</ShotLegend>

किसी बैज पर राइट-क्लिक सभी keys को खोलता या समेटता है।

</SideBySide>

<DocShot id="contexts/editor" alt="डायलॉग एडिटर: एक key और उसके बहुवचन वेरिएंट एक ब्लॉक में एक के नीचे एक" />

<ShotLegend for="contexts/editor">

1. वे ग्रुप जिनके वेरिएंट ब्लॉकों में दिखते हैं।
2. Key के वेरिएंट और ग्रुप।
3. हर पंक्ति का एफ़िक्स।

</ShotLegend>

## पढ़ने के नियम {#good-to-know}

- केवल आखिरी सेगमेंट मायने रखता है: `menu.one.save` में `one` बहुवचन नहीं है।
- `menu.other` बहुवचन की तरह पढ़ी जाती है, जैसे इंजन इसे पढ़ेगा।
- CLDR ग्रुप केवल प्रोजेक्ट की भाषाओं की श्रेणियाँ देता है: अंग्रेज़ी और फ़्रेंच में `one`, `many` और `other`।

## संबंधित पेज {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-naming translation/localization settings/project-settings" />
