---
title: "पहला प्रोजेक्ट"
description: "प्रोजेक्ट बनाएँ, उसकी भाषाएँ जाँचें, keys बनाएँ और गेम की फ़ाइलें एक्सपोर्ट करें।"
outline: [2, 3]
verified: "2.9.1"
---

# पहला प्रोजेक्ट

स्वागत स्क्रीन से गेम की फ़ाइलों तक के चरण। एक्सपोर्ट से पहले गेम के फ़ोल्डर में कुछ नहीं लिखा जाता।

## 1. प्रोजेक्ट बनाना {#create}

<DocShot id="first-project/new-project" alt="प्रोजेक्ट बनाने की विंडो" />

स्वागत स्क्रीन पर <Ui i18n="welcome.card.newProject.title">New project</Ui>, फिर:

<Steps>

1. <Ui i18n="modal.newProject.nameLabel">Project name</Ui> <Zone for="first-project/new-project" n="1" />।
2. <Ui i18n="modal.newProject.popularLocales">Start with the most widely used languages</Ui> <Zone for="first-project/new-project" n="2" />: वैकल्पिक।
3. गेम की टेक्नोलॉजी <Zone for="first-project/new-project" n="3" />: यह फ़ाइलों का फ़ॉर्मैट तय करती है।
4. <Ui i18n="modal.newProject.genresTitle">Project template</Ui> <Zone for="first-project/new-project" n="4" />: गेम के प्रकार के हिसाब से शुरुआती सेटिंग्स।
5. <Ui i18n="modal.newProject.variantTitle">Text format</Ui> <Zone for="first-project/new-project" n="5" />, अगर टेक्नोलॉजी एक से ज़्यादा फ़ॉर्मैट देती है।
6. <Ui i18n="common.create">Create</Ui> <Zone for="first-project/new-project" n="6" />।

</Steps>

प्रोजेक्ट को स्वागत स्क्रीन की दोनों कामकाजी भाषाएँ मिलती हैं। नंबर 1 वाली भाषा संदर्भ भाषा बन जाती है।

## 2. भाषाएँ जाँचना {#languages}

<DocShot id="first-project/languages" alt="Localization पैनल में प्रोजेक्ट की भाषाएँ" />

<Ui i18n="panel.localization.title">Localization</Ui> पैनल:

1. <Ui i18n="panel.localization.referenceLocale">Main language</Ui> <Zone for="first-project/languages" n="1" />: संदर्भ भाषा, जिससे अनुवाद किया जाता है।
2. <Ui i18n="panel.localization.addLocale">Install a language</Ui> <Zone for="first-project/languages" n="2" />।
3. प्रोजेक्ट की भाषाएँ <Zone for="first-project/languages" n="3" />: क्रम बदलने के लिए ड्रैग करें। एडिटर की पंक्तियाँ इसी क्रम में आती हैं।

## 3. Keys बनाना {#keys}

[Key ट्री](/hi/writing/keys-tree) → <Ui i18n="common.newKey">New key…</Ui>। `menu.options.audio` जैसा पाथ उन फ़ोल्डरों को बना देता है जो अभी मौजूद नहीं हैं।

::: warning बनाने से पहले नाम तय करें
गेम का कोड key को उसके पाथ से बुलाता है। [Key नामकरण](/hi/writing/key-naming) देखें।
:::

## 4. लिखना {#write}

कोई key चुनें: [डायलॉग एडिटर](/hi/writing/dialog-editor) हर भाषा के लिए एक पंक्ति दिखाता है।

## 5. एक्सपोर्ट करना {#export}

<DocShot id="first-project/export" alt="Namespace, हर भाषा की फ़ाइलें और एक्सपोर्ट" />

1. हर namespace <Zone for="first-project/export" n="1" /> के लिए, हर भाषा की फ़ाइल का पाथ भरें <Zone for="first-project/export" n="2" />।
2. <Ui i18n="panel.localization.export">Export files</Ui> <Zone for="first-project/export" n="3" />।

गेम में पहले से फ़ाइलें हैं? <Ui i18n="panel.localization.smartImport">Smart import</Ui> उन्हें पढ़ता है। [लोकलाइज़ेशन](/hi/translation/localization) देखें।

## 6. सेव करना {#save}

<kbd>Ctrl</kbd> + <kbd>S</kbd>। पहली बार सेव करते समय LSDE पूछता है कि `.lsde` कहाँ रखनी है। [प्रोजेक्ट फ़ाइल](/hi/getting-started/project-file) देखें।

## संबंधित पेज {#related}

<PageCards pages="writing/keys-tree writing/key-naming writing/dialog-editor translation/localization" />
