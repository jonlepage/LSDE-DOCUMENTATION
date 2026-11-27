---
title: "लिप सिंक"
description: "किसी टेक की ध्वनियों का समय, हर सिलेबल पर सुधार, गेम के मुँह और .lipsync.json फ़ाइल।"
outline: [2, 3]
verified: "2.10.0"
---

# लिप सिंक

LSDE चुने गए टेक की हर ध्वनि का समय निकालता है; गेम दी गई फ़ाइल से मुँह को एनिमेट करता है। डिफ़ॉल्ट रूप से यह गणना आपकी मशीन पर होती है, बिना किसी शुल्क के।

## पैनल {#panel}

<DocShot id="lipsync/panel" alt="लिप सिंक पैनल: टेक, इंजन, एनिमेटेड चेहरा, टाइमलाइन और प्लेबैक" />

<ShotLegend for="lipsync/panel">

1. <Ui i18n="lipsync.take">Take</Ui>: विश्लेषण हो रहा चुना गया टेक, किरदार, भाषा और हिस्से के हिसाब से।
2. <Ui i18n="lipsync.calibration.engine">Engine</Ui>, जो ध्वनियों को समय में रखता है। <Ui i18n="lipsync.engineName.auto">Automatic (recommended)</Ui> सबसे अच्छा उपलब्ध इंजन लेता है।
3. चेहरा और टेक्स्ट, प्लेबैक के दौरान एनिमेटेड।
4. टाइमलाइन: साउंड लेवल, शब्द, सिलेबल, मुँह, साँसें। माउस व्हील ज़ूम करता है।
5. प्लेबैक, <Ui i18n="lipsync.repeat">Loop</Ui>, सुनने की स्पीड (फ़ाइल पर कोई असर नहीं) और साउंड लेवल।

</ShotLegend>

| इंजन | समय का स्रोत |
|---|---|
| <Ui i18n="lipsync.engineName.provider">ElevenLabs — included</Ui> | ElevenLabs टेक के साथ देता है, बिना अतिरिक्त शुल्क के |
| <Ui i18n="lipsync.engineName.alignment">ElevenLabs — standalone</Ui> | शुल्क वाला अलाइनमेंट, इम्पोर्ट किए गए साउंड के लिए; कभी अपने आप नहीं |
| <Ui i18n="lipsync.engineName.nativeGuided">Local, using the text</Ui> | LSDE का इंजन, टेक्स्ट के सहारे |
| <Ui i18n="lipsync.engineName.nativeFree">Local, without the text</Ui> | केवल सिग्नल: कम सटीक, किसी भी भाषा के लिए मान्य |

## सुधार {#corrections}

<DocShot id="lipsync/syllables" alt="सिलेबल की सूची: एक चुना गया सिलेबल, उसके सुधार कंट्रोल के साथ" />

<ShotLegend for="lipsync/syllables">

1. एक सिलेबल: क्रम, टेक्स्ट, समय और मुँह का खुलना। क्लिक उसे चुनता है और प्लेबैक वहाँ ले जाता है।
2. ऑफ़सेट: 20 ms, या उसके और उसके बाद वालों के लिए 100 ms। आखिरी बटन सुधार को अनडू करता है।
3. मुँह, जब इंजन का चुना हुआ मुँह गलत हो।

</ShotLegend>

सुधार टेक्स्ट से जुड़ा रहता है: इंजन बदलने पर भी वह बना रहता है। <Ui i18n="lipsync.correct.clearAll">Undo all</Ui> टेक के सभी सुधार हटा देता है।

## कैलिब्रेशन {#calibration}

कैलिब्रेशन दिखाई गई लाइन को सेट करता है। किसी किरदार का डिफ़ॉल्ट प्रोजेक्ट सेटिंग्स में, उसकी आवाज़ के बगल में, सेट होता है।

| सेटिंग | असर |
|---|---|
| <Ui i18n="lipsync.calibration.blend">Responsiveness</Ui> | एक आकार से दूसरे पर जाने का समय |
| <Ui i18n="lipsync.calibration.amplitude">Amplitude</Ui> | वॉल्यूम के हिसाब से मुँह का खुलना |
| <Ui i18n="lipsync.calibration.closeGap">Close after</Ui> | कितनी देर की चुप्पी मुँह बंद करती है |
| <Ui i18n="lipsync.calibration.offset">Offset</Ui> | पूरे ट्रैक को समय में खिसकाता है |
| <Ui i18n="lipsync.calibration.detectHeld">Detect held sounds</Ui> | असामान्य रूप से लंबे स्वर पहचानता है |

बारीक सेटिंग्स <Ui i18n="lipsync.calibration.placementGroup">Placement</Ui> और <Ui i18n="lipsync.calibration.blinkGroup">Gaze</Ui> के नीचे खुलती हैं।

## गेम के मुँह {#mouths}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="feature.voices">Voices</Ui> → <Ui i18n="panel.projectSettings.sectionMouths">Mouths</Ui>।

<DocShot id="lipsync/mouths" alt="Mouths सेक्शन: डिक्शनरी, थीम, शीट का एक्सपोर्ट और इम्पोर्ट, आकारों की ग्रिड" />

<ShotLegend for="lipsync/mouths">

1. <Ui i18n="common.dictionary">Dictionary</Ui>: कौन-से मुँह मौजूद हैं और हर एक कौन-सी ध्वनियाँ कवर करता है।
2. <Ui i18n="common.theme">Theme</Ui>, लाइन की मोटाई और रंग: प्रीव्यू का चित्र, दी जाने वाली फ़ाइल पर कोई असर नहीं।
3. शीट को <Ui i18n="mouths.exportSheet">Export</Ui>, <Ui i18n="common.import">Import</Ui> करें: उसे किसी ड्रॉइंग सॉफ़्टवेयर में दोबारा बनाएँ, फिर वापस इम्पोर्ट करें।
4. एक आकार: उसका चेकबॉक्स उसे रखता या हटाता है, और उसकी ध्वनियाँ नीचे लिखी होती हैं। हटाया गया आकार अपनी ध्वनियाँ किसी दूसरे आकार को भेज देता है।

</ShotLegend>

| डिक्शनरी | उपयोग |
|---|---|
| <Ui i18n="mouths.dictionaryName.prestonBlair9">Preston Blair · 9 shapes (2D cartoon)</Ui> | 2D कार्टून एनिमेशन; डिफ़ॉल्ट |
| <Ui i18n="mouths.dictionaryName.ovr15">Meta OVRLipSync · 15 visemes (3D rigs)</Ui> | Unity और Unreal के 3D किरदार |
| <Ui i18n="mouths.dictionaryName.azure22">Azure · 22 visemes (phonetic reference)</Ui> | सबसे बारीक |

## दी जाने वाली फ़ाइल {#export}

निकाले गए ट्रैक प्रोजेक्ट में सेव होते हैं: प्रोजेक्ट दोबारा खोलने पर वे फिर से नहीं निकाले जाते। इंजन का नया वर्ज़न उन्हें माँगने पर एक बार फिर से निकालता है।

ऑडियो एक्सपोर्ट पर, गणना किए गए हर टेक को उसके साउंड के बगल में एक `<name>.lipsync.json` फ़ाइल मिलती है। इसमें समय, टेक्स्ट और तीनों कन्वेंशन में मुँह होते हैं। [डबिंग](/hi/voice/voices#export) देखें।

## संबंधित पेज {#related}

<PageCards pages="voice/voices scenes/blueprint-reader scenes/graph-export integration/unity integration/runtime" />
