---
layout: home

title: "LSDE — التوثيق الرسمي لـ LS-Dialog Editor"
# Le titre porte déjà le nom du produit : le suffixe du site ferait doublon dans l'onglet
# et dans les résultats de recherche.
titleTemplate: false
description: "كتابة كل نصوص اللعبة وترجمتها ودبلجتها في برنامج واحد: أدلة خطوة بخطوة ومرجع لكل شاشة في LSDE 2."

hero:
  name: "LSDE"
  text: "محرر الحوارات الذي يكتب ويترجم دون تحريف"
  tagline: "سوقك لا يتوقف عند لغتك. يركّب LSDE مشاهدك، ويترجمها، ويولّد الأصوات، ويرصد حالات عدم الاتساق. ويبقى مشروعك تحت سيطرتك."
  image:
    src: /brand/lsde-hero.webp
    alt: "LS-Dialog Editor"
  actions:
    - theme: brand
      text: "ابدأ"
      link: /ar/getting-started/introduction
    - theme: alt
      text: "نزّل LSDE"
      link: https://lepasoft.com/en/software/ls-dialog-editor#download

features:
  - icon:
      src: /icons/rendering.svg
    title: "الكتابة"
    details: "مفاتيح اللعبة في شجرة، وكل سطر حوار مكتوب بكل لغاته جنبًا إلى جنب."
    link: /ar/writing/keys-tree
  - icon:
      src: /icons/blueprint.svg
    title: "المشاهد"
    details: "كتل حوار واختيار وشرط وإجراء موصولة على لوحة، ثم يُعاد تشغيلها كما في اللعبة."
    link: /ar/scenes/blueprints
  - icon:
      src: /icons/translation.svg
    title: "الترجمة"
    details: "كل اقتراح من LLM يُراجع قبل أن يدخل المشروع، والترجمة المعتمدة لا تُعدَّل عن طريق الخطأ."
    link: /ar/translation/translate-with-llm
  - icon:
      src: /icons/importexport.svg
    title: "الاستيراد والتصدير"
    details: "يقرأ LSDE ملفات ترجمة اللعبة ويعيد كتابتها: i18next، وUnity، وGodot، وCSV وغيرها."
    link: /ar/translation/localization
  - icon:
      src: /icons/diagnostic.svg
    title: "عدم الاتساق بين اللغات"
    details: "يُنبَّه إلى الترجمة التي فقدت رمزًا أو وسمًا قبل أن تصل إلى اللعبة."
    link: /ar/translation/cross-language-checks
  - icon:
      src: /icons/codebase.svg
    title: "كود اللعبة"
    details: "يجد الماسح أين يُستخدم كل مفتاح في الكود المصدري، وأيها ناقص، وأيها لم يعد مستخدمًا."
    link: /ar/translation/code-scan
  - icon:
      src: /icons/voice.svg
    title: "الأصوات"
    details: "توليد تسجيلات كل سطر حوار أو استيرادها، ثم مزامنة أفواه الشخصيات مع أصواتها."
    link: /ar/voice/voices
  - icon:
      src: /icons/agents.svg
    title: "LLM والوكلاء"
    details: "استخدم مفتاح LLM الخاص بك، أو دع وكيلًا مثل Claude أو Cursor يعمل في المشروع المفتوح."
    link: /ar/ai/llm-providers
  - icon:
      src: /icons/runtime.svg
    title: "التكامل"
    details: "يشغّل LSDEDE runtime المشاهد داخل اللعبة، ويفتح رابط lsde:// برنامج LSDE على المشهد الصحيح من المحرك."
    link: /ar/integration/runtime
---
