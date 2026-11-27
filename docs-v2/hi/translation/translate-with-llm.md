---
title: "LLM अनुवाद"
description: "किसी key, फ़ोल्डर या टेक्स्ट के हिस्से का LLM से अनुवाद करना, फिर हर प्रस्ताव की समीक्षा करना।"
outline: [2, 3]
verified: "2.9.1"
---

# LLM अनुवाद

<Ui i18n="task.translate">Translate</Ui> हर भाषा को संदर्भ भाषा से लिखता है। <Ui i18n="common.accept">Accept</Ui> पर क्लिक से पहले प्रोजेक्ट में कुछ नहीं आता।

## Key पर {#key}

<SideBySide media="right" width="340px">
<template #media>
<DocShot id="translate-with-llm/menu" alt="एडिटर के किसी ब्लॉक के हेडर से खुला टास्क मेन्यू" />
</template>

<ShotLegend for="translate-with-llm/menu">

1. ब्लॉक के हेडर में स्पार्क आइकन, जो होवर करने पर दिखता है।
2. <Ui i18n="task.translate">Translate</Ui>। बाकी टास्क [LLM टास्क](/hi/ai/llm-tasks) में हैं।

</ShotLegend>

मेन्यू पूरी key पर लागू होता है, उसकी सभी भाषाओं में।

</SideBySide>

## पुष्टि {#confirm}

<DocShot id="translate-with-llm/confirm" alt="Confirm task विंडो: चार पंक्तियाँ, हर भाषा के लिए एक, जिनमें से केवल एक चेक है" />

<ShotLegend for="translate-with-llm/confirm">

1. छोड़ी गई पंक्तियाँ: संदर्भ भाषा (तीर) और पहले से लिखे अनुवाद (चेक मार्क)।
2. चेक की गई हर पंक्ति एक रिक्वेस्ट के रूप में जाती है। छोड़ी गई पंक्ति को हाथ से चेक किया जा सकता है।
3. <Ui i18n="modal.confirmTask.note">Instruction for this run (optional)</Ui>: टास्क के निर्देश में जुड़ जाता है।
4. <Ui i18n="modal.confirmTask.grouped">Grouped sending</Ui>: एक रिक्वेस्ट में 20 keys तक, हर key का अपना प्रस्ताव।
5. <Ui i18n="modal.confirmTask.run">Run 1 task(s)</Ui>: बटन गिनता है कि कितने टास्क जाएँगे।

</ShotLegend>

## फ़ोल्डर या दृश्य पर {#folder}

किसी फ़ोल्डर पर राइट-क्लिक → <Ui i18n="keyMenu.batchTasks">Batch tasks</Ui>। दृश्य का अनुवाद भी इसी तरह होता है, `__blueprints__` के अंदर उसके फ़ोल्डर से।

<DocShot id="translate-with-llm/batch" alt="बैच अनुवाद की पुष्टि, फ़िल्टर नियम खुले हुए" />

<ShotLegend for="translate-with-llm/batch">

1. पंक्तियाँ छोड़ने वाले नियम, टास्क के हिसाब से पहले से चेक।
2. <Ui i18n="modal.confirmTask.maxDepth">Maximum nesting level</Ui>: `0` पूरे सब-ट्री में जाता है।
3. <Ui i18n="modal.confirmTask.ignorePattern">Exclusion pattern</Ui>: मेल खाने वाले पाथ छोड़ देता है। `|` कई पैटर्न अलग करता है; `*` उन्हें regular expression के रूप में पढ़वाता है।
4. कुल में से चेक की गई पंक्तियों की संख्या।

</ShotLegend>

| विकल्प | असर |
|---|---|
| <Ui i18n="modal.confirmTask.rule.skipKeysHiddenByTreeFilter">Skip keys hidden by the tree</Ui> | केवल ट्री में दिख रही keys जाती हैं। <Ui i18n="panel.keysTree.filterOutdated">Outdated translations</Ui> फ़िल्टर के साथ, केवल उन्हीं का दोबारा अनुवाद होता है। |
| <Ui i18n="modal.confirmTask.applyToAllTasks">Apply these rules to every task</Ui> | मौजूदा नियम सभी टास्क पर लागू होते हैं। |
| <Ui i18n="modal.confirmTask.restoreDefaults">Factory settings</Ui> | टास्क के डिफ़ॉल्ट नियम वापस लाता है। |

## टेक्स्ट के हिस्से पर {#range}

किसी पंक्ति में एक हिस्सा चुनें, फिर राइट-क्लिक → <Ui i18n="common.aiTasks">AI tasks</Ui>। केवल यही हिस्सा इसी भाषा में भेजा जाता है, और जवाब उसी जगह लौटता है (<Ui i18n="modal.confirmTask.range">Range 9 to 34</Ui>)।

## कतार {#queue}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="translate-with-llm/running" alt="Key ट्री: अनुवाद हो रही key और उसके फ़ोल्डर पीले रंग से चिह्नित" />
</template>

<ShotLegend for="translate-with-llm/running">

1. प्रगति में key, फ़ैसले तक लॉक।
2. उसके फ़ोल्डरों पर भी वही निशान होता है, समेटे होने पर भी।

</ShotLegend>

</SideBySide>

टास्क एक-एक करके, क्रम से जाते हैं। [लंबित बदलाव](/hi/translation/pending-changes) देखें।

## प्रस्ताव {#compare}

<DocShot id="translate-with-llm/compare" alt="जापानी पंक्ति: बाईं ओर अंग्रेज़ी स्रोत, दाईं ओर प्रस्तावित अनुवाद" />

<ShotLegend for="translate-with-llm/compare">

1. स्रोत। इसके शेवरॉन पिछले प्रस्तावों पर ले जाते हैं।
2. प्रस्ताव, जोड़े और हटाए गए शब्दों के साथ।
3. एक निर्देश, फिर <Ui i18n="panel.dialogEditor.taskRetry">Retry</Ui>: वही टास्क इस स्पष्टीकरण के साथ फिर जाता है।
4. रिक्वेस्ट की अवधि और टोकन: इनपुट, आउटपुट, कैश, कुल।
5. <Ui i18n="common.refuse">Refuse</Ui>, <Ui i18n="common.accept">Accept</Ui>।

</ShotLegend>

बाकी स्वीकार करने से पहले, किसी बदलाव पर क्लिक करके उसे छोड़ा जा सकता है।

## विवरण {#good-to-know}

- प्रोवाइडर [LLM प्रोवाइडर](/hi/ai/llm-providers) में चुना जाता है। API key के बिना, डिफ़ॉल्ट LLM एक वेब विंडो में जवाब देता है।
- लौटा हुआ प्रस्ताव प्रोजेक्ट बंद करने के बाद भी बना रहता है।
- अप्रूव किए गए अनुवाद <Ui i18n="modal.confirmTask.rule.skipApprovedOutput">Skip approved translations</Ui> से छोड़ दिए जाते हैं।
- ऐप सेटिंग्स में <Ui i18n="appSettings.aiFeaturesHidden">Hide AI</Ui> ये मेन्यू हटा देता है।

## संबंधित पेज {#related}

<PageCards pages="translation/pending-changes ai/llm-tasks ai/llm-providers translation/translation-status writing/keys-tree" />
