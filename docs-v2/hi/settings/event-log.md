---
title: "इवेंट लॉग"
description: "सेशन की त्रुटियाँ, चेतावनियाँ और जानकारी: काउंटर, फ़िल्टर, कोड और किसी संदेश की व्याख्या।"
outline: [2, 3]
verified: "2.9.1"
---

# इवेंट लॉग

लॉग नीचे दाईं ओर दिखाए गए हर संदेश को उसके कोड और विवरण के साथ रखता है। यह केवल मौजूदा सेशन तक रहता है और आखिरी 500 पंक्तियाँ रखता है।

## काउंटर {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="event-log/footer" alt="विंडो के फ़ुटर में चेतावनियों और त्रुटियों के काउंटर" />
</template>

<ShotLegend for="event-log/footer">

1. चेतावनियाँ: कार्रवाई हुई, पर किसी शर्त के साथ।
2. त्रुटियाँ: माँगी गई कार्रवाई नहीं हुई।

</ShotLegend>

क्लिक करने पर लॉग उसी प्रकार के संदेशों के साथ खुलता है। लॉग खाली करने या प्रोजेक्ट बदलने पर काउंटर शून्य हो जाते हैं।

</SideBySide>

## लॉग {#log}

<DocShot id="event-log/log" alt="लॉग विंडो: प्रकार के हिसाब से फ़िल्टर, खोज, कोड वाली पंक्तियाँ" />

<ShotLegend for="event-log/log">

1. फ़िल्टर: <Ui i18n="common.errors">Errors</Ui>, <Ui i18n="common.warnings">Warnings</Ui>, <Ui i18n="common.information">Information</Ui>।
2. <Ui i18n="eventLog.search">Search an event or a code</Ui>।
3. <Ui i18n="eventLog.copyAll">Copy everything shown</Ui>, <Ui i18n="eventLog.clear">Clear the log</Ui>।
4. संदेश का कोड। क्लिक करने पर यह कॉपी हो जाता है: सपोर्ट को यही भेजा जाता है।

</ShotLegend>

कोई पंक्ति खुलकर अपना विवरण दिखाती है, जैसे किसी प्रोवाइडर का सटीक जवाब। दोहराया गया संदेश एक ही पंक्ति में जुड़ता जाता है।

| पंक्ति का बटन | असर |
|---|---|
| <Ui i18n="eventLog.explain">Ask the assistant what this message means</Ui> | [सहायक](/hi/ai/assistant#explain) में इस संदेश के बारे में एक सवाल तैयार करता है |
| <Ui i18n="eventLog.copyEntry">Copy this line</Ui> | संदेश और उसका कोड कॉपी करता है |
| <Ui i18n="eventLog.reveal">Show in the file explorer</Ui> | वह फ़ोल्डर खोलता है जिसका संदेश में नाम है, जैसे किसी एक्सपोर्ट के बाद |

स्क्रीन पर संदेश कितनी देर दिखेगा, यह ऐप सेटिंग्स में <Ui i18n="appSettings.messages">On-screen messages</Ui> में सेट होता है।

## संबंधित पेज {#related}

<PageCards pages="ai/assistant settings/app-settings ai/mcp translation/localization resources/faq" />
