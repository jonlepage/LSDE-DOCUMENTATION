---
title: "LLM टास्क"
description: "साथ आने वाले टास्क, सिस्टम मैसेज, प्रोजेक्ट के कस्टम टास्क और जोड़े गए कॉन्टेक्स्ट।"
outline: [2, 3]
verified: "2.9.1"
---

# LLM टास्क

टास्क एक निर्देश है जो गेम के किसी टेक्स्ट के साथ LLM को भेजा जाता है; जवाब प्रस्ताव के रूप में लौटता है। स्क्रीन पर दिखने वाला टेक्स्ट ठीक वही है जो भेजा जाता है।

## साथ आने वाले टास्क {#built-in}

| टास्क | असर |
|---|---|
| <Ui i18n="task.translate">Translate</Ui> | संदर्भ भाषा से पंक्ति की भाषा लिखता है |
| <Ui i18n="task.correct">Correct</Ui> | स्पेलिंग, व्याकरण और विराम चिह्न सुधारता है |
| <Ui i18n="task.rewrite">Rewrite</Ui> | अर्थ रखता है, शब्द बदलता है |
| <Ui i18n="task.lengthen">Lengthen</Ui> · <Ui i18n="task.shorten">Shorten</Ui> | टेक्स्ट को चुने गए अनुपात में बढ़ाता या घटाता है |
| <Ui i18n="task.continue">Continue</Ui> | मौजूदा टेक्स्ट को लेकर उसे आगे बढ़ाता है |
| <Ui i18n="task.fill">Fill in</Ui> | वह टेक्स्ट लिखता है जिसकी ओर key का पाथ इशारा करता है |
| <Ui i18n="task.compose">Compose</Ui> | प्रोजेक्ट की सामग्री के आधार पर टेक्स्ट लिखता है |
| <Ui i18n="task.annotate">Annotate</Ui> | लाइन का नोट लिखता है, जहाँ नोट नहीं है |

दो टास्क के अपने बटन हैं: [सारांश](/hi/writing/key-summary), और <Ui i18n="task.improveSpeech">Improve for TTS</Ui> ([डबिंग](/hi/voice/voices))।

## सेटिंग्स {#settings}

<Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="common.aiTasks">AI tasks</Ui>। ये सेटिंग्स सभी प्रोजेक्ट पर लागू होती हैं।

<DocShot id="llm-tasks/built-in" alt="AI tasks स्क्रीन: सिस्टम मैसेज, टास्क की सूची, Translate का निर्देश खुला हुआ" />

<ShotLegend for="llm-tasks/built-in">

1. <Ui i18n="panel.appSettings.rulesTitle">System message</Ui>: हर टास्क के साथ भेजे जाने वाले नियम।
2. टास्क का निर्देश, जिसे बदला जा सकता है, उसके शब्दों और टोकन की संख्या के साथ।
3. <Ui i18n="panel.appSettings.taskCopyRequest">Copy request</Ui> पूरी कॉल कॉपी करता है, सिस्टम मैसेज समेत।
4. <Ui i18n="common.reset">Reset</Ui> मूल निर्देश वापस लाता है। त्रिकोण बदले गए निर्देश को दर्शाता है।
5. <Ui i18n="panel.appSettings.taskEnabled">Offer this task</Ui>: अनचेक होने पर टास्क मेन्यू से हट जाता है।

</ShotLegend>

साथ आने वाले निर्देश फ़्रेंच में हैं; मॉडल पंक्ति की भाषा में जवाब देता है।

## कस्टम टास्क {#custom}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="panel.projectSettings.sectionCustomTasks">Custom tasks</Ui> → <Ui i18n="common.aiTask">AI task</Ui>। ये `.lsde` में सेव होते हैं।

<DocShot id="llm-tasks/custom" alt="एक कस्टम टास्क: नाम, विवरण, टोकन के साथ निर्देश, जोड़े गए कॉन्टेक्स्ट" />

<ShotLegend for="llm-tasks/custom">

1. मेन्यू में दिखने वाला नाम, और टास्क चालू करने वाला चेकबॉक्स।
2. <Ui i18n="panel.projectSettings.customTaskRowNote">What it does</Ui>: मेन्यू में टास्क का टूलटिप।
3. <Ui i18n="panel.projectSettings.customTaskRowInstruction">Instruction</Ui>, उसके टोकन के साथ: `$key`, `$speaker`, `$sourceLang`, `$targetLang`, `$project`, `$note`।
4. <Ui i18n="panel.projectSettings.customTaskRowContext">Attached context</Ui>: टेक्स्ट के साथ क्या जाता है, और टोकन का अनुमान।

</ShotLegend>

| कॉन्टेक्स्ट | भार |
|---|---|
| <Ui i18n="customTask.contextKeyPath">The key path</Ui>, <Ui i18n="customTask.contextMarkers">The text markers</Ui> | हल्का |
| <Ui i18n="customTask.contextKeyProperties">The key properties</Ui>, <Ui i18n="customTask.contextSpeakerCard">The speaker's card</Ui>, <Ui i18n="customTask.contextKeySummary">The key summary</Ui> | मध्यम |
| <Ui i18n="customTask.contextOtherLocales">The other languages</Ui>, <Ui i18n="customTask.contextSiblingTexts">The neighbouring texts</Ui> | भारी |
| <Ui i18n="customTask.contextProjectKeyPaths">The project key paths</Ui>, <Ui i18n="customTask.contextAllCards">Every card</Ui> | बहुत भारी |

- जो कॉन्टेक्स्ट प्रोजेक्ट नहीं दे सकता (कोई किरदार नहीं, कोई सारांश नहीं), वह छोड़ दिया जाता है।
- बिना नाम या बिना निर्देश वाला टास्क किसी मेन्यू में नहीं दिखता; उसके कार्ड पर एक त्रिकोण यह बताता है।

## संबंधित पेज {#related}

<PageCards pages="translation/translate-with-llm translation/pending-changes ai/llm-providers writing/key-summary voice/voices" />
