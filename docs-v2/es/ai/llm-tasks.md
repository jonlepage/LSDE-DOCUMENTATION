---
title: "Tareas de LLM"
description: "Tareas incluidas, mensaje del sistema, tareas personalizadas de un proyecto y contextos adjuntos."
outline: [2, 3]
verified: "2.9.1"
---

# Tareas de LLM

Una tarea es una instrucción enviada al LLM con un texto del juego; la respuesta vuelve como propuesta. El texto que se muestra en pantalla es exactamente el que se envía.

## Tareas incluidas {#built-in}

| Tarea | Efecto |
|---|---|
| <Ui i18n="task.translate" en="Translate">Traducir</Ui> | Escribe el idioma de la línea a partir del idioma de referencia |
| <Ui i18n="task.correct" en="Correct">Corregir</Ui> | Corrige la ortografía, la gramática y la puntuación |
| <Ui i18n="task.rewrite" en="Rewrite">Reescribir</Ui> | Conserva el sentido, cambia la formulación |
| <Ui i18n="task.lengthen" en="Lengthen">Alargar</Ui> · <Ui i18n="task.shorten" en="Shorten">Acortar</Ui> | Desarrolla o condensa el texto, en una proporción a elegir |
| <Ui i18n="task.continue" en="Continue">Continuar</Ui> | Retoma el texto existente y lo prolonga |
| <Ui i18n="task.fill" en="Fill in">Rellenar</Ui> | Escribe el texto que designa la ruta de la clave |
| <Ui i18n="task.compose" en="Compose">Redactar</Ui> | Escribe el texto a partir de lo que contiene el proyecto |
| <Ui i18n="task.annotate" en="Annotate">Anotar</Ui> | Escribe la nota de la réplica, donde no la hay |

Dos tareas tienen su propio botón: los [resúmenes](/es/writing/key-summary) y <Ui i18n="task.improveSpeech" en="Improve for TTS">Mejorar para TTS</Ui> ([Doblaje](/es/voice/voices)).

## Ajustes {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">Ajustes globales</Ui> → <Ui i18n="common.aiTasks" en="AI tasks">Tareas de IA</Ui>. Estos ajustes sirven para todos los proyectos.

<DocShot id="llm-tasks/built-in" alt="Pantalla Tareas de IA: mensaje del sistema, lista de las tareas, instrucción de Traducir desplegada" />

<ShotLegend for="llm-tasks/built-in">

1. <Ui i18n="panel.appSettings.rulesTitle" en="System message">Mensaje del sistema</Ui>: las reglas enviadas con cada tarea.
2. La instrucción de la tarea, modificable, con su número de palabras y de tokens.
3. <Ui i18n="panel.appSettings.taskCopyRequest" en="Copy request">Copiar la petición</Ui> copia la llamada completa, mensaje del sistema incluido.
4. <Ui i18n="common.reset" en="Reset">Restablecer</Ui> recupera la instrucción incluida. Un triángulo marca una instrucción modificada.
5. <Ui i18n="panel.appSettings.taskEnabled" en="Offer this task">Proponer esta tarea</Ui>: sin marcar, la tarea sale de los menús.

</ShotLegend>

Las instrucciones incluidas están en francés; el modelo responde en el idioma de la línea.

## Tareas personalizadas {#custom}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ajustes del proyecto</Ui> → <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">Tareas personalizadas</Ui> → <Ui i18n="common.aiTask" en="AI task">Tarea de IA</Ui>. Se guardan en el `.lsde`.

<DocShot id="llm-tasks/custom" alt="Una tarea personalizada: nombre, descripción, instrucción con sus tokens, contextos adjuntos" />

<ShotLegend for="llm-tasks/custom">

1. El nombre mostrado en el menú, y la casilla que activa la tarea.
2. <Ui i18n="panel.projectSettings.customTaskRowNote" en="What it does">Qué hace</Ui>: el tooltip de la tarea en el menú.
3. <Ui i18n="panel.projectSettings.customTaskRowInstruction" en="Instruction">Instrucción</Ui>, con sus tokens: `$key`, `$speaker`, `$sourceLang`, `$targetLang`, `$project`, `$note`.
4. <Ui i18n="panel.projectSettings.customTaskRowContext" en="Attached context">Contextos adjuntos</Ui>: lo que se envía con el texto, y la estimación de tokens.

</ShotLegend>

| Contexto | Peso |
|---|---|
| <Ui i18n="customTask.contextKeyPath" en="The key path">La ruta de la clave</Ui>, <Ui i18n="customTask.contextMarkers" en="The text markers">Los marcadores del texto</Ui> | ligero |
| <Ui i18n="customTask.contextKeyProperties" en="The key properties">Las propiedades de la clave</Ui>, <Ui i18n="customTask.contextSpeakerCard" en="The speaker's card">La ficha de quien habla</Ui>, <Ui i18n="customTask.contextKeySummary" en="The key summary">El resumen de la clave</Ui> | medio |
| <Ui i18n="customTask.contextOtherLocales" en="The other languages">Los demás idiomas</Ui>, <Ui i18n="customTask.contextSiblingTexts" en="The neighbouring texts">Los textos vecinos</Ui> | pesado |
| <Ui i18n="customTask.contextProjectKeyPaths" en="The project key paths">Las rutas del proyecto</Ui>, <Ui i18n="customTask.contextAllCards" en="Every card">Todas las fichas</Ui> | muy pesado |

- Un contexto que el proyecto no puede proporcionar (sin personaje, sin resumen) se omite.
- Una tarea sin nombre o sin instrucción no aparece en ningún menú; un triángulo lo señala en su tarjeta.

## Páginas relacionadas {#related}

<PageCards pages="translation/translate-with-llm translation/pending-changes ai/llm-providers writing/key-summary voice/voices" />
