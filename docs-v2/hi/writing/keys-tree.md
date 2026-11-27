---
title: "Key ट्री"
description: "प्रोजेक्ट की keys बनाना, उनका नाम बदलना, उन्हें ले जाना और फ़िल्टर करना।"
outline: [2, 3]
verified: "2.9.1"
---

# Key ट्री

ट्री प्रोजेक्ट के टेक्स्ट को फ़ोल्डरों में व्यवस्थित करता है।

- एक **key** एक टेक्स्ट है, जिसे डॉट वाले पाथ से पहचाना जाता है: `menu.options.audio`।
- आखिरी सेगमेंट से पहले के सेगमेंट **फ़ोल्डर** हैं। पहले स्तर के फ़ोल्डर **namespace** हैं।

<DocShot id="keys-tree/in-window" dim alt="LSDE की विंडो, बाईं ओर key ट्री" />

## पैनल {#anatomy}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/overview" alt="Key ट्री पैनल, 11 नंबर वाले हिस्से" />
</template>

<ShotLegend for="keys-tree/overview">

1. <Ui i18n="panel.keysTree.filters" icon="FILTER">Filters</Ui>
2. <Ui i18n="panel.keysTree.flatPaths" icon="FLAT_LIST">Show full paths, without folders</Ui>
3. <Ui i18n="common.newKey" icon="KEY_STANDING">New key…</Ui>
4. <Ui i18n="panel.keysTree.newFolder" icon="FOLDER_COMPACT">New folder…</Ui>
5. <Ui i18n="panel.keysTree.collapseAll" icon="COLLAPSE_ALL">Collapse around the selection</Ui>। राइट-क्लिक पूरे ट्री को समेट देता है।
6. खोज फ़ील्ड।
7. <Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">Search inside key texts, not their names</Ui>
8. <Ui i18n="common.matchCase" icon="MATCH_CASE">Match case</Ui> और <Ui i18n="common.regularExpression" icon="USE_REGEX">Regular expression</Ui>
9. स्टार एक namespace को दर्शाता है।
10. हरा चेक मार्क: अनुवाद सभी भाषाओं में अप्रूव हो चुका है। [अप्रूवल](/hi/translation/translation-status) देखें।
11. चुनी गई key।

</ShotLegend>
</SideBySide>

टूलबार केवल पैनल पर होवर करने पर दिखती है।

## Key या फ़ोल्डर बनाना {#create}

<DocShot id="keys-tree/create-key" alt="New key विंडो" />

<Steps>

1. <Ui i18n="common.newKey" icon="KEY_STANDING">New key…</Ui>, या किसी पंक्ति पर राइट-क्लिक करें। विंडो चुनी गई पंक्ति से शुरू होती है।
2. <Ui i18n="common.key">Key</Ui> या <Ui i18n="common.folder">Folder</Ui> <Zone for="keys-tree/create-key" n="1" />।
3. <Ui i18n="modal.newKey.domain">Domain</Ui> <Zone for="keys-tree/create-key" n="2" />: वह namespace जिसमें key जाती है।
4. <Ui i18n="modal.newKey.path">Structure path</Ui> <Zone for="keys-tree/create-key" n="3" />। जो फ़ोल्डर मौजूद नहीं हैं, वे बन जाते हैं।
5. <Ui i18n="common.create">Create</Ui> <Zone for="keys-tree/create-key" n="5" /> या <kbd>Enter</kbd>।

</Steps>

<Ui i18n="modal.newKey.keepOpen">Keep going</Ui> <Zone for="keys-tree/create-key" n="4" /> विंडो को खुला रखता है, ताकि आप एक के बाद एक कई keys बना सकें। पाथ के नियम [Key नामकरण](/hi/writing/key-naming) में हैं।

### टेम्पलेट {#templates}

पाथ में `${name}` वेरिएबल <Zone for="keys-tree/create-template" n="1" /> हो सकते हैं, जिनकी वैल्यू कॉमा से अलग की जाती हैं <Zone for="keys-tree/create-template" n="2" />। हर कॉम्बिनेशन के लिए एक key बनती है <Zone for="keys-tree/create-template" n="3" />।

<DocShot id="keys-tree/create-template" alt="दो वेरिएबल वाला टेम्पलेट, बनाने के लिए चार keys" />

```text
ui.${screen}.${action}     screen = title,pause     action = open,close

→ ui.title.open   ui.title.close   ui.pause.open   ui.pause.close
```

## खोजना {#search}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/search" alt="Key ट्री में नाम से खोज" />
</template>

ट्री मिली हुई पंक्तियाँ <Zone for="keys-tree/search" n="1" /> और उनके पैरेंट फ़ोल्डर दिखाता रहता है। मिला हुआ फ़ोल्डर अपना कंटेंट दिखाता है।

<Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">Search inside key texts, not their names</Ui> प्रोजेक्ट की सभी भाषाओं में खोजता है।

</SideBySide>

## फ़िल्टर करना {#filters}

