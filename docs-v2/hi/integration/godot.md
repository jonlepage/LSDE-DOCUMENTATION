---
title: "Godot"
description: "Godot की अनुवाद CSV, दृश्य और GDScript इंटरफ़ेस, Godot एडिटर से लिंक।"
outline: [2, 3]
verified: "2.9.1"
---

# Godot

`Godot [CSV]` वेरिएंट हर namespace के लिए एक `<namespace>.csv` फ़ाइल लिखता है: हर key के लिए एक लाइन, हर भाषा के लिए एक कॉलम। Godot इसे `TranslationServer` से लोड करता है, और गेम `tr()` से key पढ़ता है। [Godot फ़ॉर्मैट](https://docs.godotengine.org/en/stable/tutorials/i18n/internationalizing_games.html)।

## भाषा फ़ाइलें {#localization}

- इम्पोर्ट में `?pluralrule` लाइन अनदेखी होती है।
- `?context` और `?plural` कॉलम नहीं लिखे जाते: बहुवचन अलग keys में जाता है (`apples_one`, `apples_other`), हर एक की अपनी लाइन। देखें [कॉन्टेक्स्ट](/hi/writing/contexts)।
- इम्पोर्ट और एक्सपोर्ट [लोकलाइज़ेशन](/hi/translation/localization) में सेट होते हैं।

## दृश्य {#scenes}

दृश्य `lsde-blueprints` JSON में एक्सपोर्ट होते हैं, एक GDScript इंटरफ़ेस के साथ जिसमें हर दृश्य का एक constant होता है। GDScript के लिए LSDEDE रनटाइम उन्हें गेम में चलाता है। देखें [दृश्य एक्सपोर्ट](/hi/scenes/graph-export), [LSDEDE रनटाइम](/hi/integration/runtime)।

## लिंक {#deep-links}

```gdscript
OS.shell_open("lsde://scene/" + scene_id)
```

बाकी एक्शन [lsde:// लिंक](/hi/integration/deep-links) में हैं।

## संबंधित पेज {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
