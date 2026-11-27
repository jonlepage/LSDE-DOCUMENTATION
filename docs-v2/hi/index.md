---
layout: home

title: "LSDE — LS-Dialog Editor का आधिकारिक डॉक्यूमेंटेशन"
# Le titre porte déjà le nom du produit : le suffixe du site ferait doublon dans l'onglet
# et dans les résultats de recherche.
titleTemplate: false
description: "गेम का पूरा टेक्स्ट एक ही सॉफ़्टवेयर में लिखें, अनुवाद करें और डब करें: LSDE 2 की हर स्क्रीन के लिए स्टेप-बाय-स्टेप गाइड और रेफ़रेंस।"

hero:
  name: "LSDE"
  text: "डायलॉग एडिटर जो अर्थ बिगाड़े बिना लिखता और अनुवाद करता है"
  tagline: "आपका बाज़ार आपकी भाषा पर नहीं रुकता। LSDE आपके दृश्य बनाता है, उनका अनुवाद करता है, आवाज़ें जनरेट करता है और असंगतियाँ पकड़ता है। प्रोजेक्ट पर नियंत्रण आपका रहता है।"
  image:
    src: /brand/lsde-hero.webp
    alt: "LS-Dialog Editor"
  actions:
    - theme: brand
      text: "शुरू करें"
      link: /hi/getting-started/introduction
    - theme: alt
      text: "LSDE डाउनलोड करें"
      link: https://lepasoft.com/en/software/ls-dialog-editor#download

features:
  - icon:
      src: /icons/rendering.svg
    title: "लेखन"
    details: "गेम की keys एक ट्री में, और हर लाइन अपनी सभी भाषाओं में साथ-साथ लिखी हुई।"
    link: /hi/writing/keys-tree
  - icon:
      src: /icons/blueprint.svg
    title: "दृश्य"
    details: "डायलॉग, विकल्प, कंडीशन और एक्शन के ब्लॉक एक कैनवस पर जुड़े हुए, फिर गेम की तरह दोबारा चलाए गए।"
    link: /hi/scenes/blueprints
  - icon:
      src: /icons/translation.svg
    title: "अनुवाद"
    details: "LLM का हर प्रस्ताव प्रोजेक्ट में आने से पहले जाँचा जाता है, और अप्रूव किया गया अनुवाद गलती से नहीं बदलता।"
    link: /hi/translation/translate-with-llm
  - icon:
      src: /icons/importexport.svg
    title: "इम्पोर्ट और एक्सपोर्ट"
    details: "LSDE गेम की अनुवाद फ़ाइलें पढ़ता और दोबारा लिखता है: i18next, Unity, Godot, CSV और अन्य।"
    link: /hi/translation/localization
  - icon:
      src: /icons/diagnostic.svg
    title: "भाषाओं के बीच असंगतियाँ"
    details: "जिस अनुवाद ने कोई टोकन या टैग खो दिया, वह गेम में जाने से पहले चिह्नित होता है।"
    link: /hi/translation/cross-language-checks
  - icon:
      src: /icons/codebase.svg
    title: "गेम का कोड"
    details: "स्कैनर बताता है कि हर key सोर्स कोड में कहाँ इस्तेमाल होती है, कौन-सी गायब हैं और कौन-सी अब काम में नहीं।"
    link: /hi/translation/code-scan
  - icon:
      src: /icons/voice.svg
    title: "आवाज़"
    details: "हर लाइन के टेक जनरेट या इम्पोर्ट करें, फिर किरदारों के मुँह उनकी आवाज़ से मिलाएँ।"
    link: /hi/voice/voices
  - icon:
      src: /icons/agents.svg
    title: "LLM और एजेंट"
    details: "अपनी LLM key लाएँ, या Claude या Cursor जैसे एजेंट को खुले प्रोजेक्ट में काम करने दें।"
    link: /hi/ai/llm-providers
  - icon:
      src: /icons/runtime.svg
    title: "इंटीग्रेशन"
    details: "LSDEDE रनटाइम दृश्यों को गेम में चलाता है, और lsde:// लिंक इंजन से LSDE को सही दृश्य पर खोलता है।"
    link: /hi/integration/runtime
---
