---
title: "Cambios pendientes"
description: "Aceptar o rechazar las propuestas de los LLM, de los reemplazos y de los agentes MCP, una por una o en bloque."
outline: [2, 3]
verified: "2.9.1"
---

# Cambios pendientes

Una respuesta de un LLM, un reemplazo o una escritura de un agente MCP no se escribe directamente. Se convierte en una propuesta en su fila, bloqueada hasta la decisión.

## En la fila {#row}

<DocShot id="pending-changes/row" alt="Propuesta en la fila japonesa: texto de partida, texto propuesto, botones Rechazar y Aceptar" />

<ShotLegend for="pending-changes/row">

1. <Ui i18n="common.refuse" en="Refuse">Rechazar</Ui>: la fila conserva su texto.
2. <Ui i18n="common.accept" en="Accept">Aceptar</Ui>: el texto propuesto se escribe en el proyecto.

</ShotLegend>

A la izquierda, el texto de partida; en una fila vacía, el del idioma de origen. A la derecha, la propuesta, palabra por palabra. Un clic en un cambio lo descarta antes de aceptar el resto.

## Pie de ventana {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="pending-changes/footer" alt="Contador de los cambios pendientes en el pie de ventana" />
</template>

<ShotLegend for="pending-changes/footer">

1. Valida todos los cambios pendientes, tal cual.
2. Rechaza todos los cambios pendientes, tras una confirmación.
3. El número de cambios listos sobre el total.

</ShotLegend>

</SideBySide>

- Validar en bloque escribe cada propuesta entera, incluso los cambios descartados a mano.
- La ✕ cancela primero las tareas sin terminar: <Ui i18n="status.tasksCancelUnfinished" en="Cancel the 3 running or failed task(s)">Cancelar las 3 tarea(s) en curso o con fallo</Ui>.
- Un segundo clic en la ✕ rechaza lo que ha vuelto.
- Una propuesta cuyo texto de partida ha cambiado mientras tanto no se escribe con la validación en bloque.
- La [generación de escenas](/es/scenes/sequence-generation) tiene su propio circuito, en el lienzo.

## Páginas relacionadas {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/translate-with-llm ai/llm-tasks ai/mcp" />
