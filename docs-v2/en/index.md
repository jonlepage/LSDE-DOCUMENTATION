---
layout: home

title: "LSDE — Official LS-Dialog Editor documentation"
# The title already carries the product name: the site suffix would repeat it in the tab
# and in search results.
titleTemplate: false
description: "Write, translate and voice all of a game's text in a single piece of software: step-by-step guides and a reference for every LSDE 2 screen."

hero:
  name: "LSDE"
  text: "The dialogue editor that composes and translates faithfully"
  tagline: "Your market does not stop at your language. LSDE composes your scenes, translates them, generates the voices and detects inconsistencies. You stay in control of your project."
  image:
    src: /brand/lsde-hero.webp
    alt: "LS-Dialog Editor"
  actions:
    - theme: brand
      text: "Get started"
      link: /en/getting-started/introduction
    - theme: alt
      text: "Download LSDE"
      link: https://lepasoft.com/en/software/ls-dialog-editor#download

features:
  - icon:
      src: /icons/rendering.svg
    title: "Writing"
    details: "The game's keys in a tree, and each line written in all its languages side by side."
    link: /en/writing/keys-tree
  - icon:
      src: /icons/blueprint.svg
    title: "Scenes"
    details: "Dialogue, choice, condition and action blocks connected on a canvas, then replayed as in the game."
    link: /en/scenes/blueprints
  - icon:
      src: /icons/translation.svg
    title: "Translation"
    details: "Each LLM proposal is reviewed before it enters the project, and an approved translation can no longer be changed by accident."
    link: /en/translation/translate-with-llm
  - icon:
      src: /icons/importexport.svg
    title: "Import and export"
    details: "LSDE reads and rewrites the game's translation files: i18next, Unity, Godot, CSV and others."
    link: /en/translation/localization
  - icon:
      src: /icons/diagnostic.svg
    title: "Cross-language inconsistencies"
    details: "A translation that has lost a token or a tag is flagged before it goes into the game."
    link: /en/translation/cross-language-checks
  - icon:
      src: /icons/codebase.svg
    title: "The game code"
    details: "The scanner finds where each key is used in the source code, which ones are missing and which ones are no longer used."
    link: /en/translation/code-scan
  - icon:
      src: /icons/voice.svg
    title: "Voices"
    details: "Generate or import the takes of each line, then sync the characters' mouths to their voice."
    link: /en/voice/voices
  - icon:
      src: /icons/agents.svg
    title: "LLMs and agents"
    details: "Bring your own LLM key, or let an agent such as Claude or Cursor work in the open project."
    link: /en/ai/llm-providers
  - icon:
      src: /icons/runtime.svg
    title: "Integration"
    details: "The LSDEDE runtime plays the scenes in the game, and an lsde:// link opens LSDE on the right scene from the engine."
    link: /en/integration/runtime
---
