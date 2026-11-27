---
layout: home

title: "LSDE — Oficjalna dokumentacja LS-Dialog Editor"
# Tytuł zawiera już nazwę produktu: przyrostek witryny powtórzyłby ją w karcie
# i w wynikach wyszukiwania.
titleTemplate: false
description: "Pisanie, tłumaczenie i dubbing wszystkich tekstów gry w jednym programie: przewodniki krok po kroku i opis każdego ekranu LSDE 2."

hero:
  name: "LSDE"
  text: "Edytor dialogów, który tworzy i tłumaczy bez przekłamań"
  tagline: "Twój rynek nie kończy się na twoim języku. LSDE układa sceny, tłumaczy je, generuje głosy i wykrywa niespójności. Kontrolę nad projektem zachowujesz ty."
  image:
    src: /brand/lsde-hero.webp
    alt: "LS-Dialog Editor"
  actions:
    - theme: brand
      text: "Zacznij"
      link: /pl/getting-started/introduction
    - theme: alt
      text: "Pobierz LSDE"
      link: https://lepasoft.com/pl/software/ls-dialog-editor#download

features:
  - icon:
      src: /icons/rendering.svg
    title: "Pisanie"
    details: "Klucze gry w drzewie, a każda kwestia napisana we wszystkich językach, obok siebie."
    link: /pl/writing/keys-tree
  - icon:
      src: /icons/blueprint.svg
    title: "Sceny"
    details: "Bloki dialogu, wyboru, warunku i akcji połączone na kanwie, a potem odtwarzane jak w grze."
    link: /pl/scenes/blueprints
  - icon:
      src: /icons/translation.svg
    title: "Tłumaczenie"
    details: "Każdą propozycję LLM przegląda się przed trafieniem do projektu, a zatwierdzone tłumaczenie nie zmieni się już przypadkiem."
    link: /pl/translation/translate-with-llm
  - icon:
      src: /icons/importexport.svg
    title: "Import i eksport"
    details: "LSDE odczytuje i zapisuje pliki tłumaczeń gry: i18next, Unity, Godot, CSV i inne."
    link: /pl/translation/localization
  - icon:
      src: /icons/diagnostic.svg
    title: "Niespójności między językami"
    details: "Tłumaczenie, które zgubiło token lub znacznik, jest sygnalizowane, zanim trafi do gry."
    link: /pl/translation/cross-language-checks
  - icon:
      src: /icons/codebase.svg
    title: "Kod gry"
    details: "Skaner odnajduje, gdzie w kodzie źródłowym używany jest każdy klucz, których brakuje i których już się nie używa."
    link: /pl/translation/code-scan
  - icon:
      src: /icons/voice.svg
    title: "Głosy"
    details: "Generowanie lub import ujęć każdej kwestii, a potem dopasowanie ruchu ust postaci do ich głosu."
    link: /pl/voice/voices
  - icon:
      src: /icons/agents.svg
    title: "LLM i agenci"
    details: "Użyj własnego klucza LLM albo pozwól agentowi, takiemu jak Claude czy Cursor, pracować w otwartym projekcie."
    link: /pl/ai/llm-providers
  - icon:
      src: /icons/runtime.svg
    title: "Integracja"
    details: "Runtime LSDEDE odtwarza sceny w grze, a link lsde:// otwiera LSDE na właściwej scenie prosto z silnika."
    link: /pl/integration/runtime
---
