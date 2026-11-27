---
title: "Resúmenes"
description: "Versión corta de un texto o de una escena, escrita por el LLM activo y marcada como obsoleta cuando el texto cambia."
outline: [2, 3]
verified: "2.9.1"
---

# Resúmenes

El resumen es la versión corta de un texto largo, guardada en la propiedad <Ui i18n="metaField.summary" en="Summary">Resumen</Ui>. El LLM activo lo escribe con un clic, sin pasar por los cambios pendientes; también se corrige a mano.

## En el editor {#editor}

<DocShot id="key-summary/editor" alt="Bloque del editor con su resumen bajo la cabecera" />

<ShotLegend for="key-summary/editor">

1. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">Resumir este texto en las propiedades de la clave</Ui>, y luego <Ui i18n="panel.dialogEditor.summaryRedo" en="Redo the summary">Rehacer el resumen</Ui>.
2. El resumen, bajo la cabecera del bloque.

</ShotLegend>

El botón no aparece con menos de 30 caracteres de texto, ni sin un LLM disponible.

| Botón | Estado |
|---|---|
| Barras animadas | El resumen está en curso. |
| Atenuado | El resumen corresponde al texto actual. |
| Ámbar, triángulo | El texto ha cambiado desde el resumen. Un clic lo rehace. |
| Rojo | La última petición ha fallado; no se ha escrito nada. |

## Carpeta {#folder}

<DocShot id="key-summary/folder" alt="Campo Resumen de una carpeta en el panel Propiedades, en edición" />

<ShotLegend for="key-summary/folder">

1. <Ui i18n="panel.properties.summaryRun" en="Summarise">Resumir</Ui>: el LLM activo resume la clave o la carpeta.
2. <Ui i18n="panel.properties.summaryClear" en="Clear the summary">Borrar el resumen</Ui>.

</ShotLegend>

En una carpeta, el LLM recibe los textos de toda su descendencia, en el orden del árbol. Así se obtiene el resumen de una escena.

## Reglas {#source}

- Solo se envía al LLM el texto del idioma principal.
- El resumen tiene como máximo el 30 % de las palabras del texto, y como mínimo 8 palabras.
- Una respuesta vacía o idéntica al texto se rechaza.
- Un resumen solo queda obsoleto si el texto cambia de sentido: mayúsculas, puntuación y espacios no cuentan.
- Un resumen escrito a mano o por un agente MCP se considera actualizado.
- Una [tarea personalizada](/es/ai/llm-tasks) puede recibir el resumen como contexto.
- La franja se oculta en los ajustes de la aplicación: <Ui i18n="appSettings.summariesInBlocks" en="Summaries under block headers">Resúmenes bajo la cabecera de los bloques</Ui>.

## Páginas relacionadas {#related}

<PageCards pages="writing/properties writing/dialog-editor ai/llm-providers ai/llm-tasks settings/app-settings" />
