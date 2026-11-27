---
title: "Búsqueda"
description: "Buscar en el editor de diálogo: mayúsculas, palabra completa, expresión regular y reemplazos propuestos."
outline: [2, 3]
verified: "2.9.1"
---

# Búsqueda

La búsqueda se aplica a lo que muestra el editor: la carpeta seleccionada y los idiomas visibles. Para todo el proyecto, usa la búsqueda del [árbol de claves](/es/writing/keys-tree).

<kbd>Ctrl</kbd> + <kbd>F</kbd> abre la búsqueda; <kbd>Alt</kbd> + <kbd>F</kbd> la abre en el reemplazo.

## Cuadro de búsqueda {#hud}

<DocShot id="search-replace/hud" alt="Cuadro de búsqueda abierto sobre el editor, coincidencias resaltadas en los textos" />

<ShotLegend for="search-replace/hud">

1. <Ui i18n="common.search" en="Search…">Buscar…</Ui>: las coincidencias se resaltan en las réplicas.
2. La posición de la coincidencia actual sobre el total.
3. <Ui i18n="common.matchCase" en="Match case">Respetar mayúsculas y minúsculas</Ui>, <Ui i18n="panel.search.wholeWord" en="Whole word">Palabra completa</Ui>, <Ui i18n="common.regularExpression" en="Regular expression">Expresión regular</Ui>.
4. <Ui i18n="panel.search.previous" en="Previous match">Coincidencia anterior</Ui>, <Ui i18n="panel.search.next" en="Next match">Coincidencia siguiente</Ui>, <Ui i18n="panel.search.close" en="Close search">Cerrar la búsqueda</Ui>.
5. <Ui i18n="panel.search.toggleReplace" en="Show replace">Mostrar el reemplazo</Ui> despliega la línea de reemplazo.
6. <Ui i18n="panel.search.replacePlaceholder" en="Replace with…">Reemplazar por…</Ui>: el texto de reemplazo.
7. <Ui i18n="panel.search.replace" en="Propose replacing this match">Proponer el reemplazo de esta coincidencia</Ui>, <Ui i18n="panel.search.replaceAll" en="Propose replacing every match">Proponer el reemplazo de todas las coincidencias</Ui>.

</ShotLegend>

| Tecla | Efecto |
|---|---|
| <kbd>Intro</kbd> | Coincidencia siguiente |
| <kbd>Mayús</kbd> + <kbd>Intro</kbd> | Coincidencia anterior |
| <kbd>Esc</kbd> | Cierra la búsqueda |

## Reemplazo {#proposal}

Un reemplazo no se escribe directamente: cada texto afectado recibe una propuesta, idioma por idioma.

<DocShot id="search-replace/proposal" alt="Propuesta de reemplazo: texto actual, reemplazo propuesto, botones Rechazar y Aceptar" />

<ShotLegend for="search-replace/proposal">

1. <Ui i18n="panel.dialogEditor.taskSource" en="Current text">Texto actual</Ui>: el texto tal como está en el proyecto.
2. <Ui i18n="panel.dialogEditor.replaceProposal" en="Proposed replacement">Reemplazo propuesto</Ui>: en rojo lo que sale, en verde lo que entra.
3. <Ui i18n="common.refuse" en="Refuse">Rechazar</Ui>: el texto no cambia.
4. <Ui i18n="common.accept" en="Accept">Aceptar</Ui>: el reemplazo se escribe en el proyecto.

</ShotLegend>

Consulta [Cambios pendientes](/es/translation/pending-changes).

## Límites {#good-to-know}

- El reemplazo se toma al pie de la letra, incluso con expresión regular: `$1` se escribe `$1`.
- Una clave ocupada por una tarea de LLM se omite, y se cuenta aparte.
- Por encima de 2000 coincidencias, el recuento lleva un `+`, pero todas se reemplazan.

## Páginas relacionadas {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/pending-changes writing/text-history" />
