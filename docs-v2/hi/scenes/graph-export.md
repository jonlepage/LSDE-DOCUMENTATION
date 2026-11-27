---
title: "दृश्य एक्सपोर्ट"
description: "एक्सपोर्टर: फ़ोल्डर, कंटेंट (भाषाएँ, ऑडियो, दृश्य, टाइप्ड keys), कब चलता है, और दृश्यों का JSON फ़ॉर्मैट।"
outline: [2, 3]
verified: "2.9.1"
---

# दृश्य एक्सपोर्ट

एक्सपोर्टर गेम की फ़ाइलें एक फ़ोल्डर में लिखता है: टेक्स्ट, ऑडियो, दृश्य और टाइप्ड keys। एक प्रोजेक्ट में कई एक्सपोर्टर हो सकते हैं, और हर सिस्टम अपने सब-फ़ोल्डर में लिखता है: `localization/`, `voices/`, `blueprints/`।

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="panel.projectSettings.sectionExporters">Exporters</Ui>। <kbd>Ctrl</kbd> + <kbd>E</kbd> सभी तैयार एक्सपोर्टर चलाता है।

## एक्सपोर्टर {#exporter}

<DocShot id="graph-export/exporter" alt="खुला हुआ एक्सपोर्टर कार्ड: फ़ोल्डर, क्या एक्सपोर्ट होता है, कब होता है, बनने वाली फ़ाइलें" />

<ShotLegend for="graph-export/exporter">

1. हरा चेक मार्क बताता है कि एक्सपोर्टर तैयार है; चेकबॉक्स उसे चालू करता है। दाईं ओर: ऊपर ले जाना, नीचे ले जाना, डुप्लिकेट करना, डिलीट करना।
2. डेस्टिनेशन <Ui i18n="common.folder">Folder</Ui>, गेम की रिपॉज़िटरी में।
3. <Ui i18n="panel.projectSettings.exporterApprovedOnly">Approved translations only</Ui>: केवल अप्रूव किए गए अनुवाद एक्सपोर्ट करता है।
4. <Ui i18n="panel.projectSettings.exporterBlueprintGraphFiles">Scenes</Ui>: दृश्यों का ग्राफ़; ब्लॉक खुलकर अपनी सेटिंग्स दिखाता है।
5. <Ui i18n="panel.projectSettings.exporterTypedKeys">Typed keys</Ui>: गेम के कोड के लिए कॉन्स्टेंट की एक फ़ाइल, हर key के लिए एक कॉन्स्टेंट।
6. <Ui i18n="common.onEverySave">On every save</Ui>: प्रोजेक्ट के हर सेव पर एक्सपोर्ट करता है।
7. <Ui i18n="panel.projectSettings.exporterRunsWithHeaderButton">With the Export button</Ui>: हेडर का बटन इस एक्सपोर्टर को चलाता है।
8. <Ui i18n="panel.projectSettings.exporterPreview">Files produced</Ui>: एक्सपोर्ट चलाने से पहले, वह क्या लिखेगा।
9. <Ui i18n="common.export">Export</Ui> चेक की गई चीज़ें लिखता है, प्रोजेक्ट सेव किए बिना। <Ui i18n="common.exportAs">Export as…</Ui> आज़माने के लिए किसी दूसरे फ़ोल्डर में लिखता है।

</ShotLegend>

बाकी कंटेंट भी इसी तरह चेक होते हैं: <Ui i18n="panel.projectSettings.exporterLocalizationFiles">Language files</Ui> ([लोकलाइज़ेशन](/hi/translation/localization)), <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles">Audio files</Ui> ([डबिंग](/hi/voice/voices))।

## दृश्यों की सेटिंग्स {#scenes}

<DocShot id="graph-export/scenes-block" alt="खुला हुआ Scenes ब्लॉक: फ़ाइल विभाजन, फ़ॉर्मैट, नामकरण कन्वेंशन, कंटेंट, टाइप्ड इंटरफ़ेस" width="380px" />

| सेटिंग | वैल्यू |
|---|---|
| <Ui i18n="panel.projectSettings.exporterFileMode">File split</Ui> | <Ui i18n="panel.projectSettings.exporterFileModeSingle">A single file</Ui>, <Ui i18n="panel.projectSettings.exporterFileModePerScene">One file per scene</Ui> |
| <Ui i18n="panel.projectSettings.exporterConvention">Naming convention</Ui> | <Ui i18n="panel.projectSettings.exporterConventionAsIs">As is</Ui> ट्री के पाथ जैसे के तैसे रखता है; बाकी विकल्प एक तय केस लागू करते हैं |
| <Ui i18n="panel.projectSettings.exporterBpContent">Content</Ui> | लाइनों के टेक्स्ट, नाम, ब्लॉक प्रॉपर्टीज़, टीम के नोट्स, JSON Schema |
| फ़ाइलें | <Ui i18n="panel.projectSettings.exporterBpTextFiles">Write texts separately</Ui>, <Ui i18n="panel.projectSettings.exporterBpMinified">Minified</Ui> |
| <Ui i18n="panel.projectSettings.exporterBpInterface">Typed interface</Ui> | TypeScript, C#, GDScript, C++ या Luau: गेम का कंपाइलर उन दृश्यों को जाँचता है जिनका कोड में ज़िक्र है |

## फ़ॉर्मैट {#format}

दृश्यों की फ़ाइल `lsde-blueprints` फ़ॉर्मैट में एक JSON है:

```json
{
  "format": "lsde-blueprints",
  "version": 1,
  "locales": ["en", "fr"],
  "referenceLocale": "en",
  "cards": [{ "id": "var1", "name": "a1", "role": "characters" }],
  "scenes": [{
    "scene": "intro",
    "id": "sc_x1y2z3",
    "start": "DIALOG-001",
    "blocks": [{
      "id": "DIALOG-001",
      "key": "__blueprints__.intro.DIALOG-001",
      "type": "dialog",
      "actors": ["var1"],
      "text": { "en": "Hello.", "fr": "Bonjour." },
      "next": [{ "port": "out", "to": "CHOICE-001", "toPort": "in" }]
    }]
  }]
}
```

| फ़ील्ड | कंटेंट |
|---|---|
| `cards` | जिन कार्डों का ज़िक्र है, उनके एक्सपोर्ट नाम और भूमिका के साथ |
| `scenes[].id` | दृश्य का आइडेंटिफ़ायर, जो नाम बदलने पर भी नहीं बदलता: कोड इसी को याद रखता है |
| `blocks[]` | हर ब्लॉक: key, प्रकार, कास्ट, हर भाषा का टेक्स्ट और `next` एग्ज़िट |

दृश्यों के टेक्स्ट भाषा फ़ाइलों में भी जाते हैं, `__blueprints__` namespace के तहत।

## संबंधित पेज {#related}

<PageCards pages="scenes/blueprints translation/localization voice/voices settings/project-settings integration/runtime" />
