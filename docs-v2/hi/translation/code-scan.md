---
title: "कोड स्कैनर"
description: "गेम का कोड स्कैन करना: key कॉल, छूटी हुई keys, इस्तेमाल न होने वाली keys और हार्डकोडेड टेक्स्ट।"
outline: [2, 3]
verified: "2.9.1"
---

# कोड स्कैनर

स्कैनर regular expression से गेम का सोर्स कोड पढ़ता है और उसकी तुलना प्रोजेक्ट की keys से करता है। यह कोड को कभी नहीं बदलता। यह Professional, Enterprise और Education प्लान में शामिल है।

## सेटिंग्स {#settings}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="feature.codeScan">Code scanner</Ui> → <Ui i18n="codeScanSettings.sourceTitle">Source folder</Ui>:

| सेटिंग | वैल्यू |
|---|---|
| <Ui i18n="codeScanSettings.root">Folder path</Ui> | गेम के कोड का रूट |
| <Ui i18n="codeScanSettings.exclude">Excluded folders</Ui> | डिफ़ॉल्ट रूप से `node_modules`, `.git`, `dist` और कुछ अन्य |
| <Ui i18n="codeScanSettings.extensions">Scanned extensions</Ui> | इन्हें गेम की प्रोग्रामिंग भाषाओं तक सीमित करें |

हर सेटिंग बदलने के एक सेकंड बाद स्कैन शुरू होता है। कोड बदलने के बाद, <Ui i18n="codeScan.rescan">Rescan now</Ui> डिस्क को फिर से पढ़ता है।

<DocShot id="code-scan/patterns" alt="स्कैनर का एक्सप्रेशन एडिटर: बाईं ओर सूची, दाईं ओर i18next एक्सप्रेशन" />

<ShotLegend for="code-scan/patterns">

1. प्रोजेक्ट के एक्सप्रेशन। `I18N` बैज keys खोजता है, `RAW` हार्डकोडेड टेक्स्ट; धूसर एक्सप्रेशन बंद है।
2. <Ui i18n="common.regularExpression">Regular expression</Ui>, हर ग्रुप अलग रंग में।
3. <Ui i18n="codeScanSettings.reject">Reject when the line</Ui>: लाइन के आधार पर किसी मैच को छोड़ देता है, डिफ़ॉल्ट रूप से कमेंट।
4. <Ui i18n="codeScanSettings.groupsTitle">Group assignment</Ui>: कौन-सा ग्रुप key, डिफ़ॉल्ट टेक्स्ट और namespace रखता है। `?<key>`, `?<value>` और `?<namespace>` नाम वाले ग्रुप अपने आप पहचाने जाते हैं।
5. <Ui i18n="codeScanSettings.testTitle">Test</Ui>: एक्सप्रेशन आज़माने के लिए कोड पेस्ट करें।

</ShotLegend>

`+` एक खाली एक्सप्रेशन या एक टेम्पलेट जोड़ता है: i18next, Godot, C#, Lua, Roblox, JSX।

## रेफ़रेंस {#references}

<DocShot id="code-scan/references" alt="रेफ़रेंस मोड में स्कैनर पैनल: एक फ़ाइल में चार keys की कॉल" />

<ShotLegend for="code-scan/references">

1. चार मोड: <Ui i18n="codeScan.modeReferences">References in code</Ui>, <Ui i18n="codeScan.modeMissing">Keys missing from the project</Ui>, <Ui i18n="codeScan.modeOrphans">Keys no code calls</Ui>, <Ui i18n="common.hardcodedText">Hardcoded text</Ui>।
2. स्कोप: <Ui i18n="codeScan.scopeCurrentKey">Current key and its descendants</Ui>, <Ui i18n="codeScan.scopeWholeProject">Whole project</Ui>।
3. पिछले स्कैन का नतीजा, और <Ui i18n="codeScan.rescan">Rescan now</Ui>।
4. कोड की लाइन और मिली हुई key। क्लिक करने पर key ट्री में चुनी जाती है।
5. <Ui i18n="codeScan.ignore">Stop showing this</Ui>: किसी फ़ॉल्स पॉज़िटिव को हटा देता है।
6. <Ui i18n="codeScan.revealFile">Reveal file</Ui>, Windows के फ़ाइल एक्सप्लोरर में।

</ShotLegend>

- namespace के बिना कॉल, `t('menu.main.start')`, key `ui.menu.main.start` ढूँढ लेती है।
- कोड की लाइन पर क्लिक करने से फ़ाइल उस बाहरी एडिटर में खुलती है जो ऐप सेटिंग्स में सेट है।

## छूटी हुई keys {#missing}

<DocShot id="code-scan/missing" alt="छूटी हुई keys मोड: कोड द्वारा बुलाई गई दो keys, ui namespace के तहत बनने के लिए तैयार" />

<ShotLegend for="code-scan/missing">

1. <Ui i18n="codeScan.selectAll">Select all</Ui>। हर key का अपना चेकबॉक्स भी है।
2. <Ui i18n="codeScan.createUnder">Create under</Ui>: वह namespace जो कोड में मिले पाथ के आगे लगाया जाता है।
3. <Ui i18n="codeScan.createSelected">Create 2 key(s)</Ui> चुनी गई keys बनाता है।
4. वह पाथ जो बनेगा।

</ShotLegend>

कॉल का डिफ़ॉल्ट टेक्स्ट, `t('menu.main.credits', 'Credits')`, संदर्भ भाषा में लिखा जाता है।

::: warning प्रोजेक्ट से तुलना, गेम की फ़ाइलों से नहीं
अगर प्रोजेक्ट गेम की अनुवाद फ़ाइलों से पीछे है, तो पहले दोबारा इम्पोर्ट करें ([लोकलाइज़ेशन](/hi/translation/localization)): नहीं तो keys खाली बनेंगी।
:::

रनटाइम पर बनने वाली key, `` t(`${id}.description`) ``, कभी सुझाई नहीं जाती। उसका एक्सप्रेशन <Ui i18n="codeScanSettings.dynamicKeyTemplate">Keys built at runtime</Ui> में सेट होता है।

## इस्तेमाल न होने वाली keys {#orphans}

वे keys जो स्कैन को कहीं नहीं मिलीं। ट्री का <Ui i18n="panel.keysTree.filterDeadKeys">Dead keys</Ui> फ़िल्टर यही सूची दिखाता है।

- दृश्यों की लाइनें, कार्डों के नाम और बुलाई गई key के वेरिएंट इसमें कभी नहीं आते।
- जो key केवल रनटाइम पर बनने वाली कॉल से बुलाई जाती है, वह फिर भी इसमें आती है: डिलीट करने से पहले जाँच लें।

## हार्डकोडेड टेक्स्ट {#hardcoded}

वह टेक्स्ट जो बिना key के दिखाया जाता है, जैसे `title` एट्रिब्यूट। इस मोड के लिए एक सक्रिय `RAW` एक्सप्रेशन चाहिए। <Ui i18n="codeScanSettings.skipHardcodedText">Hardcoded text to skip</Ui> उन टेक्स्ट को हटाता है जिनका कभी अनुवाद नहीं होगा।

## विवरण {#good-to-know}

- स्कैन की सीमाएँ (फ़ाइलें, साइज़, टाइमआउट) ऐप सेटिंग्स में सेट होती हैं।
- शोर भरी रिपोर्ट को पहले एक्सटेंशन और एक्सप्रेशन घटाकर सुधारें।

## संबंधित पेज {#related}

<PageCards pages="translation/localization writing/keys-tree writing/key-naming settings/project-settings ai/mcp" />
