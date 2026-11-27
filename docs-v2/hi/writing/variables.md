---
title: "कार्ड"
description: "गेम के किरदार, आइटम और स्थान: कार्ड, टेक्स्ट में लिखे टैग, श्रेणियाँ और भूमिकाएँ।"
outline: [2, 3]
verified: "2.10.0"
---

# कार्ड

कार्ड किसी किरदार, आइटम या स्थान का विवरण है, जिसका टेक्स्ट में एक टैग से ज़िक्र होता है। कार्ड <Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="panel.projectSettings.sectionVariables">Variables</Ui> में संभाले जाते हैं।

## सूची {#list}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="variables/list" alt="श्रेणियों और कार्डों की सूची" />
</template>

<ShotLegend for="variables/list">

1. <Ui i18n="common.category">Category</Ui> एक श्रेणी बनाता है।
2. <Ui i18n="panel.projectSettings.addCard">Card</Ui> चुनी गई श्रेणी में एक कार्ड बनाता है।
3. एक श्रेणी, उसकी भूमिका के आइकन और उसके कार्डों की संख्या के साथ।
4. एक कार्ड। डबल-क्लिक उसका नाम बदलता है; <kbd>Del</kbd> उसे बिना पुष्टि के डिलीट करता है।

</ShotLegend>
</SideBySide>

| किस पर राइट-क्लिक | मेन्यू |
|---|---|
| एक कार्ड | <Ui i18n="panel.references.findAll">Find all references</Ui>, <Ui i18n="common.rename">Rename</Ui>, <Ui i18n="panel.projectSettings.deleteCard">Delete card</Ui> |
| एक श्रेणी | <Ui i18n="panel.projectSettings.addCardHere">New card here</Ui>, <Ui i18n="common.rename">Rename</Ui>, <Ui i18n="panel.projectSettings.deleteCategory">Delete category</Ui> |

श्रेणी डिलीट करने पर उसके कार्ड बने रहते हैं: वे <Ui i18n="panel.projectSettings.unclassified">Unfiled</Ui> में चले जाते हैं।

## कार्ड {#card}

<DocShot id="variables/card" alt="कार्ड का विवरण: टैग, नाम की key, रूप, एक्सपोर्ट नाम" />

<ShotLegend for="variables/card">

1. <Ui i18n="common.enabled">Active</Ui>। अनचेक होने पर कार्ड पहचाना नहीं जाता: उसका टोकन कच्चे रूप में दिखता है, और वह दृश्यों और सुझावों से हट जाता है।
2. <Ui i18n="panel.projectSettings.tagsLabel">Tags</Ui>: टेक्स्ट जिनका ज़िक्र करता है। हर टैग यूनिक होता है, केस अलग होने पर भी। नाम की जगह कोई आइडेंटिफ़ायर (`a1`) बेहतर है।
3. <Ui i18n="panel.projectSettings.nameKeyLabel">Name key</Ui>: वह key जिसमें हर भाषा में कार्ड का नाम होता है।
4. <Ui i18n="panel.projectSettings.inlineIcon">Icon in text</Ui>: एक इमोजी या इमेज जो एडिटर में टोकन की जगह दिखती है। इमेज को इमोजी पर प्राथमिकता मिलती है।
5. <Ui i18n="panel.projectSettings.portraitIcon">Card portrait</Ui>: होवर कार्ड की इमेज। खाली होने पर होवर कार्ड टेक्स्ट वाला आइकन इस्तेमाल करता है।
6. टोकन का <Ui i18n="common.textColor">Text colour</Ui> और <Ui i18n="common.background">Background</Ui>।
7. <Ui i18n="panel.projectSettings.extraLabel">Extra</Ui>: कोई भी टेक्स्ट, जो होवर कार्ड के ऊपरी दाएँ कोने में दिखता है।
8. <Ui i18n="panel.projectSettings.exportNameLabel">Export name</Ui>: वह नाम जो गेम को मिलता है। खाली होने पर पहला टैग इस्तेमाल होता है।

</ShotLegend>

<DocShot id="variables/card-texts" alt="किसी कार्ड की प्रॉपर्टीज़, नोट और LLM के लिए निर्देश" />

<ShotLegend for="variables/card-texts">

1. <Ui i18n="common.properties">Properties</Ui>: श्रेणी द्वारा तय किए गए फ़ील्ड।
2. <Ui i18n="common.configure">Configure</Ui> श्रेणी खोलता है, ताकि उसकी प्रॉपर्टीज़ सेट की जा सकें।
3. <Ui i18n="common.note">Note</Ui>: टीम के लिए एक टेक्स्ट, जो होवर कार्ड के नीचे और [सुझावों](/hi/writing/suggestions) के विवरण में दिखता है।
4. <Ui i18n="panel.projectSettings.llmDirectiveLabel">LLM directive</Ui>: LLM के लिए निर्देश, जैसे किरदार का लहजा। यह होवर कार्ड पर नहीं दिखता।

</ShotLegend>

## श्रेणी {#category}

