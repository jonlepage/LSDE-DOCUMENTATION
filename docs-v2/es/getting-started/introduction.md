---
title: "Introducción"
description: "LSDE: editor de escritorio para las claves de traducción, los diálogos, las escenas y el doblaje de un juego."
outline: [2, 3]
verified: "2.9.1"
---

# Introducción

LSDE es un editor de escritorio para el texto de un juego: claves de traducción, diálogos, escenas ramificadas y doblaje. Lee y escribe los archivos que usa el motor del juego.

- Un proyecto cabe en un solo archivo `.lsde`, que se puede versionar.
- Los LLM funcionan con tus propias claves de API.
- LSDE funciona en Windows.

<DocShot id="blueprints/scene" alt="Una escena en el lienzo: una réplica, un bloque de opción con dos opciones, dos respuestas y una nota" />

## Funciones {#scope}

| Función | Páginas |
|---|---|
| Claves y réplicas | [Árbol de claves](/es/writing/keys-tree), [Editor de diálogo](/es/writing/dialog-editor) |
| Personajes, objetos, lugares | [Fichas](/es/writing/variables) |
| Plurales, géneros, variantes | [Contextos](/es/writing/contexts) |
| Escenas ramificadas | [Blueprints](/es/scenes/blueprints), [Lector de escenas](/es/scenes/blueprint-reader) |
| Archivos del juego | [Localización](/es/translation/localization), [Exportación de escenas](/es/scenes/graph-export) |
| Traducción y validación | [Traducción con LLM](/es/translation/translate-with-llm), [Aprobación](/es/translation/translation-status) |
| Doblaje | [Doblaje](/es/voice/voices), [Sincronización labial](/es/voice/lipsync) |
| Control por un agente | [MCP](/es/ai/mcp) |

## Para empezar {#next}

<PageCards pages="getting-started/installation getting-started/first-project getting-started/workspace writing/keys-tree" />
