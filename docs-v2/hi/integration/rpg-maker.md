---
title: "RPG Maker"
description: "RPG Maker MZ और MV: गेम डेटा के टेक्स्ट, या LEPASOFT के i18n प्लगइन की अनुवाद फ़ाइलें।"
outline: [2, 3]
verified: "2.9.1"
---

# RPG Maker

LSDE RPG Maker MZ और MV गेम का अनुवाद करता है। VX Ace और पुराने वर्शन समर्थित नहीं हैं: उनका डेटा JSON में नहीं है।

| वेरिएंट | क्या लिखता है |
|---|---|
| `MZ [I18N-LEPASOFT]` | `data/i18n/<language>/` में फ़ाइलें; गेम डेटा अछूता रहता है |
| <Ui i18n="project.variant.rpgMakerMzGameData">MZ [GAME DATA]</Ui>, <Ui i18n="project.variant.rpgMakerMvGameData">MV [GAME DATA]</Ui> | टेक्स्ट सीधे `data/` में |

## क्या पढ़ा जाता है {#read}

इम्पोर्ट RPG Maker प्रोजेक्ट के फ़ोल्डर की ओर इशारा करता है और उसमें से निकालता है:

- मैप (`Map001.json`…), troops और common events;
- डेटाबेस: हीरो, क्लास, स्किल, आइटम, हथियार, कवच, दुश्मन, स्टेट;
- `System.json` के टर्म;
- MZ पर, डायलॉग विंडो के ऊपर दिखने वाला नाम।

## प्लगइन के साथ {#plugin}

`MZ [I18N-LEPASOFT]` हर भाषा के लिए एक फ़ोल्डर लिखता है, जो डेटा की संरचना को केवल टेक्स्ट तक सीमित करके दोहराता है। संदर्भ भाषा दोबारा नहीं लिखी जाती। प्लगइन: [LSDE_i18n.js](https://raw.githubusercontent.com/jonlepage/LSDE-RMMZ-I18N/refs/heads/main/dist/LSDE_i18n.js), जो गेम में भाषा चुनने का विकल्प जोड़ता है।

दोबारा इम्पोर्ट करने पर गेम डेटा और अनुवाद साथ में पढ़े जाते हैं।

## प्लगइन के बिना {#game-data}

टेक्स्ट `data/` में अपनी जगह पर दोबारा लिखे जाते हैं, लेआउट वैसा ही रहता है। तब गेम में एक समय पर एक ही भाषा होती है। गेम को छुए बिना आज़माने के लिए: <Ui i18n="common.exportAs">Export as…</Ui>।

## संबंधित पेज {#related}

<PageCards pages="translation/localization getting-started/first-project translation/translate-with-llm translation/code-scan" />
