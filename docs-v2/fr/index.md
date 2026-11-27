---
layout: home

title: "LSDE — Documentation officielle LS-Dialog Editor"
# Le titre porte déjà le nom du produit : le suffixe du site ferait doublon dans l'onglet
# et dans les résultats de recherche.
titleTemplate: false
description: "Écrire, traduire et doubler tout le texte d'un jeu dans un seul logiciel : guides pas à pas et référence de chaque écran de LSDE 2."

hero:
  name: "LSDE"
  text: "L’éditeur de dialogues qui compose et traduit sans trahir"
  tagline: "Votre marché ne s’arrête pas à votre langue. LSDE compose vos scènes, les traduit, génère les voix et détecte les incohérences. Vous gardez la main sur votre projet."
  image:
    src: /brand/lsde-hero.webp
    alt: "LS-Dialog Editor"
  actions:
    - theme: brand
      text: "Commencer"
      link: /fr/getting-started/introduction
    - theme: alt
      text: "Télécharger LSDE"
      link: https://lepasoft.com/fr/software/ls-dialog-editor#download

features:
  - icon:
      src: /icons/rendering.svg
    title: "Écrire"
    details: "Les clés du jeu dans un arbre, et chaque réplique écrite dans toutes ses langues côte à côte."
    link: /fr/writing/keys-tree
  - icon:
      src: /icons/blueprint.svg
    title: "Scènes"
    details: "Des blocs de dialogue, de choix, de condition et d’action reliés sur un canevas, puis rejoués comme dans le jeu."
    link: /fr/scenes/blueprints
  - icon:
      src: /icons/translation.svg
    title: "Traduire"
    details: "Chaque proposition d’un LLM se relit avant d’entrer dans le projet, et une traduction approuvée ne se modifie plus par accident."
    link: /fr/translation/translate-with-llm
  - icon:
      src: /icons/importexport.svg
    title: "Importer et exporter"
    details: "LSDE lit et réécrit les fichiers de traduction du jeu : i18next, Unity, Godot, CSV et d’autres."
    link: /fr/translation/localization
  - icon:
      src: /icons/diagnostic.svg
    title: "Incohérences entre langues"
    details: "Une traduction qui a perdu un jeton ou une balise est signalée avant de partir dans le jeu."
    link: /fr/translation/cross-language-checks
  - icon:
      src: /icons/codebase.svg
    title: "Le code du jeu"
    details: "Le scanner retrouve où chaque clé sert dans le code source, lesquelles manquent et lesquelles ne servent plus."
    link: /fr/translation/code-scan
  - icon:
      src: /icons/voice.svg
    title: "Voix"
    details: "Générer ou importer les prises de chaque réplique, puis caler les bouches des personnages sur leur voix."
    link: /fr/voice/voices
  - icon:
      src: /icons/agents.svg
    title: "LLM et agents"
    details: "Apportez votre propre clé de LLM, ou laissez un agent comme Claude ou Cursor travailler dans le projet ouvert."
    link: /fr/ai/llm-providers
  - icon:
      src: /icons/runtime.svg
    title: "Intégration"
    details: "Le runtime LSDEDE joue les scènes dans le jeu, et un lien lsde:// ouvre LSDE sur la bonne scène depuis le moteur."
    link: /fr/integration/runtime
---
