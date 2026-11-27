---
title: "Asistencia"
description: "Preguntas sobre LSDE a un LLM que lee la documentación integrada: capítulos, contexto del proyecto y modelo."
outline: [2, 3]
verified: "2.9.1"
---

# Asistencia

La Asistencia responde a las preguntas sobre el software a partir de la documentación integrada. Nunca modifica el proyecto. Se abre con <Ui i18n="common.help" en="Help">Ayuda</Ui> → <Ui i18n="panel.assistant.title" en="Assistant">Asistencia</Ui>.

## Inicio {#home}

<DocShot id="assistant/home" alt="Ventana de la Asistencia: sugerencias, conversaciones anteriores, campo de pregunta" />

<ShotLegend for="assistant/home">

1. <Ui i18n="assistant.suggestionsTitle" en="Start here">Para empezar</Ui>: preguntas listas para enviar.
2. <Ui i18n="assistant.addChapterLabel" en="Chapters">Capítulos</Ui> fija un capítulo para toda la conversación; <Ui i18n="assistant.addProjectContextLabel" en="Project">Proyecto</Ui> adjunta el contexto del proyecto.
3. El modelo que responde. Un clic lo cambia.
4. La estimación de los tokens que se enviarán.

</ShotLegend>

<kbd>Intro</kbd> envía la pregunta; <kbd>Mayús</kbd> + <kbd>Intro</kbd> pasa a la línea siguiente.

## Conversación {#conversation}

<DocShot id="assistant/conversation" alt="Una pregunta y su respuesta, con los capítulos adjuntos encima de la pregunta" />

<ShotLegend for="assistant/conversation">

1. Los capítulos adjuntos, elegidos según las palabras de la pregunta.
2. La respuesta.
3. Los tokens del intercambio.

</ShotLegend>

Cada pregunta se envía con el índice de la documentación, tres capítulos como máximo, y los capítulos fijados.

## Contexto del proyecto {#project}

Nada del proyecto se envía sin un clic en <Ui i18n="assistant.addProjectContextLabel" en="Project">Proyecto</Ui>.

| Contexto | Contenido |
|---|---|
| Nombres | El título, los idiomas, el árbol de claves, las fichas, los diccionarios y las escenas |
| Descripciones | El texto de referencia de las claves, sus campos, las notas y las instrucciones de las fichas |

Estos contextos se vuelven a enviar con cada pregunta de la conversación.

## Modelo {#responder}

| Opción | Efecto |
|---|---|
| <Ui i18n="assistant.responderAuto" en="Same as tasks">El de las tareas</Ui> | Sigue al proveedor seleccionado para el texto. Es el valor por defecto. |
| <Ui i18n="assistant.responderFreeOnly" en="Always the free service">Siempre el servicio gratuito</Ui> | Ninguna llamada de pago, incluso con una clave configurada. |
| Proveedor concreto | Las preguntas van a este modelo, las tareas a otro. |

Con el servicio gratuito, los tokens no se cuentan. Consulta [Proveedores de LLM](/es/ai/llm-providers#fallback).

## Explicar un mensaje {#explain}

En el [registro de eventos](/es/settings/event-log), <Ui i18n="eventLog.explain" en="Ask the assistant what this message means">Preguntar al asistente qué significa este mensaje</Ui> prepara una pregunta sobre ese mensaje en la Asistencia. No se envía nada sin ti.

## Páginas relacionadas {#related}

<PageCards pages="settings/event-log ai/llm-providers ai/mcp resources/faq getting-started/workspace" />
