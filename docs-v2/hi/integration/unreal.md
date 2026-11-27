---
title: "Unreal Engine"
description: "Easy Localization, String Tables या Gettext PO, दृश्य और C++ इंटरफ़ेस।"
outline: [2, 3]
verified: "2.9.1"
---

# Unreal Engine

LSDE तीन वेरिएंट देता है, Unreal के हर टेक्स्ट फ़ॉर्मैट के लिए एक।

## भाषा फ़ाइलें {#localization}

| वेरिएंट | फ़ाइलें | विवरण |
|---|---|---|
| `Unreal Engine [Easy Localization]` | सभी भाषाओं के लिए एक | `Namespace` कॉलम पहले आता है, भाषाएँ `lang-fr` लिखी जाती हैं, CRLF में। प्लगइन [UE4EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool) |
| `Unreal Engine [STRING TABLE CSV]` | `<language>/<namespace>.csv` | नेटिव [String Tables](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-string-tables-for-text-in-unreal-engine)। लाइन ब्रेक `\n` लिखे जाते हैं |
| `Unreal Engine [GETTEXT PO]` | `<language>/<namespace>.po` | [Localization Dashboard](https://dev.epicgames.com/documentation/en-us/unreal-engine/localization-overview-for-unreal-engine)। Key `msgctxt` (`UI,menu.file`) में रहती है; फ़ाइल के बहुवचन अनदेखे होते हैं |

इम्पोर्ट और एक्सपोर्ट [लोकलाइज़ेशन](/hi/translation/localization) में सेट होते हैं।

## दृश्य {#scenes}

दृश्य `lsde-blueprints` JSON में एक्सपोर्ट होते हैं, एक C++ इंटरफ़ेस के साथ जिसमें हर दृश्य का एक constant होता है। C++ के लिए LSDEDE रनटाइम उन्हें गेम में चलाता है। देखें [दृश्य एक्सपोर्ट](/hi/scenes/graph-export), [LSDEDE रनटाइम](/hi/integration/runtime)।

## लिंक {#deep-links}

```cpp
FPlatformProcess::LaunchURL(*(TEXT("lsde://scene/") + SceneId), nullptr, nullptr);
```

बाकी एक्शन [lsde:// लिंक](/hi/integration/deep-links) में हैं।

## संबंधित पेज {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
