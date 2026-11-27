---
layout: home

title: "LSDE — официальная документация LS-Dialog Editor"
# Le titre porte déjà le nom du produit : le suffixe du site ferait doublon dans l'onglet
# et dans les résultats de recherche.
titleTemplate: false
description: "Писать, переводить и озвучивать весь текст игры в одной программе: пошаговые руководства и справка по каждому экрану LSDE 2."

hero:
  name: "LSDE"
  text: "Редактор диалогов, который пишет и переводит без искажений"
  tagline: "Ваш рынок не ограничен вашим языком. LSDE собирает сцены, переводит их, генерирует голоса и находит несоответствия. Проект остаётся под вашим контролем."
  image:
    src: /brand/lsde-hero.webp
    alt: "LS-Dialog Editor"
  actions:
    - theme: brand
      text: "Начать"
      link: /ru/getting-started/introduction
    - theme: alt
      text: "Скачать LSDE"
      link: https://lepasoft.com/ru/software/ls-dialog-editor#download

features:
  - icon:
      src: /icons/rendering.svg
    title: "Тексты"
    details: "Ключи игры в дереве, и каждая реплика на всех языках рядом."
    link: /ru/writing/keys-tree
  - icon:
      src: /icons/blueprint.svg
    title: "Сцены"
    details: "Блоки диалога, выбора, условия и действия, связанные на холсте и воспроизводимые как в игре."
    link: /ru/scenes/blueprints
  - icon:
      src: /icons/translation.svg
    title: "Перевод"
    details: "Каждое предложение LLM проверяется до попадания в проект, а утверждённый перевод нельзя изменить случайно."
    link: /ru/translation/translate-with-llm
  - icon:
      src: /icons/importexport.svg
    title: "Импорт и экспорт"
    details: "LSDE читает и перезаписывает файлы перевода игры: i18next, Unity, Godot, CSV и другие."
    link: /ru/translation/localization
  - icon:
      src: /icons/diagnostic.svg
    title: "Несоответствия между языками"
    details: "Перевод, потерявший токен или тег, отмечается до того, как попадёт в игру."
    link: /ru/translation/cross-language-checks
  - icon:
      src: /icons/codebase.svg
    title: "Код игры"
    details: "Сканер находит, где каждый ключ используется в исходном коде, каких ключей не хватает и какие больше не нужны."
    link: /ru/translation/code-scan
  - icon:
      src: /icons/voice.svg
    title: "Голоса"
    details: "Генерируйте или импортируйте дубли каждой реплики, затем подстраивайте рты персонажей под их голос."
    link: /ru/voice/voices
  - icon:
      src: /icons/agents.svg
    title: "LLM и агенты"
    details: "Используйте собственный ключ LLM или дайте агенту вроде Claude или Cursor работать в открытом проекте."
    link: /ru/ai/llm-providers
  - icon:
      src: /icons/runtime.svg
    title: "Интеграция"
    details: "Runtime LSDEDE воспроизводит сцены в игре, а ссылка lsde:// открывает LSDE на нужной сцене прямо из движка."
    link: /ru/integration/runtime
---
