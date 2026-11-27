---
title: "FAQ"
description: "छोटे जवाब: प्रोजेक्ट फ़ाइल, गेम की फ़ाइलें, LLM, आवाज़ें, इंटरफ़ेस, लाइसेंस।"
outline: [2, 3]
verified: "2.9.1"
---

# FAQ

## प्रोजेक्ट {#project}

### `.lsde` फ़ाइल में क्या होता है? {#lsde-file}

पूरा प्रोजेक्ट: keys, टेक्स्ट, प्रॉपर्टीज़, दृश्य, प्रोजेक्ट सेटिंग्स, इमेज और आवाज़ के टेक। निजी पसंद और API keys इसमें कभी नहीं होतीं। देखें [प्रोजेक्ट फ़ाइल](/hi/getting-started/project-file)।

### क्या प्रोजेक्ट को Git से ट्रैक किया जा सकता है? {#git}

हाँ। <Ui i18n="appSettings.projectFolderMirror">Unpacked copy</Ui> हर सेव पर प्रोजेक्ट को फ़ाइलों के फ़ोल्डर के रूप में भी लिखता है। देखें [प्रोजेक्ट फ़ाइल](/hi/getting-started/project-file#git)।

### क्या V1 के प्रोजेक्ट खुलते हैं? {#v1}

हाँ, खोलते समय उनका रूपांतरण होता है; मूल फ़ाइल कभी नहीं बदलती। देखें [V1 प्रोजेक्ट](/hi/getting-started/v1-projects)।

### क्या LSDE बिना बताए गेम की फ़ाइलों में लिखता है? {#game-files}

नहीं। वह केवल एक्सपोर्ट पर लिखता है: एक क्लिक, <kbd>Ctrl</kbd> + <kbd>E</kbd>, या सेव पर सेट किया गया एक्सपोर्टर। देखें [लोकलाइज़ेशन](/hi/translation/localization)।

## LLM {#llm}

### कौन-से LLM प्रोवाइडर समर्थित हैं? {#providers}

OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek और Ollama। API key के बिना एक मुफ़्त चैट सेवा जवाब देती है। देखें [LLM प्रोवाइडर](/hi/ai/llm-providers)।

### मेरी API keys कहाँ जाती हैं? {#api-keys}

Windows के सुरक्षित भंडार में, आपकी मशीन पर। वे कभी `.lsde` में नहीं जातीं।

### क्या LLM का जवाब किसी टेक्स्ट को ओवरराइट कर सकता है? {#llm-writes}

नहीं। वह एक प्रस्ताव बनता है, जो केवल <Ui i18n="common.accept">Accept</Ui> के बाद लिखा जाता है। देखें [लंबित बदलाव](/hi/translation/pending-changes)।

### जाँचे गए अनुवाद को कैसे सुरक्षित करें? {#protect}

उसे अप्रूव करें: पंक्ति read-only हो जाती है और LLM टास्क उसे छोड़ देते हैं। देखें [अप्रूवल](/hi/translation/translation-status)।

## आवाज़ें {#voices}

### कौन-से वॉइस प्रोवाइडर समर्थित हैं? {#voice-providers}

ElevenLabs, और OpenAI के speech API से संगत कोई भी सर्वर। देखें [डबिंग](/hi/voice/voices)।

### क्या कई किरदार एक ही लाइन बोल सकते हैं? {#cast}

हाँ। हर जुड़े किरदार के अपने टेक होते हैं, और गेम तय करता है कि कौन बोलेगा।

## इंटरफ़ेस {#interface}

### इंटरफ़ेस की भाषा कैसे बदलें? {#ui-language}

इंटरफ़ेस कार्य भाषा नंबर 1 के साथ चलता है। <kbd>F1</kbd> दोनों कार्य भाषाओं की अदला-बदली करता है।

### सारे शॉर्टकट कहाँ मिलेंगे? {#shortcuts}

<Ui i18n="common.help">Help</Ui> → <Ui i18n="feature.shortcuts">Keyboard shortcuts</Ui>, या [शॉर्टकट](/hi/resources/shortcuts) पेज।

## लाइसेंस {#license}

### क्या LSDE आज़माया जा सकता है? {#trial}

हाँ: 20 दिन का मुफ़्त ट्रायल, हर मशीन पर एक। देखें [लाइसेंस](/hi/getting-started/license)।

### अपडेट अवधि खत्म होने पर क्या होता है? {#updates-end}

अवधि के दौरान जारी वर्शन जीवनभर इस्तेमाल किए जा सकते हैं। नए वर्शन के लिए रिन्यूअल चाहिए।

### LSDE किन सिस्टम पर चलता है? {#platforms}

Windows।

## संबंधित पेज {#related}

<PageCards pages="getting-started/introduction getting-started/project-file getting-started/license resources/good-practices resources/shortcuts" />