<DocShot id="variables/category" alt="श्रेणी का विवरण: भूमिका, कार्डों की प्रॉपर्टीज़, एक्सपोर्ट नाम" />

<ShotLegend for="variables/category">

1. <Ui i18n="panel.projectSettings.categoryRole">Role in the software</Ui>: तय करता है कि कार्ड कहाँ काम आते हैं (नीचे की तालिका)।
2. चेकबॉक्स प्रॉपर्टी को होवर कार्ड पर दिखाता है। अनचेक होने पर वैल्यू बनी रहती हैं।
3. प्रॉपर्टी का प्रकार: <Ui i18n="common.text">Text</Ui>, <Ui i18n="common.longText">Long text</Ui>, <Ui i18n="common.number">Number</Ui>, <Ui i18n="panel.projectSettings.fieldTypeBoolean">Boolean</Ui>, <Ui i18n="common.color">Colour</Ui>।
4. उन कार्डों की संख्या जिनमें यह प्रॉपर्टी भरी है।
5. ऊपर ले जाना, नीचे ले जाना, डिलीट करना। उसी नाम से दोबारा बनाई गई प्रॉपर्टी को उसकी वैल्यू वापस मिल जाती हैं।
6. <Ui i18n="panel.projectSettings.addFieldButton">Property</Ui> श्रेणी के सभी कार्डों में एक प्रॉपर्टी जोड़ता है।
7. कार्डों के <Ui i18n="panel.projectSettings.exportNamesLabel">Export names</Ui>, जो तब इस्तेमाल होते हैं जब श्रेणी की कोई भूमिका हो।

</ShotLegend>

| भूमिका | उपयोग |
|---|---|
| <Ui i18n="common.none">None</Ui> | केवल व्यवस्थित करने के लिए |
| <Ui i18n="panel.projectSettings.roleCharacters">Characters</Ui> | दृश्य ब्लॉकों और आवाज़ों की कास्टिंग |
| <Ui i18n="panel.projectSettings.roleEmotions">Emotions</Ui> | दृश्य ब्लॉकों की शब्दावली |
| <Ui i18n="panel.projectSettings.rolePlaces">Places</Ui> | [दृश्य जनरेशन](/hi/scenes/sequence-generation) को दी जाने वाली पृष्ठभूमि |

भूमिका के नीचे, <Ui i18n="panel.projectSettings.categoryUnspoken">Not spoken</Ui> इंजन के लिए बने मार्करों के लिए है, जैसे `{{eye10:800}}`। उनके टोकन अब लाइनों को नहीं तोड़ते और आवाज़ को भेजे गए टेक्स्ट से हट जाते हैं; वे गेम के टेक्स्ट में बने रहते हैं।

यह बॉक्स चेक करने पर जिन टेक में ये टोकन थे, वे आउटडेटेड हो जाते हैं। [डबिंग](/hi/voice/voices#takes) देखें।

## टेक्स्ट में {#in-text}

<DocShot id="variables/hover" alt="एडिटर में एक टोकन पर होवर करने पर खुला कार्ड" />

<ShotLegend for="variables/hover">

1. टोकन, कार्ड के आइकन के साथ।
2. कार्ड के टैग।
3. भरी हुई प्रॉपर्टीज़।
4. कार्ड का नोट।
5. <Ui i18n="variableCard.usageCount">references in the project</Ui>: क्लिक करने पर रेफ़रेंस पैनल खुलता है।

</ShotLegend>

टोकन पर होवर करने पर कार्ड खुलता है, फिर बंद हो जाता है। कैरेट टोकन के अंदर हो तो कार्ड खुला रहता है और उस पर क्लिक किया जा सकता है।

नया प्रोजेक्ट किसी कार्ड का ज़िक्र तीन डेकोरेटर से करता है: `{{@a1}}`, `{{a1}}` और `{:a1}`। <Ui i18n="panel.projectSettings.sectionDecorators">Decorators</Ui> देखें।

## रेफ़रेंस {#references}

<Ui i18n="panel.references.title">References</Ui> पैनल उन जगहों की सूची देता है जहाँ किसी कार्ड का ज़िक्र है। हर ज़िक्र के लिए एक पंक्ति होती है: key, भाषा और टेक्स्ट का हिस्सा। किसी पंक्ति पर क्लिक करने से वह key एडिटर में आ जाती है।

यह किसी कार्ड पर राइट-क्लिक → <Ui i18n="panel.references.findAll">Find all references</Ui> से खुलता है, या होवर कार्ड के नीचे रेफ़रेंस की संख्या से। लिखते समय सूची अपडेट होती रहती है, और उसमें उतनी ही पंक्तियाँ होती हैं जितने ज़िक्र होवर कार्ड बताता है।

केवल keys के टेक्स्ट पढ़े जाते हैं: नोट, प्रॉपर्टीज़ और दृश्य ब्लॉकों के फ़ील्ड इसमें शामिल नहीं होते।

## संबंधित पेज {#related}

<PageCards pages="writing/dialog-editor writing/suggestions scenes/blueprints scenes/sequence-generation voice/voices settings/project-settings" />
