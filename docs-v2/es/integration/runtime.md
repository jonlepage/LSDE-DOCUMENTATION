---
title: "Runtime LSDEDE"
description: "Motor de ejecución de las escenas exportadas, en TypeScript, C#, C++ o GDScript."
outline: [2, 3]
verified: "2.9.1"
---

# Runtime LSDEDE

LSDEDE carga el JSON `lsde-blueprints` y recorre el grafo de las escenas en el juego. El juego muestra; el runtime le dice qué mostrar mediante funciones de callback. Existe en TypeScript, C#, C++ y GDScript, sin dependencias.

## Entradas {#input}

| Archivo | Origen |
|---|---|
| Las escenas en JSON | [Exportación de escenas](/es/scenes/graph-export) |
| La interfaz tipada | Una opción del exportador |
| Los textos por idioma | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">Escribir los textos aparte</Ui> |

Las condiciones y las acciones llaman a funciones que el juego proporciona al runtime.

## Funciones {#roles}

| | Función |
|---|---|
| LSDE | Escribe el grafo y lo reproduce sin el juego ([Lector de escenas](/es/scenes/blueprint-reader)) |
| Runtime | Recorre el mismo grafo en el juego, con los valores reales |
| Juego | Muestra el cuadro de diálogo, las opciones, el retrato y la voz |

## Recursos {#resources}

- [Documentación del runtime](https://jonlepage.github.io/LS-Dialog-Editor-Engine/)
- [Guía completa para un LLM](https://jonlepage.github.io/LS-Dialog-Editor-Engine/llm-full-guide.txt)
- [Demo en TypeScript](https://jonlepage.github.io/LSDEDE-DEMO-TS/)
- [Demo en Unity](https://jonlepage.github.io/LSDEDE-runtime/)

## Páginas relacionadas {#related}

<PageCards pages="scenes/graph-export scenes/blueprints scenes/blueprint-reader integration/unity integration/godot" />