<SideBySide media="right" width="330px">
<template #media>
<DocShot id="keys-tree/filters" alt="Key ट्री के फ़िल्टर की सूची" />
</template>

चेक किए गए फ़िल्टर एक साथ लागू होते हैं। फ़नल <Zone for="keys-tree/filters" n="1" /> पर राइट-क्लिक सभी को बंद कर देता है; दूसरा राइट-क्लिक उन्हें फिर चालू कर देता है।

</SideBySide>

| फ़िल्टर | कौन-सी keys बचती हैं |
|---|---|
| <Ui i18n="panel.keysTree.filterMissing" icon="GLOBE">Missing translation</Ui> | कोई भाषा खाली है। खाली भाषाओं के कोड पंक्ति के आखिर में दिखते हैं। |
| <Ui i18n="panel.keysTree.filterTasks" icon="RUNNING">Pending task</Ui> | कोई LLM टास्क इन्हें टारगेट करता है: कतार में, चालू या वापस आया हुआ। |
| <Ui i18n="panel.keysTree.filterDeadKeys" icon="KEY_UNUSED">Dead keys</Ui> | पिछले [स्कैन](/hi/translation/code-scan) के अनुसार गेम का कोड इन्हें नहीं बुलाता। |
| <Ui i18n="panel.keysTree.filterOutdated" icon="HISTORY">Outdated translations</Ui> | अनुवाद के बाद संदर्भ भाषा का टेक्स्ट बदल गया है। |
| <Ui i18n="panel.keysTree.filterDivergent" icon="WARNING">Language mismatch</Ui> | भाषाओं में एक जैसे टोकन नहीं हैं। |
| <Ui i18n="panel.keysTree.filterDuplicateNames" icon="BLUEPRINT_NAMING">Duplicate names</Ui> | आखिरी सेगमेंट ट्री में कहीं और भी मौजूद है। |

## कीबोर्ड {#keyboard}

| कुंजी | असर |
|---|---|
| <kbd>→</kbd> | फ़ोल्डर खोलता है, फिर उसके अंदर जाता है |
| <kbd>←</kbd> | फ़ोल्डर समेटता है, या पैरेंट पर लौटता है |
| <kbd>F2</kbd> | पंक्ति का नाम बदलता है |
| <kbd>Del</kbd> | पुष्टि के बाद सिलेक्शन डिलीट करता है |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | key का पाथ कॉपी करता है |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> | दिख रही keys चुनता है, फ़ोल्डरों के बिना |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> · <kbd>Ctrl</kbd> + <kbd>Y</kbd> | ट्री पर की गई कार्रवाई को अनडू या रीडू करता है |
| <kbd>Shift</kbd> + क्लिक | पंक्तियों की एक रेंज चुनता है |

## ले जाना {#move}

| कहाँ छोड़ी गई | key कहाँ जाती है |
|---|---|
| किसी फ़ोल्डर के बीच में | उसी फ़ोल्डर में, आखिर में |
| किसी पंक्ति के ऊपरी या निचले किनारे पर | उसी जगह, उसी फ़ोल्डर में |
| किसी key के बीच में | ठीक उसके बाद |
| ट्री के नीचे खाली जगह पर | रूट पर |

अगर वहाँ वही नाम पहले से मौजूद है, तो ले जाई गई key का नाम बदल दिया जाता है।

## कॉन्टेक्स्ट मेन्यू {#context-menu}

<SideBySide media="left" width="380px">
<template #media>
<DocShot id="keys-tree/context-menu" alt="किसी key का कॉन्टेक्स्ट मेन्यू" />
</template>

<ShotLegend for="keys-tree/context-menu">

1. <Ui i18n="common.rename">Rename</Ui>। फ़ोल्डर पर, उसके पूरे कंटेंट का पाथ बदलता है।
2. <Ui i18n="keyMenu.createVariants">Create contexts…</Ui> [कॉन्टेक्स्ट](/hi/writing/contexts) देखें।
3. <Ui i18n="common.copyKey">Copy key</Ui>: पूरा पाथ कॉपी करता है।
4. <Ui i18n="keyMenu.batchTasks">Batch tasks</Ui>: चुनी गई keys का अनुवाद, सुधार या सारांश। [LLM टास्क](/hi/ai/llm-tasks) देखें।
5. <Ui i18n="common.delete">Delete</Ui>, पुष्टि के बाद। <kbd>Ctrl</kbd> + <kbd>Z</kbd> इसे अनडू करता है।

</ShotLegend>
</SideBySide>

::: warning नाम बदलने से गेम का कोड नहीं बदलता
कोड पुराना पाथ ही रखता है। [कोड स्कैनर](/hi/translation/code-scan) दिखाता है कि key कहाँ बुलाई जाती है।
:::

## संबंधित पेज {#related}

<PageCards pages="writing/key-naming writing/dialog-editor writing/contexts translation/translation-status translation/code-scan ai/llm-tasks" />
