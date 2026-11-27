---
title: "Editor de diálogo"
description: "Escribir y traducir una réplica en todos los idiomas: bloques, tokens, decoradores y herramientas."
outline: [2, 3]
verified: "2.9.1"
---

# Editor de diálogo

El editor muestra un bloque por clave seleccionada y una línea por idioma. Una carpeta seleccionada abre todas sus claves.

## El panel {#panel}

<DocShot id="dialog-editor/panel" alt="Editor de diálogo con dos bloques" />

<ShotLegend for="dialog-editor/panel">

1. El nivel de representación: <Ui i18n="panel.dialogEditor.renderDecorated" en="Full rendering">Representación completa</Ui>, <Ui i18n="panel.dialogEditor.renderTokens" en="Readable tokens, coloured decorators">Tokens legibles, decoradores coloreados</Ui>, <Ui i18n="panel.dialogEditor.renderPlain" en="Plain text, no decoration">Texto sin formato, sin decoración</Ui>.
2. Los filtros de contextos, que solo muestran las variantes de un grupo. Consulta [Contextos](/es/writing/contexts).
3. Los idiomas mostrados. Un clic muestra u oculta un idioma; un clic derecho muestra solo ese.
4. Un bloque: una clave y sus idiomas.

</ShotLegend>

## Un bloque {#block}

<DocShot id="dialog-editor/block" alt="Bloque de una clave y sus herramientas" />

<ShotLegend for="dialog-editor/block">

1. <Ui i18n="panel.dialogEditor.selectKey" en="Work on this key">Trabajar en esta clave</Ui>: selecciona esta clave en el árbol.
2. El [historial](/es/writing/text-history) del texto.
3. <Ui i18n="panel.dialogEditor.openMirror" en="Open this block in the block mirror">Abrir este bloque en el bloque espejo</Ui>: el bloque solo, en su propia ventana.
4. <Ui i18n="panel.dialogEditor.padlock" en="Keep this block on screen">Mantener este bloque en pantalla</Ui>: el bloque sigue visible cuando cambia la selección.
5. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">Resumir este texto en las propiedades de la clave</Ui>. Consulta [Resúmenes](/es/writing/key-summary).
6. <Ui i18n="panel.dialogEditor.tasks" en="AI tasks on this key">Tareas de IA en esta clave</Ui>. Consulta [Tareas de LLM](/es/ai/llm-tasks).
7. Una [nota](/es/writing/notes) colocada en la clave.
8. El código del idioma. Su tooltip da la fecha de la última modificación.
9. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">Marcar esta traducción como validada</Ui>: la línea pasa a solo lectura. Consulta [Aprobación](/es/translation/translation-status).

</ShotLegend>

## Tokens y decoradores {#tokens}

| Elemento | Función |
|---|---|
| Token | La parte variable de una réplica, como `{{count}}`. No se rompe al corregir la frase. |
| Decorador | Un patrón propio del proyecto, como una etiqueta del motor, definido en los [ajustes del proyecto](/es/settings/project-settings). |

<Ui i18n="panel.dialogEditor.renderPlain">Texto sin formato, sin decoración</Ui> muestra el texto exacto que recibirá el juego.

## Clic derecho en un texto {#text-menu}

<SideBySide media="right" width="320px">
<template #media>
<DocShot id="dialog-editor/text-menu" alt="Menú del clic derecho en un texto" />
</template>

<ShotLegend for="dialog-editor/text-menu">

1. <Ui i18n="panel.notes.addNote" en="Add a note">Añadir una nota</Ui> en la clave, con el fragmento seleccionado como cita.
2. <Ui i18n="common.aiTasks" en="AI tasks">Tareas de IA</Ui>: traducir, corregir o reescribir el texto. Consulta [Tareas de LLM](/es/ai/llm-tasks).

</ShotLegend>
</SideBySide>

## Antes y después {#diff}

Una propuesta (tarea de LLM, agente MCP, reemplazo) se muestra palabra por palabra en su línea. Se acepta o se rechaza un fragmento, o la línea entera. Consulta [Cambios pendientes](/es/translation/pending-changes).

## Páginas relacionadas {#related}

<PageCards pages="writing/keys-tree writing/properties writing/notes translation/translation-status translation/pending-changes ai/llm-tasks" />
