---
title: "इंस्टॉलेशन"
description: "LSDE डाउनलोड करें, इंस्टॉल करें और अपडेट करें।"
outline: [2, 3]
verified: "2.9.1"
---

# इंस्टॉलेशन

LSDE Windows पर चलता है।

## इंस्टॉल करना {#install}

<Steps>

1. [lepasoft.com](https://lepasoft.com/en/software/ls-dialog-editor#download) से इंस्टॉलर डाउनलोड करें।
2. इसे चलाएँ और इंस्टॉलेशन फ़ोल्डर चुनें।

</Steps>

`.lsde` फ़ाइलों को डबल-क्लिक से खोलने और `lsde://` लिंक स्वीकार करने के लिए: <Ui i18n="common.help">Help</Ui> → <Ui i18n="menuItem.windowsIntegration">Windows integration</Ui>।

पहली बार चलाने पर LSDE लाइसेंस या ट्रायल माँगता है। [लाइसेंस](/hi/getting-started/license) देखें।

## अपडेट करना {#update}

नया वर्ज़न उपलब्ध होने पर विंडो के फ़ुटर में एक बैज दिखता है। <Ui i18n="common.help">Help</Ui> → <Ui i18n="menuItem.checkUpdates">Check for updates</Ui> वही स्क्रीन खोलता है।

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="installation/update-screen" alt="सॉफ़्टवेयर अपडेट की स्क्रीन" />
</template>

<ShotLegend for="installation/update-screen">

1. <Ui i18n="update.installedVersion">Installed version</Ui> और <Ui i18n="update.newVersion">New version</Ui>।
2. रिलीज़ हुए वर्ज़न, उनके नोट्स, तारीख और साइज़ के साथ।
3. <Ui i18n="update.option.checkAtStartup">Check on startup</Ui> और <Ui i18n="update.option.offerPrereleases">Offer prereleases</Ui>।

</ShotLegend>

</SideBySide>

| बटन | असर |
|---|---|
| <Ui i18n="update.installNow">Update now</Ui> | वर्ज़न डाउनलोड करता है, टर्मिनल में फ़ाइलें बदलता है और LSDE को फिर से शुरू करता है। |
| <Ui i18n="update.ignoreThisVersion">Skip this version</Ui> | यह वर्ज़न दोबारा नहीं सुझाया जाएगा। |
| <Ui i18n="common.later">Later</Ui> | यह वर्ज़न अगली बार शुरू करने पर फिर से सुझाया जाएगा। |

::: warning लाइसेंस
केवल वही वर्ज़न इंस्टॉल होते हैं जो लाइसेंस की अपडेट अवधि के दौरान रिलीज़ हुए हों। उसके बाद बटन <Ui i18n="update.renewToUpdate">Renew to update</Ui> बन जाता है।
:::

## संबंधित पेज {#related}

<PageCards pages="getting-started/license getting-started/first-project getting-started/project-file integration/deep-links" />
