---
title: "Propiedades"
description: "Campos de una clave o de una carpeta: descripción, nota, icono, color, capturas y campos del proyecto."
outline: [2, 3]
verified: "2.10.0"
---

# Propiedades

El panel muestra los campos de la clave seleccionada y de sus carpetas padre, una tarjeta por nivel. Un valor colocado en una carpeta no se hereda.

## Linaje {#lineage}

<DocShot id="properties/lineage" alt="Panel Propiedades: la tarjeta de una clave y la de su carpeta padre" />

<ShotLegend for="properties/lineage">

1. <Ui i18n="panel.properties.recursionLimit" en="Recursion limit">Límite de recursión</Ui>: el número de padres mostrados. `0` sube hasta la raíz.
2. La tarjeta de la clave seleccionada.
3. <Ui i18n="panel.properties.edit" en="Edit">Modificar</Ui> pasa la tarjeta a edición.
4. La tarjeta de una carpeta padre. Un clic en su ruta muestra el linaje de esa carpeta.
5. <Ui i18n="panel.properties.noValues" en="No property set">Ninguna propiedad rellenada</Ui>: ningún campo rellenado en este nivel.

</ShotLegend>

Fuera de la edición, una tarjeta solo muestra sus campos rellenados.

## Edición {#edit}

<DocShot id="properties/edit-mode" alt="Tarjeta de una clave en edición, con todos sus campos visibles" />

<ShotLegend for="properties/edit-mode">

1. <Ui i18n="panel.properties.done" en="Done">Terminar</Ui> sale de la edición. Solo una tarjeta está en edición a la vez.
2. <Ui i18n="common.aiTasks" en="AI tasks">Tareas de IA</Ui>: corregir, reescribir o traducir un campo largo. Consulta [Tareas de LLM](/es/ai/llm-tasks).
3. El icono de la clave en el árbol.
4. <Ui i18n="gallery.import" en="Import images">Importar imágenes</Ui>, o arrastrarlas y soltarlas, o pegarlas con <kbd>Ctrl</kbd> + <kbd>V</kbd>.
5. <Ui i18n="panel.properties.summaryRun" en="Summarise">Resumir</Ui>: el LLM activo escribe el resumen del texto. Consulta [Resúmenes](/es/writing/key-summary).
6. <Ui i18n="panel.properties.newFieldPlaceholder" en="+ new field…">+ nuevo campo…</Ui>: escribe un nombre y pulsa <kbd>Intro</kbd> para añadir un campo al proyecto.

</ShotLegend>

## Campos de LSDE {#builtin}

| Campo | Tipo | Efecto |
|---|---|---|
| <Ui i18n="common.description" en="Description">Descripción</Ui> | Texto largo | |
| Note | Texto largo | |
| <Ui i18n="metaField.index" en="Index">Índice</Ui> | Número | |
| <Ui i18n="common.icon" en="Icon">Icono</Ui> | 16 pictogramas | Reemplaza el icono de la línea en el árbol |
| <Ui i18n="common.color" en="Colour">Color</Ui> | Color | Tiñe el icono de la línea |
| <Ui i18n="metaField.captures" en="Screenshots">Capturas</Ui> | Imágenes | |
| <Ui i18n="metaField.sequence" en="Sequence">Secuencia</Ui> | Casilla, carpetas | La carpeta se exporta como array si sus hijos son `0`, `1`, `2`… sin huecos. Se marca al importar una lista. |
| <Ui i18n="metaField.summary" en="Summary">Resumen</Ui> | Texto largo | Consulta [Resúmenes](/es/writing/key-summary) |
| <Ui i18n="metaField.voiceContext" en="Voice context">Contexto de voz</Ui> | Casilla, carpetas | Las tomas de las claves de la carpeta envían los textos dichos justo antes. Consulta [Contexto de voz](/es/voice/voices#voice-context). |

## Campos del proyecto {#project-fields}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ajustes del proyecto</Ui> → <Ui i18n="feature.properties" en="Properties">Propiedades</Ui>.

| | Campos de LSDE | Campos añadidos |
|---|---|---|
| Renombrar | sí | sí |
| Ocultar | sí | sí |
| Eliminar | no | sí |
| Tipo, alcance | fijos | texto, texto largo, número, marcador, icono, color; claves, carpetas o ambas |

- El identificador de un campo se toma de su nombre al crearlo, y después ya no cambia.
- Un campo oculto conserva sus valores.
- Un marcador desmarcado no escribe ningún valor en el proyecto.

## Páginas relacionadas {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-summary settings/project-settings translation/localization" />
