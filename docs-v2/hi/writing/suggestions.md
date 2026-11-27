---
title: "सुझाव"
description: "ट्रिगर कुंजी दबाने पर कैरेट पर विकल्पों की सूची: keys, कार्ड, ऑडियो टैग और आसपास जोड़ा गया टेक्स्ट।"
outline: [2, 3]
verified: "2.9.1"
---

# सुझाव

ट्रिगर कुंजी कैरेट पर विकल्पों की एक सूची खोलती है; चुनी गई एंट्री टाइप किए गए कैरेक्टर की जगह ले लेती है। यह सूची डायलॉग एडिटर, आवाज़ों के पैनल और दृश्य ब्लॉकों में खुलती है।

## सूची {#list}

<DocShot id="suggestions/list" alt="लाइन के आखिर में $ कुंजी से खुली सूची, विवरण वाले ब्लॉक के साथ" />

<ShotLegend for="suggestions/list">

1. <Ui i18n="suggest.search">Filter…</Ui>: सब-सीक्वेंस से खोज, जिसमें `mnt` से `menu.title` मिलता है।
2. डाली जाने वाली वैल्यू: किसी key का पाथ, या किसी कार्ड का पहला टैग।
3. एंट्री का विवरण: संदर्भ भाषा में key का टेक्स्ट, या कार्ड का नोट। <kbd>Ctrl</kbd> + <kbd>Space</kbd> इसे दिखाता या छिपाता है।

</ShotLegend>

| कुंजी | असर |
|---|---|
| <kbd>Enter</kbd> | एंट्री डालता है। |
| <kbd>Esc</kbd> | सूची बंद करता है; टाइप किया गया कैरेक्टर बना रहता है। |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | एंट्री डालने के बाद, उसे हटाकर कैरेक्टर वापस लाता है। |

## ट्रिगर {#settings}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="panel.projectSettings.sectionSuggestions">Suggestions</Ui>।

<DocShot id="suggestions/settings" alt="प्रोजेक्ट सेटिंग्स का Suggestions सेक्शन, पहला ट्रिगर खुला हुआ" />

<ShotLegend for="suggestions/settings">

1. <Ui i18n="panel.projectSettings.suggestEnabledHint">Active</Ui>: अनचेक होने पर कुंजी कुछ नहीं खोलती।
2. ट्रिगर का नाम।
3. <Ui i18n="panel.projectSettings.suggestRowKeystroke">Keystroke</Ui>: कैरेक्टर, और ज़रूरी मॉडिफ़ायर।
4. <Ui i18n="panel.projectSettings.suggestRowInsert">Insertion</Ui>: एंट्री से पहले और बाद में लिखा जाने वाला टेक्स्ट।
5. <Ui i18n="panel.projectSettings.suggestRowSources">Sources</Ui>: <Ui i18n="suggest.groupProjectKeys">Project keys</Ui>, <Ui i18n="suggest.audioTagsToken">Audio tags</Ui>, या कार्डों की कोई श्रेणी। बैज का क्रम ही सूची में ग्रुप का क्रम है।
6. <Ui i18n="panel.projectSettings.suggestRowLocales">Languages</Ui>, जिनमें कुंजी सूची खोलती है। राइट-क्लिक केवल उसी भाषा को रखता है।
7. क्रम बदलने का हैंडल, और डिलीट।
8. <Ui i18n="common.trigger">Trigger</Ui>: एक खाली ट्रिगर जोड़ता है।

</ShotLegend>

## कीस्ट्रोक का नियम {#matching}

- चेक किया गया मॉडिफ़ायर ज़रूरी है।
- अनचेक होने पर भी <kbd>Shift</kbd> और <kbd>AltGr</kbd> चलते हैं: कुछ कीबोर्ड पर `$` और `{` इसी तरह टाइप होते हैं।
- अकेला <kbd>Ctrl</kbd> या <kbd>Alt</kbd> कभी सूची नहीं खोलता: <kbd>Ctrl</kbd> + <kbd>V</kbd> पेस्ट ही रहता है।
- जब कई ट्रिगर मेल खाते हैं, तो सबसे ज़्यादा शर्तों वाला ट्रिगर जीतता है, फिर सूची में पहला।

## नया प्रोजेक्ट {#defaults}

| कुंजी | स्रोत | इंसर्शन |
|---|---|---|
| `$` | <Ui i18n="suggest.groupProjectKeys">Project keys</Ui> | `$t(…)` |
| `<` | कोई नहीं | `<…/>` |
| `#` | कोई नहीं | केवल एंट्री |

“…” मेन्यू में <Ui i18n="common.restoreDefaults">Restore defaults</Ui> ये तीनों ट्रिगर वापस लाता है।

## विवरण {#good-to-know}

- बिना टैग वाला या बंद किया गया कार्ड सूची में नहीं दिखता।
- जब सभी भाषाएँ चेक हों, तो बाद में जोड़ी गई भाषाएँ भी चेक हो जाती हैं।
- ट्रिगर प्रोजेक्ट में सेव होते हैं। विवरण दिखाना एक निजी सेटिंग है: ऐप सेटिंग्स में <Ui i18n="appSettings.suggestionDetails">Details during a suggestion</Ui>।

## संबंधित पेज {#related}

<PageCards pages="writing/dialog-editor writing/variables writing/keys-tree voice/voices settings/project-settings settings/app-settings" />
