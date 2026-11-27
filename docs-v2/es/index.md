---
layout: home

title: "LSDE — Documentación oficial de LS-Dialog Editor"
# El título ya lleva el nombre del producto: el sufijo del sitio lo repetiría en la pestaña
# y en los resultados de búsqueda.
titleTemplate: false
description: "Escribe, traduce y dobla todo el texto de un juego en un solo software: guías paso a paso y referencia de cada pantalla de LSDE 2."

hero:
  name: "LSDE"
  text: "El editor de diálogos que compone y traduce sin traicionar"
  tagline: "Tu mercado no termina en tu idioma. LSDE compone tus escenas, las traduce, genera las voces y detecta las incoherencias. Tú mantienes el control de tu proyecto."
  image:
    src: /brand/lsde-hero.webp
    alt: "LS-Dialog Editor"
  actions:
    - theme: brand
      text: "Empezar"
      link: /es/getting-started/introduction
    - theme: alt
      text: "Descargar LSDE"
      link: https://lepasoft.com/es/software/ls-dialog-editor#download

features:
  - icon:
      src: /icons/rendering.svg
    title: "Escribir"
    details: "Las claves del juego en un árbol, y cada réplica escrita en todos sus idiomas, uno junto a otro."
    link: /es/writing/keys-tree
  - icon:
      src: /icons/blueprint.svg
    title: "Escenas"
    details: "Bloques de diálogo, de opción, de condición y de acción unidos en un lienzo, y luego reproducidos como en el juego."
    link: /es/scenes/blueprints
  - icon:
      src: /icons/translation.svg
    title: "Traducir"
    details: "Cada propuesta de un LLM se revisa antes de entrar en el proyecto, y una traducción aprobada ya no se modifica por accidente."
    link: /es/translation/translate-with-llm
  - icon:
      src: /icons/importexport.svg
    title: "Importar y exportar"
    details: "LSDE lee y reescribe los archivos de traducción del juego: i18next, Unity, Godot, CSV y otros."
    link: /es/translation/localization
  - icon:
      src: /icons/diagnostic.svg
    title: "Incoherencias entre idiomas"
    details: "Una traducción que ha perdido un token o una etiqueta se señala antes de llegar al juego."
    link: /es/translation/cross-language-checks
  - icon:
      src: /icons/codebase.svg
    title: "El código del juego"
    details: "El escáner encuentra dónde se usa cada clave en el código fuente, cuáles faltan y cuáles ya no se usan."
    link: /es/translation/code-scan
  - icon:
      src: /icons/voice.svg
    title: "Voces"
    details: "Genera o importa las tomas de cada réplica, y luego ajusta las bocas de los personajes a su voz."
    link: /es/voice/voices
  - icon:
      src: /icons/agents.svg
    title: "LLM y agentes"
    details: "Usa tu propia clave de LLM, o deja que un agente como Claude o Cursor trabaje en el proyecto abierto."
    link: /es/ai/llm-providers
  - icon:
      src: /icons/runtime.svg
    title: "Integración"
    details: "El runtime LSDEDE reproduce las escenas en el juego, y un enlace lsde:// abre LSDE en la escena correcta desde el motor."
    link: /es/integration/runtime
---
