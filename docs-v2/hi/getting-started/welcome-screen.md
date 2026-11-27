---
title: "स्वागत स्क्रीन"
description: "प्रोजेक्ट बनाना या खोलना, हाल के प्रोजेक्ट, इंटरफ़ेस की भाषा और डेमो प्रोजेक्ट।"
outline: [2, 3]
verified: "2.9.1"
---

# स्वागत स्क्रीन

वह स्क्रीन जो कोई प्रोजेक्ट खुला न होने पर दिखती है।

<DocShot id="welcome-screen/welcome" alt="LSDE की स्वागत स्क्रीन" />

<ShotLegend for="welcome-screen/welcome">

1. दोनों कामकाजी भाषाएँ। नंबर 1 इंटरफ़ेस की भाषा है; <kbd>F1</kbd> दोनों की जगह आपस में बदल देता है।
2. <Ui i18n="welcome.card.loadProject.title">Load a project</Ui>: एक `.lsde` फ़ाइल खोलता है।
3. <Ui i18n="welcome.card.newProject.title">New project</Ui>। [पहला प्रोजेक्ट](/hi/getting-started/first-project) देखें।
4. <Ui i18n="welcome.card.demoProject.title">Demo project</Ui>
5. <Ui i18n="welcome.recent.title">Recent projects</Ui>
6. <Ui i18n="welcome.whatsNew">What's new</Ui>, <Ui i18n="feature.documentation">Documentation</Ui>, <Ui i18n="welcome.support">Support</Ui>।

</ShotLegend>

## हाल के प्रोजेक्ट {#recent}

| एक्शन | असर |
|---|---|
| <Ui i18n="welcome.recent.pin">Pin</Ui> | एंट्री को <Ui i18n="welcome.recent.clear">Clear history</Ui> से बचाता है। |
| <Ui i18n="welcome.recent.reveal">Show in folder</Ui> | फ़ाइल को फ़ाइल एक्सप्लोरर में दिखाता है। |
| <Ui i18n="welcome.recent.forget">Remove from list</Ui> | एंट्री को सूची से मिटा देता है। |

सूची की कोई सीमा नहीं है। जिस एंट्री की फ़ाइल गायब हो चुकी है, वह क्लिक करने पर हट जाती है। वर्ज़न कॉलम बताता है कि फ़ाइल LSDE के किस वर्ज़न ने लिखी थी।

## डेमो {#demo-projects}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="welcome-screen/demo-projects" alt="डेमो प्रोजेक्ट की विंडो" />
</template>

1. खोज <Zone for="welcome-screen/demo-projects" n="1" />, नाम और विवरण में।
2. टेक्नोलॉजी के फ़िल्टर <Zone for="welcome-screen/demo-projects" n="2" />, जिन्हें एक साथ लगाया जा सकता है।
3. किसी प्रोजेक्ट का कार्ड <Zone for="welcome-screen/demo-projects" n="3" />: टेक्नोलॉजी, कंटेंट, भाषाएँ और वर्ज़न।

साथ आया प्रोजेक्ट कभी नहीं बदलता: पहली बार सेव करते समय LSDE पूछता है कि आपकी कॉपी कहाँ रखनी है।

</SideBySide>

डेमो जोड़ने के लिए, विंडो के नीचे दिखाए गए फ़ोल्डर में एक `.lsde` फ़ाइल रखें (<Ui i18n="common.revealFolder">Show folder</Ui>)।

## संबंधित पेज {#related}

<PageCards pages="getting-started/first-project getting-started/project-file getting-started/license settings/app-settings" />
