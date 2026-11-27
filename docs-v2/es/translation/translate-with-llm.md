---
title: "Traducción con LLM"
description: "Traducir una clave, una carpeta o una parte de un texto con un LLM, y luego revisar cada propuesta."
outline: [2, 3]
verified: "2.9.1"
---

# Traducción con LLM

<Ui i18n="task.translate" en="Translate">Traducir</Ui> escribe cada idioma a partir del idioma de referencia. Nada entra en el proyecto antes de un clic en <Ui i18n="common.accept" en="Accept">Aceptar</Ui>.

## En una clave {#key}

<SideBySide media="right" width="340px">
<template #media>
<DocShot id="translate-with-llm/menu" alt="Menú de las tareas abierto desde la cabecera de un bloque del editor" />
</template>

<ShotLegend for="translate-with-llm/menu">

1. La chispa de la cabecera del bloque, visible al pasar el ratón.
2. <Ui i18n="task.translate" en="Translate">Traducir</Ui>. Las demás tareas están en [Tareas de LLM](/es/ai/llm-tasks).

</ShotLegend>

El menú se aplica a la clave entera, en todos sus idiomas.

</SideBySide>

## Confirmación {#confirm}

<DocShot id="translate-with-llm/confirm" alt="Ventana Confirmar la tarea: cuatro líneas, una por idioma, de las que solo una está marcada" />

<ShotLegend for="translate-with-llm/confirm">

1. Las líneas descartadas: el idioma de referencia (flecha) y las traducciones ya escritas (marca).
2. Una línea marcada se envía en una petición. Una línea descartada se marca a mano.
3. <Ui i18n="modal.confirmTask.note" en="Instruction for this run (optional)">Instrucción para esta serie (opcional)</Ui>: se añade a la instrucción de la tarea.
4. <Ui i18n="modal.confirmTask.grouped" en="Grouped sending">Envío agrupado</Ui>: hasta 20 claves por petición, cada una con su propia propuesta.
5. <Ui i18n="modal.confirmTask.run" en="Run 1 task(s)">Lanzar 1 tarea(s)</Ui>: el botón cuenta las tareas que se enviarán.

</ShotLegend>

## En una carpeta o una escena {#folder}

Clic derecho en una carpeta → <Ui i18n="keyMenu.batchTasks" en="Batch tasks">Tareas por lote</Ui>. Una escena se traduce del mismo modo, por su carpeta bajo `__blueprints__`.

<DocShot id="translate-with-llm/batch" alt="Confirmación de una traducción por lote, reglas de filtro desplegadas" />

<ShotLegend for="translate-with-llm/batch">

1. Las reglas que descartan líneas, marcadas de antemano según la tarea.
2. <Ui i18n="modal.confirmTask.maxDepth" en="Maximum nesting level">Nivel de anidamiento máximo</Ui>: `0` recorre todo el subárbol.
3. <Ui i18n="modal.confirmTask.ignorePattern" en="Exclusion pattern">Patrón de exclusión</Ui>: descarta las rutas que coinciden. `|` separa varios patrones; `*` los lee como expresión regular.
4. El número de líneas marcadas sobre el total.

</ShotLegend>

| Opción | Efecto |
|---|---|
| <Ui i18n="modal.confirmTask.rule.skipKeysHiddenByTreeFilter" en="Skip keys hidden by the tree">Omitir las claves ocultadas por el árbol</Ui> | Solo se envían las claves que muestra el árbol. Con el filtro <Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">Traducciones obsoletas</Ui>, solo esas se vuelven a traducir. |
| <Ui i18n="modal.confirmTask.applyToAllTasks" en="Apply these rules to every task">Aplicar estas reglas a todas las tareas</Ui> | Las reglas actuales se aplican a todas las tareas. |
| <Ui i18n="modal.confirmTask.restoreDefaults" en="Factory settings">Ajustes de fábrica</Ui> | Restablece las reglas por defecto de la tarea. |

## En una parte de un texto {#range}

Selecciona un fragmento en una fila, y luego clic derecho → <Ui i18n="common.aiTasks" en="AI tasks">Tareas de IA</Ui>. Solo se envía ese fragmento, en ese idioma, y la respuesta vuelve a su lugar (<Ui i18n="modal.confirmTask.range" en="Range 9 to 34">Rango de 9 a 34</Ui>).

## Cola {#queue}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="translate-with-llm/running" alt="Árbol de claves: la clave traducida y sus carpetas marcadas en amarillo" />
</template>

<ShotLegend for="translate-with-llm/running">

1. La clave en curso, bloqueada hasta la decisión.
2. Sus carpetas llevan la misma marca, incluso plegadas.

</ShotLegend>

</SideBySide>

Las tareas se envían una a una, en orden. Consulta [Cambios pendientes](/es/translation/pending-changes).

## Propuesta {#compare}

<DocShot id="translate-with-llm/compare" alt="Fila japonesa: el origen en inglés a la izquierda, la traducción propuesta a la derecha" />

<ShotLegend for="translate-with-llm/compare">

1. El origen. Sus flechas suben a las propuestas anteriores.
2. La propuesta, con las palabras añadidas y quitadas.
3. Una instrucción, y luego <Ui i18n="panel.dialogEditor.taskRetry" en="Retry">Reintentar</Ui>: la misma tarea se vuelve a enviar con esa precisión.
4. La duración y los tokens de la petición: entrada, salida, caché, total.
5. <Ui i18n="common.refuse" en="Refuse">Rechazar</Ui>, <Ui i18n="common.accept" en="Accept">Aceptar</Ui>.

</ShotLegend>

Un clic en un cambio lo descarta antes de aceptar el resto.

## Detalles {#good-to-know}

- El proveedor se elige en [Proveedores de LLM](/es/ai/llm-providers). Sin clave de API, el LLM por defecto responde en una ventana web.
- Una propuesta devuelta se conserva después de cerrar el proyecto.
- <Ui i18n="modal.confirmTask.rule.skipApprovedOutput" en="Skip approved translations">Ignorar las traducciones validadas</Ui> descarta las traducciones validadas.
- <Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">Ocultar la IA</Ui>, en los ajustes de la aplicación, quita estos menús.

## Páginas relacionadas {#related}

<PageCards pages="translation/pending-changes ai/llm-tasks ai/llm-providers translation/translation-status writing/keys-tree" />
