---
title: "Unity"
description: "Unity Localization (CSV, XLIFF), दृश्य और C# इंटरफ़ेस, Unity एडिटर से लिंक।"
outline: [2, 3]
verified: "2.9.1"
---

# Unity

LSDE [Unity Localization](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/index.html) पैकेज की फ़ाइलें पढ़ता और लिखता है। एक Unity टेबल एक namespace के बराबर है।

## भाषा फ़ाइलें {#localization}

| वेरिएंट | फ़ाइलें | विवरण |
|---|---|---|
| `Unity [CSV]` | हर टेबल के लिए एक, भाषाएँ कॉलम में | BOM और CRLF के साथ लिखी जाती है। `Id` कॉलम key की प्रॉपर्टीज़ में रखा जाता है |
| `Unity [XLIFF 2.0]` | हर भाषा के लिए एक | `id` एट्रिब्यूट रखा जाता है |
| `Unity [XLIFF 1.2]` | हर भाषा के लिए एक | वह वर्शन जिसे ज़्यादातर अनुवाद एजेंसियाँ पढ़ती हैं |

एंट्री नंबर बना रहता है: नाम बदली गई key Unity में वही एंट्री रहती है। सेटिंग्स: [लोकलाइज़ेशन](/hi/translation/localization)।

## दृश्य {#scenes}

दृश्य `lsde-blueprints` JSON में एक्सपोर्ट होते हैं, एक C# इंटरफ़ेस के साथ जिसमें हर दृश्य का एक constant होता है। C# के लिए LSDEDE रनटाइम उन्हें गेम में चलाता है। देखें [दृश्य एक्सपोर्ट](/hi/scenes/graph-export), [LSDEDE रनटाइम](/hi/integration/runtime)।

## लिंक {#deep-links}

`Application.OpenURL("lsde://scene/" + sceneId)` दृश्य को LSDE में खोलता है; `lsde://play/…` रीडर चलाता है। पूरी यूटिलिटी: [lsde:// लिंक](/hi/integration/deep-links)।

## आवाज़ें {#voices}

चुने गए टेक ऑडियो फ़ाइलों के रूप में एक्सपोर्ट होते हैं, और लिप सिंक कैलकुलेट हो तो उनकी `.lipsync.json` के साथ। देखें [डबिंग](/hi/voice/voices)।

## संबंधित पेज {#related}

<PageCards pages="translation/localization scenes/graph-export integration/runtime integration/deep-links voice/voices" />
