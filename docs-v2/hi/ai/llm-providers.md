---
title: "LLM प्रोवाइडर"
description: "API keys, मॉडल, टेक्स्ट और आवाज़ के लिए चुना गया प्रोवाइडर, और बिना key के डिफ़ॉल्ट LLM।"
outline: [2, 3]
verified: "2.9.1"
---

# LLM प्रोवाइडर

आपकी API keys सभी प्रोजेक्ट पर लागू होती हैं। ये <Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="panel.appSettings.sectionProviders">AI providers</Ui> में सेट होती हैं।

| काम | प्रोवाइडर |
|---|---|
| टेक्स्ट | OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek, Ollama |
| आवाज़ | ElevenLabs, कोई भी OpenAI-संगत सर्वर |

Keys Windows के क्रेडेंशियल वॉल्ट में एन्क्रिप्ट होकर रहती हैं, प्रोजेक्ट से बाहर, और सेव करने के बाद दोबारा नहीं दिखतीं।

## प्रोवाइडर {#providers}

<DocShot id="llm-providers/providers" alt="AI providers स्क्रीन: टेक्स्ट और आवाज़ के प्रोवाइडरों की सूची, फिर हर काम के लिए चुना गया प्रोवाइडर" />

<ShotLegend for="llm-providers/providers">

1. टेक्स्ट के प्रोवाइडर। <Ui i18n="common.byDefault">Default</Ui> उस प्रोवाइडर को दर्शाता है जो जवाब देता है।
2. आवाज़ के प्रोवाइडर।
3. टेक्स्ट के लिए <Ui i18n="panel.appSettings.activeTitle">Active provider</Ui>: यह टास्क और सहायक को जवाब देता है। नीचे की लाइन बताती है कि क्या कमी है।
4. आवाज़ों के लिए चुना गया प्रोवाइडर।

</ShotLegend>

## कार्ड {#card}

<DocShot id="llm-providers/card" alt="खुला हुआ OpenAI कार्ड: API keys, keys का रोटेशन, मॉडल, उपयोग" />

<ShotLegend for="llm-providers/card">

1. <Ui i18n="panel.appSettings.keysTitle">API keys</Ui>: key पेस्ट करें, फिर <kbd>Enter</kbd> दबाएँ। एक कार्ड में कई keys हो सकती हैं।
2. <Ui i18n="panel.appSettings.rotationEnable">Switch to the next key on error</Ui>, साथ में <Ui i18n="panel.appSettings.rotationCycles">Maximum passes</Ui> और <Ui i18n="panel.appSettings.rotationDelay">Wait between passes</Ui>।
3. <Ui i18n="panel.appSettings.model">Model</Ui>: key की पुष्टि होने के बाद सूची प्रोवाइडर से आती है। दिल का आइकन किसी मॉडल को फ़ेवरेट बनाता है।
4. <Ui i18n="panel.appSettings.checkUsage">Check my usage</Ui> प्रोवाइडर के उपयोग का पेज खोलता है।

</ShotLegend>

- Ollama और संगत वॉइस सर्वर को एक एड्रेस चाहिए; key वैकल्पिक है।
- LSDE कोई खर्च नहीं जोड़ता: उपयोग प्रोवाइडर के पास देखें।

## विंडो का फ़ुटर {#footer}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="llm-providers/footer" alt="विंडो के फ़ुटर में प्रोवाइडरों के बैज" />
</template>

<ShotLegend for="llm-providers/footer">

1. टेक्स्ट प्रोवाइडर का बैज।
2. आवाज़ प्रोवाइडर का बैज।

</ShotLegend>

</SideBySide>

| इनपुट | असर |
|---|---|
| क्लिक | प्रोवाइडर को चुनता या हटाता है। बिना key के, उसकी सेटिंग्स खोलता है। |
| राइट-क्लिक | फ़ेवरेट मॉडलों की सूची दिखाता है। |

टाइटल बार का <Ui i18n="menu.llm">LLM</Ui> मेन्यू भी यही करता है।

## डिफ़ॉल्ट LLM {#fallback}

टेक्स्ट के लिए कोई सक्रिय key न हो तो LSDE रिक्वेस्ट किसी चैट सेवा के मुफ़्त वर्ज़न को सौंपता है, सॉफ़्टवेयर की एक विंडो में।

<DocShot id="llm-providers/fallback" alt="डिफ़ॉल्ट LLM ब्लॉक: सेवा, विंडो, Open और Test the fallback बटन" />

<ShotLegend for="llm-providers/fallback">

1. <Ui i18n="panel.appSettings.fallbackService">Service</Ui>: ChatGPT, Google Gemini, Mistral Le Chat, DeepSeek।
2. <Ui i18n="panel.appSettings.fallbackVisibleHint">Show the window while it works</Ui>, <Ui i18n="panel.appSettings.fallbackFreshHint">Start each request in a fresh conversation</Ui>।
3. साइन इन करने के लिए विंडो <Ui i18n="panel.appSettings.fallbackOpen">Open</Ui> करें; <Ui i18n="common.reset">Reset</Ui> उसका सेशन मिटा देता है।
4. <Ui i18n="panel.appSettings.fallbackTest">Test the fallback</Ui>: सेवा के साथ एक पूरा राउंड ट्रिप।

</ShotLegend>

मुफ़्त वर्ज़न पर उसके प्रोवाइडर की सीमाएँ लागू रहती हैं, जिनमें प्रति घंटे का कोटा भी शामिल है।

<Ui i18n="panel.appSettings.sectionGeneral">General</Ui> सेक्शन में <Ui i18n="appSettings.aiFeaturesHidden">Hide AI</Ui> LLM तक ले जाने वाली हर चीज़ हटा देता है।

## संबंधित पेज {#related}

<PageCards pages="translation/translate-with-llm ai/llm-tasks ai/assistant voice/voices ai/mcp" />
