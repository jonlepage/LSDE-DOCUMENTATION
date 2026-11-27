---
title: "Aprobación"
description: "Validar y fijar una traducción, marcar una celda vacía intencionada y localizar las traducciones obsoletas."
outline: [2, 3]
verified: "2.9.1"
---

# Aprobación

Cada fila indica si su traducción se ha validado, y si todavía corresponde al texto del idioma principal.

## En el editor {#row}

<DocShot id="translation-status/row" alt="Bloque del editor: la fila francesa validada, tres traducciones marcadas como obsoletas" />

<ShotLegend for="translation-status/row">

1. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">Marcar esta traducción como validada</Ui>: la fila pasa a solo lectura. Un segundo clic la vuelve a abrir.
2. <Ui i18n="panel.dialogEditor.translationOutdated" en="The source text changed after this translation">El texto original cambió después de esta traducción</Ui>: el reloj ámbar de una traducción obsoleta.
3. El código de idioma. Su tooltip da la fecha de la última modificación.

</ShotLegend>

## Validación {#reset}

- Cualquier cambio del texto retira una validación: escritura, tarea aceptada, reemplazo, importación, agente MCP.
- Volver a escribir exactamente el mismo texto no la retira.
- En una fila validada, <Ui i18n="panel.notes.addNote" en="Add a note">Añadir una nota</Ui> sigue permitido.
- Un exportador puede escribir solo las traducciones validadas. Consulta [Exportación de escenas](/es/scenes/graph-export).

## Celda vacía intencionada {#empty}

La marca de una fila vacía significa <Ui i18n="panel.dialogEditor.approveEmpty" en="Nothing to translate in this language">Nada que traducir en este idioma</Ui>: la celda ya no cuenta como traducción que falta.

## Traducciones obsoletas {#outdated}

El reloj ámbar señala una traducción hecha sobre un texto del idioma principal que ha cambiado desde entonces.

- Volver al texto original lo apaga.
- Una corrección de mayúsculas, de puntuación o de espacios no deja nada obsoleto.
- El árbol de claves filtra estas claves: <Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">Traducciones obsoletas</Ui>.
- En la primera apertura de un proyecto, todas las traducciones se consideran actualizadas.

## Páginas relacionadas {#related}

<PageCards pages="writing/dialog-editor translation/cross-language-checks translation/pending-changes writing/keys-tree scenes/graph-export" />
