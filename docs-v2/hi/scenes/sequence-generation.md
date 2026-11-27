---
title: "दृश्य जनरेशन"
description: "LLM या MCP एजेंट द्वारा लिखी गई सीक्वेंस रिक्वेस्ट, जिसे स्वीकार करने से पहले डिफ़रेंस मोड में जाँचा जाता है।"
outline: [2, 3]
verified: "2.9.1"
---

# दृश्य जनरेशन

कोई LLM या MCP एजेंट ब्लॉक प्रस्तावित करता है, और दृश्य डिफ़रेंस मोड में चला जाता है। <Ui i18n="common.accept">Accept</Ui> पर क्लिक किए बिना कुछ भी नहीं रखा जाता।

कैनवास के एक्शन कॉलम में <Ui i18n="panel.blueprints.actionAi">Generate with AI</Ui> रिक्वेस्ट खोलता है। इस्तेमाल होने वाला मॉडल टेक्स्ट के लिए डिफ़ॉल्ट LLM है; LLM न हो तो रिक्वेस्ट किसी MCP एजेंट का इंतज़ार करती है। सेशन के दौरान दृश्य लॉक रहता है।

## रिक्वेस्ट {#window}

<DocShot id="sequence-generation/window" alt="Generate a sequence विंडो: स्कोप, निर्देश, नतीजे, गार्डरेल और सेटिंग्स" />

<ShotLegend for="sequence-generation/window">

1. स्कोप: <Ui i18n="sequence.window.scopeExtendTitle">Extend</Ui>, <Ui i18n="sequence.window.scopeRewriteTitle">Rewrite the texts</Ui>, <Ui i18n="sequence.window.scopeReplaceTitle">Replace everything</Ui>, जो सभी ब्लॉक डिलीट करने का प्रस्ताव देता है।
2. <Ui i18n="sequence.window.directive">Directive</Ui>: सीक्वेंस को क्या कहानी कहनी है। <kbd>↑</kbd> पिछले निर्देश वापस लाता है।
3. <Ui i18n="sequence.window.issues">Outcomes</Ui> और <Ui i18n="sequence.window.guardrails">Guardrails</Ui>: दृश्य को कहाँ पहुँचना है, और टेक्स्ट को क्या कभी नहीं बताना है।
4. <Ui i18n="sequence.window.sectionPath">Path</Ui>: <Ui i18n="sequence.window.anchor">Starting block</Ui>, <Ui i18n="sequence.window.blocksRange">Blocks</Ui>, <Ui i18n="sequence.window.wordsRange">Words per line</Ui>। `0` वाली सीमा खुली रहती है।
5. टोन। एक क्लिक टोन जोड़ता है, फिर तीन स्टेप तक उसकी तीव्रता बढ़ाता है; राइट-क्लिक उसे हटाता है।
6. प्रस्ताव में <Ui i18n="sequence.window.kinds">Allowed blocks</Ui>।
7. <Ui i18n="sequence.window.shuffle">Random</Ui> सेटिंग्स बेतरतीब चुनता है, <Ui i18n="common.clear">Clear</Ui> उन्हें रीसेट करता है, <Ui i18n="sequence.window.generate">Generate</Ui> सेशन खोलता है।

</ShotLegend>

<Ui i18n="sequence.window.sectionContext">Context</Ui> सेक्शन में <Ui i18n="sequence.window.cast">Cast</Ui>, <Ui i18n="sequence.window.cited">Mentioned only</Ui> वाले किरदार और <Ui i18n="sequence.window.variables">Game data</Ui> सेट होते हैं।

## डिफ़रेंस मोड {#diff}

<DocShot id="sequence-generation/diff" alt="डिफ़रेंस मोड में दृश्य: हरी बॉर्डर वाला एक जोड़ा गया ब्लॉक, बाकी धुँधले, और जनरेशन HUD" />

<ShotLegend for="sequence-generation/diff">

1. HUD: बीता समय, पास की संख्या, और जोड़े गए, बदले गए और डिलीट किए गए ब्लॉकों की गिनती।
2. <Ui i18n="sequence.hud.retry">Retry</Ui>: एक टिप्पणी, और प्रस्ताव मौजूदा दृश्य से फिर शुरू होता है।
3. <Ui i18n="common.refuse">Refuse</Ui>: दृश्य ठीक अपनी पहले वाली स्थिति में लौट आता है।
4. <Ui i18n="common.accept">Accept</Ui>: प्रस्ताव दृश्य बन जाता है, एक ही अनडू स्टेप में।

</ShotLegend>

| बॉर्डर | स्थिति |
|---|---|
| हरी | जोड़ा गया ब्लॉक |
| पीली | बदला गया ब्लॉक: टेक्स्ट, कास्ट, प्रॉपर्टीज़, विकल्प या केस |
| लाल, घोस्ट के रूप में | डिलीट किया गया ब्लॉक |
| धुँधला | बिना बदलाव का ब्लॉक |

प्रस्तावित ब्लॉक को खिसकाया जा सकता है, पर एडिट नहीं किया जा सकता। दोबारा कोशिश करने से पहले, डबल-क्लिक उन ब्लॉकों को चिह्नित करता है जिन्हें फिर से बनाना है।

## विफलता {#failed}

HUD कारण दिखाता है, फिर <Ui i18n="sequence.hud.resume">Resume</Ui>, <Ui i18n="sequence.hud.acceptPartial">Accept what is there</Ui>, <Ui i18n="common.refuse">Refuse</Ui>। <Ui i18n="sequence.hud.transcript">See what was sent to the model</Ui> सटीक रिक्वेस्ट दिखाता है।

## MCP एजेंट {#agent}

MCP एजेंट LLM की भूमिका निभा सकता है: वह रिक्वेस्ट पढ़ता है और अपने ब्लॉक कई पास में भेजता है। इस बीच HUD <Ui i18n="sequence.hud.waitingForAgent">Waiting for your agent</Ui> दिखाता है। एजेंट खुद भी सेशन खोल सकता है ([MCP](/hi/ai/mcp))।

## संबंधित पेज {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader ai/llm-providers ai/mcp writing/variables" />
