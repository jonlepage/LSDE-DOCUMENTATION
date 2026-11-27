---
title: "नोट्स"
description: "किसी लाइन पर रखा सवाल या टिप्पणी, एक्सपोर्ट होने वाले टेक्स्ट से बाहर, जिसे हल होने पर रिज़ॉल्व किया जाता है।"
outline: [2, 3]
verified: "2.9.1"
---

# नोट्स

नोट किसी लाइन पर, टेक्स्ट के बगल में रखा गया सवाल है। यह कभी गेम में नहीं जाता।

## नोट जोड़ना {#add}

1. [डायलॉग एडिटर](/hi/writing/dialog-editor) की किसी पंक्ति में हिस्सा चुनें।
2. राइट-क्लिक → <Ui i18n="panel.notes.addNote">Add a note</Ui>।
3. <Ui i18n="feature.notes">Notes</Ui> पैनल में सवाल लिखें।

नोट उस पंक्ति की key और भाषा पर लागू होता है। अप्रूव किए गए अनुवाद पर भी नोट जोड़ा जा सकता है।

## एडिटर में {#editor}

<DocShot id="notes/editor" alt="एडिटर का ब्लॉक, हेडर के नीचे प्रॉपर्टी वाला नोट और एक लंबित नोट" />

<ShotLegend for="notes/editor">

1. आइकन बताता है कि key पर नोट है।
2. Key की <Ui i18n="common.note">Note</Ui> प्रॉपर्टी: स्थायी कॉन्टेक्स्ट, जिसे [प्रॉपर्टीज़](/hi/writing/properties) में बदला जा सकता है।
3. एक लंबित नोट। क्लिक करने पर यह पैनल में खुलता है।

</ShotLegend>

## पैनल {#panel}

<DocShot id="notes/panel" alt="एक लंबित नोट के साथ Notes पैनल" />

<ShotLegend for="notes/panel">

1. लंबित नोट्स की संख्या।
2. <Ui i18n="panel.notes.showResolved">Show resolved</Ui>
3. Key का पाथ। क्लिक करने पर key चुनी जाती है।
4. बनने के बाद से नोट की उम्र।
5. कोट: वह हिस्सा, जैसा वह नोट लिखते समय था।
6. नोट का मुख्य टेक्स्ट, जिसे वहीं बदला जा सकता है।
7. <Ui i18n="panel.notes.resolved">Resolved</Ui>: नोट सूची और एडिटर से हट जाता है।
8. <Ui i18n="panel.notes.remove">Delete this note</Ui>, बिना पुष्टि के।

</ShotLegend>

- नाम बदलने या ले जाने पर भी नोट अपनी key के साथ रहता है।
- ब्लॉकों में रिमाइंडर सेटिंग्स में सेट होते हैं: <Ui i18n="appSettings.permanentNotesInBlocks">Permanent notes under block headers</Ui> और <Ui i18n="appSettings.transientNotesInBlocks">Working notes under block headers</Ui>।

## संबंधित पेज {#related}

<PageCards pages="writing/dialog-editor writing/properties writing/keys-tree settings/app-settings" />
