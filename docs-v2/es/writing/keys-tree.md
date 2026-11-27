---
title: "Árbol de claves"
description: "Crear, renombrar, mover y filtrar las claves del proyecto."
outline: [2, 3]
verified: "2.9.1"
---

# Árbol de claves

El árbol organiza los textos del proyecto en carpetas.

- Una **clave** es un texto, designado por una ruta con puntos: `menu.options.audio`.
- Los segmentos anteriores al último son **carpetas**. Las del primer nivel son los **espacios de nombres**.

<DocShot id="keys-tree/in-window" dim alt="Ventana de LSDE, árbol de claves a la izquierda" />

## El panel {#anatomy}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/overview" alt="Panel del árbol de claves, once zonas numeradas" />
</template>

<ShotLegend for="keys-tree/overview">

1. <Ui i18n="panel.keysTree.filters" icon="FILTER" en="Filters">Filtros</Ui>
2. <Ui i18n="panel.keysTree.flatPaths" icon="FLAT_LIST" en="Show full paths, without folders">Mostrar las rutas completas, sin las carpetas</Ui>
3. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">Nueva clave…</Ui>
4. <Ui i18n="panel.keysTree.newFolder" icon="FOLDER_COMPACT" en="New folder…">Nueva carpeta…</Ui>
5. <Ui i18n="panel.keysTree.collapseAll" icon="COLLAPSE_ALL" en="Collapse around the selection">Plegar alrededor de la selección</Ui>. Un clic derecho pliega todo el árbol.
6. El campo de búsqueda.
7. <Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES" en="Search inside key texts, not their names">Buscar en los textos de las claves, no en sus nombres</Ui>
8. <Ui i18n="common.matchCase" icon="MATCH_CASE" en="Match case">Respetar mayúsculas y minúsculas</Ui> y <Ui i18n="common.regularExpression" icon="USE_REGEX" en="Regular expression">Expresión regular</Ui>
9. La estrella marca un espacio de nombres.
10. La marca verde: la traducción está validada en todos los idiomas. Consulta [Aprobación](/es/translation/translation-status).
11. La clave seleccionada.

</ShotLegend>
</SideBySide>

La barra de herramientas solo aparece al pasar el ratón sobre el panel.

## Crear una clave o una carpeta {#create}

<DocShot id="keys-tree/create-key" alt="Ventana Nueva clave" />

<Steps>

1. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">Nueva clave…</Ui>, o clic derecho en una línea. La ventana parte de la línea seleccionada.
2. <Ui i18n="common.key" en="Key">Clave</Ui> o <Ui i18n="common.folder" en="Folder">Carpeta</Ui> <Zone for="keys-tree/create-key" n="1" />.
3. <Ui i18n="modal.newKey.domain" en="Domain">Dominio</Ui> <Zone for="keys-tree/create-key" n="2" />: el espacio de nombres que recibe la clave.
4. <Ui i18n="modal.newKey.path" en="Structure path">Ruta de estructura</Ui> <Zone for="keys-tree/create-key" n="3" />. Las carpetas que faltan se crean.
5. <Ui i18n="common.create" en="Create">Crear</Ui> <Zone for="keys-tree/create-key" n="5" /> o <kbd>Intro</kbd>.

</Steps>

<Ui i18n="modal.newKey.keepOpen" en="Keep going">Encadenar</Ui> <Zone for="keys-tree/create-key" n="4" /> mantiene la ventana abierta para crear varias claves seguidas. Las reglas de una ruta están en [Nombres de claves](/es/writing/key-naming).

### Plantillas {#templates}

Una ruta puede contener variables `${nombre}` <Zone for="keys-tree/create-template" n="1" />, con sus valores separados por comas <Zone for="keys-tree/create-template" n="2" />. Se crea una clave por combinación <Zone for="keys-tree/create-template" n="3" />.

<DocShot id="keys-tree/create-template" alt="Plantilla con dos variables, cuatro claves por crear" />

```text
ui.${screen}.${action}     screen = title,pause     action = open,close

→ ui.title.open   ui.title.close   ui.pause.open   ui.pause.close
```

## Buscar {#search}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/search" alt="Búsqueda por nombre en el árbol de claves" />
</template>

El árbol conserva las líneas encontradas <Zone for="keys-tree/search" n="1" /> y sus carpetas padre. Una carpeta encontrada muestra su contenido.

<Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">Buscar en los textos de las claves, no en sus nombres</Ui> busca en todos los idiomas del proyecto.

</SideBySide>

## Filtrar {#filters}

<SideBySide media="right" width="330px">
<template #media>
<DocShot id="keys-tree/filters" alt="Lista de los filtros del árbol de claves" />
</template>

Los filtros marcados se combinan. Un clic derecho en el embudo <Zone for="keys-tree/filters" n="1" /> los apaga todos; un segundo clic derecho los vuelve a encender.

</SideBySide>

| Filtro | Claves conservadas |
|---|---|
| <Ui i18n="panel.keysTree.filterMissing" icon="GLOBE">Traducción faltante</Ui> | Un idioma está vacío. Los códigos de los idiomas vacíos se muestran al final de la línea. |
| <Ui i18n="panel.keysTree.filterTasks" icon="RUNNING">Tarea en curso</Ui> | Una tarea de LLM las tiene como objetivo: en espera, en curso o devuelta. |
| <Ui i18n="panel.keysTree.filterDeadKeys" icon="KEY_UNUSED">Claves muertas</Ui> | El código del juego no las llama, según el último [barrido](/es/translation/code-scan). |
| <Ui i18n="panel.keysTree.filterOutdated" icon="HISTORY">Traducciones obsoletas</Ui> | El texto de referencia ha cambiado desde la traducción. |
| <Ui i18n="panel.keysTree.filterDivergent" icon="WARNING">Idiomas discordantes</Ui> | Los idiomas no llevan los mismos tokens. |
| <Ui i18n="panel.keysTree.filterDuplicateNames" icon="BLUEPRINT_NAMING">Nombres duplicados</Ui> | El último segmento existe en otro lugar del árbol. |

## Teclado {#keyboard}

| Tecla | Efecto |
|---|---|
| <kbd>→</kbd> | Despliega la carpeta, y luego baja dentro de ella |
| <kbd>←</kbd> | Pliega la carpeta, o sube a la carpeta padre |
| <kbd>F2</kbd> | Renombra la línea |
| <kbd>Supr</kbd> | Elimina la selección, tras una confirmación |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | Copia la ruta de la clave |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> | Selecciona las claves mostradas, sin las carpetas |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> · <kbd>Ctrl</kbd> + <kbd>Y</kbd> | Deshace o rehace un gesto en el árbol |
| <kbd>Mayús</kbd> + clic | Selecciona un rango de líneas |

## Mover {#move}

| Soltada sobre | La clave va |
|---|---|
| el centro de una carpeta | dentro de esa carpeta, al final |
| el borde superior o inferior de una línea | a ese lugar, en la misma carpeta |
| el centro de una clave | justo después de ella |
| el vacío bajo el árbol | a la raíz |

Si el nombre ya existe en el destino, la clave movida se renombra.

## Menú contextual {#context-menu}

<SideBySide media="left" width="380px">
<template #media>
<DocShot id="keys-tree/context-menu" alt="Menú contextual de una clave" />
</template>

<ShotLegend for="keys-tree/context-menu">

1. <Ui i18n="common.rename" en="Rename">Renombrar</Ui>. En una carpeta, renombra la ruta de todo su contenido.
2. <Ui i18n="keyMenu.createVariants" en="Create contexts…">Crear contextos…</Ui> Consulta [Contextos](/es/writing/contexts).
3. <Ui i18n="common.copyKey" en="Copy key">Copiar la clave</Ui>: copia la ruta completa.
4. <Ui i18n="keyMenu.batchTasks" en="Batch tasks">Tareas por lote</Ui>: traducir, corregir o resumir la selección. Consulta [Tareas de LLM](/es/ai/llm-tasks).
5. <Ui i18n="common.delete" en="Delete">Eliminar</Ui>, tras una confirmación. <kbd>Ctrl</kbd> + <kbd>Z</kbd> lo deshace.

</ShotLegend>
</SideBySide>

::: warning Renombrar no toca el código del juego
El código conserva la ruta anterior. El [escáner de código](/es/translation/code-scan) muestra dónde se llama una clave.
:::

## Páginas relacionadas {#related}

<PageCards pages="writing/key-naming writing/dialog-editor writing/contexts translation/translation-status translation/code-scan ai/llm-tasks" />
