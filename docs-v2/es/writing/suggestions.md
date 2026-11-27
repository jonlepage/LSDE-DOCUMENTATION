---
title: "Sugerencias"
description: "Lista de opciones en el cursor al pulsar una tecla disparadora: claves, fichas, etiquetas de audio y texto insertado alrededor."
outline: [2, 3]
verified: "2.9.1"
---

# Sugerencias

Una tecla disparadora abre una lista de opciones en el cursor; la entrada elegida reemplaza el carácter escrito. La lista se abre en el editor de diálogo, las voces y los bloques de las escenas.

## La lista {#list}

<DocShot id="suggestions/list" alt="Lista abierta con la tecla $ al final de una réplica, con el bloque de detalle" />

<ShotLegend for="suggestions/list">

1. <Ui i18n="suggest.search" en="Filter…">Filtrar…</Ui>: la búsqueda por subsecuencia, donde `mnt` encuentra `menu.title`.
2. El valor insertado: la ruta de una clave, o el primer tag de una ficha.
3. El detalle de la entrada: el texto de la clave en el idioma de referencia, o la nota de la ficha. <kbd>Ctrl</kbd> + <kbd>Espacio</kbd> lo muestra u oculta.

</ShotLegend>

| Tecla | Efecto |
|---|---|
| <kbd>Intro</kbd> | Inserta la entrada. |
| <kbd>Esc</kbd> | Cierra la lista; el carácter escrito se queda. |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | Después de una inserción, quita la entrada y devuelve el carácter. |

## Disparadores {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ajustes del proyecto</Ui> → <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">Sugerencias</Ui>.

<DocShot id="suggestions/settings" alt="Sección Sugerencias de los ajustes del proyecto, primer disparador desplegado" />

<ShotLegend for="suggestions/settings">

1. <Ui i18n="panel.projectSettings.suggestEnabledHint" en="Active">Activo</Ui>: sin marcar, la tecla ya no abre nada.
2. El nombre del disparador.
3. <Ui i18n="panel.projectSettings.suggestRowKeystroke" en="Keystroke">Pulsación</Ui>: el carácter y los modificadores exigidos.
4. <Ui i18n="panel.projectSettings.suggestRowInsert" en="Insertion">Inserción</Ui>: el texto escrito antes y después de la entrada.
5. <Ui i18n="panel.projectSettings.suggestRowSources" en="Sources">Orígenes</Ui>: <Ui i18n="suggest.groupProjectKeys" en="Project keys">Claves del proyecto</Ui>, <Ui i18n="suggest.audioTagsToken" en="Audio tags">Etiquetas de audio</Ui>, o una categoría de fichas. El orden de las insignias es el de los grupos en la lista.
6. <Ui i18n="panel.projectSettings.suggestRowLocales" en="Languages">Idiomas</Ui> en los que la tecla abre la lista. Un clic derecho conserva solo ese idioma.
7. El asa para reordenar, y la eliminación.
8. <Ui i18n="common.trigger" en="Trigger">Disparador</Ui>: añade un disparador vacío.

</ShotLegend>

## Regla de pulsación {#matching}

- Un modificador marcado es obligatorio.
- Sin marcar, <kbd>Mayús</kbd> y <kbd>AltGr</kbd> siguen tolerados: `$` y `{` se escriben así según el teclado.
- <kbd>Ctrl</kbd> o <kbd>Alt</kbd> solos nunca abren la lista: <kbd>Ctrl</kbd> + <kbd>V</kbd> sigue siendo pegar.
- Cuando coinciden varios disparadores, gana el más exigente, y luego el primero de la lista.

## Proyecto nuevo {#defaults}

| Tecla | Orígenes | Inserción |
|---|---|---|
| `$` | <Ui i18n="suggest.groupProjectKeys" en="Project keys">Claves del proyecto</Ui> | `$t(…)` |
| `<` | Ninguno | `<…/>` |
| `#` | Ninguno | Solo la entrada |

<Ui i18n="common.restoreDefaults" en="Restore defaults">Restaurar los valores por defecto</Ui>, en el menú «…», recupera estos tres disparadores.

## Detalles {#good-to-know}

- Una ficha sin tag o desactivada no aparece en la lista.
- Cuando todos los idiomas están marcados, los idiomas añadidos más tarde también lo están.
- Los disparadores se guardan en el proyecto. La visualización del detalle es un ajuste personal: <Ui i18n="appSettings.suggestionDetails" en="Details during a suggestion">Detalles durante una sugerencia</Ui>, en los ajustes de la aplicación.

## Páginas relacionadas {#related}

<PageCards pages="writing/dialog-editor writing/variables writing/keys-tree voice/voices settings/project-settings settings/app-settings" />
