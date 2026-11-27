---
title: "Notas"
description: "Pregunta u observación sobre una réplica, fuera del texto exportado, que se clasifica una vez resuelta."
outline: [2, 3]
verified: "2.9.1"
---

# Notas

Una nota es una pregunta colocada sobre una réplica, junto al texto. Nunca llega al juego.

## Añadir una nota {#add}

1. Selecciona el fragmento en una fila del [editor de diálogo](/es/writing/dialog-editor).
2. Clic derecho → <Ui i18n="panel.notes.addNote" en="Add a note">Añadir una nota</Ui>.
3. Escribe la pregunta en el panel <Ui i18n="feature.notes" en="Notes">Notas</Ui>.

La nota se refiere a la clave y al idioma de la fila. Sigue permitida en una traducción validada.

## En el editor {#editor}

<DocShot id="notes/editor" alt="Bloque del editor con la nota de las propiedades y una nota pendiente bajo la cabecera" />

<ShotLegend for="notes/editor">

1. El icono indica que la clave lleva una nota.
2. La propiedad <Ui i18n="common.note" en="Note">Nota</Ui> de la clave: el contexto duradero, modificable en [Propiedades](/es/writing/properties).
3. Una nota pendiente. Un clic la abre en el panel.

</ShotLegend>

## Panel {#panel}

<DocShot id="notes/panel" alt="Panel Notas con una nota pendiente" />

<ShotLegend for="notes/panel">

1. El número de notas pendientes.
2. <Ui i18n="panel.notes.showResolved" en="Show resolved">Ver las clasificadas</Ui>
3. La ruta de la clave. Un clic la selecciona.
4. La antigüedad de la nota desde su creación.
5. La cita: el fragmento tal como estaba en el momento de la nota.
6. El cuerpo de la nota, modificable en el sitio.
7. <Ui i18n="panel.notes.resolved" en="Resolved">Clasificada</Ui>: la nota sale de la lista y del editor.
8. <Ui i18n="panel.notes.remove" en="Delete this note">Eliminar esta nota</Ui>, sin confirmación.

</ShotLegend>

- Una nota sigue a su clave cuando esta se renombra o se mueve.
- Los recordatorios se activan en los ajustes: <Ui i18n="appSettings.permanentNotesInBlocks" en="Permanent notes under block headers">Notas permanentes bajo la cabecera de los bloques</Ui> y <Ui i18n="appSettings.transientNotesInBlocks" en="Working notes under block headers">Notas de trabajo bajo la cabecera de los bloques</Ui>.

## Páginas relacionadas {#related}

<PageCards pages="writing/dialog-editor writing/properties writing/keys-tree settings/app-settings" />
