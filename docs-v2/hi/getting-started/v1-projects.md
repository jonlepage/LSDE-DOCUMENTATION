---
title: "V1 प्रोजेक्ट"
description: "V1 का प्रोजेक्ट खोलना: कन्वर्ज़न, जो चीज़ें साथ नहीं आतीं, और मूल फ़ाइल जस की तस।"
outline: [2, 3]
verified: "2.9.1"
---

# V1 प्रोजेक्ट

V1 की `.lsde` फ़ाइल आम प्रोजेक्ट की तरह खुलती है और कन्वर्ट हो जाती है। मूल फ़ाइल कभी नहीं बदली जाती।

## खोलना {#open}

<Steps>

1. <Ui i18n="menuItem.openProject">Open project…</Ui> या <Ui i18n="welcome.card.loadProject.title">Load a project</Ui>।
2. एक संदेश कन्वर्ज़न की पुष्टि करता है और बताता है कि क्या साथ नहीं आया।
3. <kbd>Ctrl</kbd> + <kbd>S</kbd> पूछता है कि नई V2 फ़ाइल कहाँ सेव करनी है।

</Steps>

::: warning न्यूनतम वर्ज़न: 1.2
इससे पुरानी फ़ाइल स्वीकार नहीं होती: पहले उसे V1 में खोलकर दोबारा सेव करें।
:::

## कन्वर्ज़न {#converted}

| V1 | LSDE 2 |
|---|---|
| Keys, टेक्स्ट, ट्री का क्रम | वैसे ही |
| मेटाडेटा | [प्रॉपर्टीज़](/hi/writing/properties) |
| टेक्स्ट पैटर्न | डेकोरेटर |
| वेरिएबल | [कार्ड](/hi/writing/variables); उनका प्रकार एक श्रेणी बन जाता है |
| कॉन्टेक्स्ट ग्रुप | [कॉन्टेक्स्ट](/hi/writing/contexts) |
| भाषाएँ | [लोकलाइज़ेशन](/hi/translation/localization) |
| वैलिडेशन, तारीखें | [अप्रूवल](/hi/translation/translation-status) |
| टेक्स्ट का इतिहास | [इतिहास](/hi/writing/text-history), तारीखों के बिना: V1 उन्हें नहीं रखता था |
| स्पेल चेकर की डिक्शनरी | प्रोजेक्ट की डिक्शनरी |
| कोड स्कैनर | [कोड स्कैनर](/hi/translation/code-scan) |
| ब्लूप्रिंट, सिग्नेचर | [ब्लूप्रिंट](/hi/scenes/blueprints); सिग्नेचर फ़ंक्शन बन जाते हैं |

## जो साथ नहीं आता {#not-converted}

- आवाज़ें और उनकी ऑडियो फ़ाइलें।
- ब्लॉक टेम्पलेट और जनरेशन प्रीसेट।
- किसी ब्लॉक से जुड़े स्क्रीनशॉट।
- JavaScript में लिखी इम्पोर्ट और एक्सपोर्ट स्क्रिप्ट: प्रोजेक्ट “Custom format” टेक्नोलॉजी के साथ खुलता है।

## V1 का कॉन्फ़िगरेशन {#configuration}

टाइपोग्राफ़ी, स्पेल चेकर और LLM अकाउंट अलग से लाए जाते हैं। <Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="appSettings.configurationTransfer">Application configuration</Ui> → <Ui i18n="appSettings.configurationImport">Import…</Ui>: V1 से एक्सपोर्ट की गई फ़ाइल चुनें।

## संबंधित पेज {#related}

<PageCards pages="getting-started/project-file getting-started/welcome-screen settings/app-settings" />
