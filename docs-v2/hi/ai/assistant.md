---
title: "सहायक"
description: "एम्बेडेड डॉक्यूमेंटेशन पढ़ने वाले LLM से LSDE के बारे में सवाल: चैप्टर, प्रोजेक्ट कॉन्टेक्स्ट और मॉडल।"
outline: [2, 3]
verified: "2.9.1"
---

# सहायक

सहायक एम्बेडेड डॉक्यूमेंटेशन के आधार पर सॉफ़्टवेयर के बारे में सवालों के जवाब देता है। यह प्रोजेक्ट को कभी नहीं बदलता। यह <Ui i18n="common.help">Help</Ui> → <Ui i18n="panel.assistant.title">Assistant</Ui> से खुलता है।

## होम {#home}

<DocShot id="assistant/home" alt="सहायक की विंडो: सुझाव, पिछली बातचीत, सवाल का फ़ील्ड" />

<ShotLegend for="assistant/home">

1. <Ui i18n="assistant.suggestionsTitle">Start here</Ui>: भेजने के लिए तैयार सवाल।
2. <Ui i18n="assistant.addChapterLabel">Chapters</Ui> पूरी बातचीत के लिए एक चैप्टर पिन करता है; <Ui i18n="assistant.addProjectContextLabel">Project</Ui> प्रोजेक्ट का कॉन्टेक्स्ट जोड़ता है।
3. जवाब देने वाला मॉडल। क्लिक करके इसे बदला जा सकता है।
4. भेजे जाने वाले टोकन का अनुमान।

</ShotLegend>

<kbd>Enter</kbd> सवाल भेजता है; <kbd>Shift</kbd> + <kbd>Enter</kbd> नई लाइन शुरू करता है।

## बातचीत {#conversation}

<DocShot id="assistant/conversation" alt="एक सवाल और उसका जवाब, सवाल के ऊपर जुड़े चैप्टर के साथ" />

<ShotLegend for="assistant/conversation">

1. जुड़े हुए चैप्टर, सवाल के शब्दों के आधार पर चुने गए।
2. जवाब।
3. इस लेन-देन के टोकन।

</ShotLegend>

हर सवाल के साथ डॉक्यूमेंटेशन की विषय-सूची, अधिकतम तीन चैप्टर और पिन किए गए चैप्टर जाते हैं।

## प्रोजेक्ट कॉन्टेक्स्ट {#project}

<Ui i18n="assistant.addProjectContextLabel">Project</Ui> पर क्लिक किए बिना प्रोजेक्ट से कुछ नहीं भेजा जाता।

| कॉन्टेक्स्ट | कंटेंट |
|---|---|
| नाम | शीर्षक, भाषाएँ, key ट्री, कार्ड, डिक्शनरी और दृश्य |
| विवरण | keys का संदर्भ टेक्स्ट, उनके फ़ील्ड, नोट और कार्डों के निर्देश |

ये कॉन्टेक्स्ट बातचीत के हर सवाल के साथ फिर से जाते हैं।

## मॉडल {#responder}

| विकल्प | असर |
|---|---|
| <Ui i18n="assistant.responderAuto">Same as tasks</Ui> | टेक्स्ट के लिए चुने गए प्रोवाइडर का पालन करता है। यही डिफ़ॉल्ट है। |
| <Ui i18n="assistant.responderFreeOnly">Always the free service</Ui> | कोई शुल्क वाली कॉल नहीं, key कॉन्फ़िगर होने पर भी। |
| किसी प्रोवाइडर का नाम | सवाल इस मॉडल को जाते हैं, टास्क किसी दूसरे को। |

मुफ़्त सेवा से टोकन नहीं गिने जाते। [LLM प्रोवाइडर](/hi/ai/llm-providers#fallback) देखें।

## संदेश समझाना {#explain}

[इवेंट लॉग](/hi/settings/event-log) में, <Ui i18n="eventLog.explain">Ask the assistant what this message means</Ui> सहायक में इस संदेश के बारे में एक सवाल तैयार करता है। आपके बिना कुछ नहीं भेजा जाता।

## संबंधित पेज {#related}

<PageCards pages="settings/event-log ai/llm-providers ai/mcp resources/faq getting-started/workspace" />
