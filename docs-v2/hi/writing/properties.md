---
title: "प्रॉपर्टीज़"
description: "Key या फ़ोल्डर के फ़ील्ड: विवरण, नोट, आइकन, रंग, स्क्रीनशॉट और प्रोजेक्ट के फ़ील्ड।"
outline: [2, 3]
verified: "2.10.0"
---

# प्रॉपर्टीज़

पैनल चुनी गई key और उसके पैरेंट फ़ोल्डरों के फ़ील्ड दिखाता है, हर स्तर के लिए एक कार्ड। फ़ोल्डर पर रखी वैल्यू इनहेरिट नहीं होती।

## पैरेंट शृंखला {#lineage}

<DocShot id="properties/lineage" alt="Properties पैनल: एक key का कार्ड और उसके पैरेंट फ़ोल्डर का कार्ड" />

<ShotLegend for="properties/lineage">

1. <Ui i18n="panel.properties.recursionLimit">Recursion limit</Ui>: दिखाए जाने वाले पैरेंट की संख्या। `0` रूट तक ऊपर जाता है।
2. चुनी गई key का कार्ड।
3. <Ui i18n="panel.properties.edit">Edit</Ui> कार्ड को एडिट मोड में ले जाता है।
4. किसी पैरेंट फ़ोल्डर का कार्ड। उसके पाथ पर क्लिक करने से उस फ़ोल्डर की पैरेंट शृंखला दिखती है।
5. <Ui i18n="panel.properties.noValues">No property set</Ui>: इस स्तर पर कोई फ़ील्ड भरा नहीं है।

</ShotLegend>

एडिट मोड के बाहर कार्ड केवल भरे हुए फ़ील्ड दिखाता है।

## एडिट मोड {#edit}

<DocShot id="properties/edit-mode" alt="एडिट मोड में key का कार्ड, उसके सभी फ़ील्ड दिख रहे हैं" />

<ShotLegend for="properties/edit-mode">

1. <Ui i18n="panel.properties.done">Done</Ui> एडिट मोड से बाहर निकालता है। एक समय में केवल एक कार्ड एडिट मोड में होता है।
2. <Ui i18n="common.aiTasks">AI tasks</Ui>: किसी लंबे फ़ील्ड को सुधारना, दोबारा लिखना या उसका अनुवाद करना। [LLM टास्क](/hi/ai/llm-tasks) देखें।
3. ट्री में key का आइकन।
4. <Ui i18n="gallery.import">Import images</Ui>, या उन्हें ड्रैग करके छोड़ें, या <kbd>Ctrl</kbd> + <kbd>V</kbd> से पेस्ट करें।
5. <Ui i18n="panel.properties.summaryRun">Summarise</Ui>: सक्रिय LLM टेक्स्ट का सारांश लिखता है। [सारांश](/hi/writing/key-summary) देखें।
6. <Ui i18n="panel.properties.newFieldPlaceholder">+ new field…</Ui>: एक नाम टाइप करें, फिर प्रोजेक्ट में फ़ील्ड जोड़ने के लिए <kbd>Enter</kbd> दबाएँ।

</ShotLegend>

## LSDE के फ़ील्ड {#builtin}

| फ़ील्ड | प्रकार | असर |
|---|---|---|
| <Ui i18n="common.description">Description</Ui> | लंबा टेक्स्ट | |
| नोट | लंबा टेक्स्ट | |
| <Ui i18n="metaField.index">Index</Ui> | संख्या | |
| <Ui i18n="common.icon">Icon</Ui> | 16 आइकन | ट्री में पंक्ति का आइकन बदल देता है |
| <Ui i18n="common.color">Colour</Ui> | रंग | पंक्ति के आइकन को रंग देता है |
| <Ui i18n="metaField.captures">Screenshots</Ui> | इमेज | |
| <Ui i18n="metaField.sequence">Sequence</Ui> | चेकबॉक्स, फ़ोल्डर | अगर फ़ोल्डर के चाइल्ड `0`, `1`, `2`… बिना गैप के हों, तो फ़ोल्डर array के रूप में एक्सपोर्ट होता है। किसी सूची के इम्पोर्ट पर यह चेक हो जाता है। |
| <Ui i18n="metaField.summary">Summary</Ui> | लंबा टेक्स्ट | [सारांश](/hi/writing/key-summary) देखें |
| <Ui i18n="metaField.voiceContext">Voice context</Ui> | चेकबॉक्स, फ़ोल्डर | फ़ोल्डर की keys के टेक, ठीक पहले बोले गए टेक्स्ट भी भेजते हैं। [वॉइस कॉन्टेक्स्ट](/hi/voice/voices#voice-context) देखें। |

## प्रोजेक्ट के फ़ील्ड {#project-fields}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="feature.properties">Properties</Ui>।

| | LSDE के फ़ील्ड | जोड़े गए फ़ील्ड |
|---|---|---|
| नाम बदलना | हाँ | हाँ |
| छिपाना | हाँ | हाँ |
| डिलीट करना | नहीं | हाँ |
| प्रकार, स्कोप | तय | टेक्स्ट, लंबा टेक्स्ट, संख्या, फ़्लैग, आइकन, रंग; keys, फ़ोल्डर या दोनों |

- फ़ील्ड का आइडेंटिफ़ायर बनाते समय उसके नाम से लिया जाता है, फिर कभी नहीं बदलता।
- छिपा हुआ फ़ील्ड अपनी वैल्यू बनाए रखता है।
- अनचेक फ़्लैग प्रोजेक्ट में कोई वैल्यू नहीं लिखता।

## संबंधित पेज {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-summary settings/project-settings translation/localization" />
