---
title: "Escáner de código"
description: "Barrer el código del juego: llamadas a claves, claves que faltan, claves sin usar y texto codificado."
outline: [2, 3]
verified: "2.9.1"
---

# Escáner de código

El escáner lee el código fuente del juego con expresiones regulares y lo compara con las claves del proyecto. Nunca modifica el código. Forma parte de los planes Professional, Enterprise y Education.

## Ajustes {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ajustes del proyecto</Ui> → <Ui i18n="feature.codeScan" en="Code scanner">Escáner de código</Ui> → <Ui i18n="codeScanSettings.sourceTitle" en="Source folder">Carpeta de origen</Ui>:

| Ajuste | Valor |
|---|---|
| <Ui i18n="codeScanSettings.root" en="Folder path">Ruta de la carpeta</Ui> | La raíz del código del juego |
| <Ui i18n="codeScanSettings.exclude" en="Excluded folders">Carpetas excluidas</Ui> | `node_modules`, `.git`, `dist` y otras, por defecto |
| <Ui i18n="codeScanSettings.extensions" en="Scanned extensions">Extensiones barridas</Ui> | Conviene reducirlas a los lenguajes del juego |

Un barrido se lanza un segundo después de cada cambio de ajuste. Después de modificar el código, <Ui i18n="codeScan.rescan" en="Rescan now">Volver a barrer ahora</Ui> vuelve a leer el disco.

<DocShot id="code-scan/patterns" alt="Editor de las expresiones del escáner: la lista a la izquierda, la expresión i18next a la derecha" />

<ShotLegend for="code-scan/patterns">

1. Las expresiones del proyecto. La etiqueta `I18N` busca claves, `RAW` texto codificado; una expresión en gris está desactivada.
2. <Ui i18n="common.regularExpression" en="Regular expression">Expresión regular</Ui>, coloreada grupo por grupo.
3. <Ui i18n="codeScanSettings.reject" en="Reject when the line">Rechazar si la línea</Ui>: descarta una coincidencia según su línea, los comentarios por defecto.
4. <Ui i18n="codeScanSettings.groupsTitle" en="Group assignment">Asignación de los grupos</Ui>: qué grupo lleva la clave, el texto por defecto y el espacio de nombres. Los grupos con nombre `?<key>`, `?<value>` y `?<namespace>` se describen solos.
5. <Ui i18n="codeScanSettings.testTitle" en="Test">Prueba</Ui>: pega código para poner a prueba la expresión.

</ShotLegend>

El `+` añade una expresión vacía o una plantilla: i18next, Godot, C#, Lua, Roblox, JSX.

## Referencias {#references}

<DocShot id="code-scan/references" alt="Panel del escáner en modo referencias: las llamadas a cuatro claves en un archivo" />

<ShotLegend for="code-scan/references">

1. Los cuatro modos: <Ui i18n="codeScan.modeReferences" en="References in code">Referencias en el código</Ui>, <Ui i18n="codeScan.modeMissing" en="Keys missing from the project">Claves que faltan en el proyecto</Ui>, <Ui i18n="codeScan.modeOrphans" en="Keys no code calls">Claves que ningún código llama</Ui>, <Ui i18n="common.hardcodedText" en="Hardcoded text">Texto codificado</Ui>.
2. El alcance: <Ui i18n="codeScan.scopeCurrentKey" en="Current key and its descendants">La clave actual y su descendencia</Ui>, <Ui i18n="codeScan.scopeWholeProject" en="Whole project">Todo el proyecto</Ui>.
3. El resultado del último barrido, y <Ui i18n="codeScan.rescan" en="Rescan now">Volver a barrer ahora</Ui>.
4. La línea del código y la clave encontrada. Un clic selecciona la clave en el árbol.
5. <Ui i18n="codeScan.ignore" en="Stop showing this">No mostrar más</Ui>: descarta un falso positivo.
6. <Ui i18n="codeScan.revealFile" en="Reveal file">Mostrar el archivo</Ui> en el explorador de Windows.

</ShotLegend>

- Una llamada sin espacio de nombres, `t('menu.main.start')`, encuentra la clave `ui.menu.main.start`.
- Un clic en la línea de código abre el archivo en el editor externo configurado en los ajustes de la aplicación.

## Claves que faltan {#missing}

<DocShot id="code-scan/missing" alt="Modo claves que faltan: dos claves llamadas por el código, listas para crearse bajo el espacio de nombres ui" />

<ShotLegend for="code-scan/missing">

1. <Ui i18n="codeScan.selectAll" en="Select all">Conservar todo</Ui>. Cada clave tiene también su casilla.
2. <Ui i18n="codeScan.createUnder" en="Create under">Crear bajo</Ui>: el espacio de nombres colocado delante de la ruta encontrada en el código.
3. <Ui i18n="codeScan.createSelected" en="Create 2 key(s)">Crear 2 clave(s)</Ui> crea las claves conservadas.
4. La ruta que se creará.

</ShotLegend>

El texto por defecto de la llamada, `t('menu.main.credits', 'Credits')`, se escribe en el idioma de referencia.

::: warning Comparado con el proyecto, no con los archivos del juego
Si el proyecto va por detrás de los archivos de traducción del juego, vuelve a importar primero ([Localización](/es/translation/localization)): si no, las claves se crearán vacías.
:::

Una clave construida en ejecución, `` t(`${id}.description`) ``, nunca se propone. Su expresión se ajusta en <Ui i18n="codeScanSettings.dynamicKeyTemplate" en="Keys built at runtime">Claves construidas en ejecución</Ui>.

## Claves sin usar {#orphans}

Las claves que el barrido no ha encontrado en ninguna parte. El filtro <Ui i18n="panel.keysTree.filterDeadKeys" en="Dead keys">Claves muertas</Ui> del árbol muestra la misma lista.

- Las réplicas de escena, los nombres de fichas y las variantes de una clave llamada nunca aparecen.
- Una clave llamada solo por una construcción en ejecución aparece de todos modos: compruébala antes de eliminarla.

## Texto codificado {#hardcoded}

El texto que se muestra sin pasar por una clave, como un atributo `title`. Este modo requiere una expresión `RAW` activa. <Ui i18n="codeScanSettings.skipHardcodedText" en="Hardcoded text to skip">Texto codificado que descartar</Ui> quita los textos que nunca se traducirán.

## Detalles {#good-to-know}

- Los límites del barrido (archivos, tamaño, tiempo de espera) se ajustan en los ajustes de la aplicación.
- Un informe con mucho ruido se corrige primero reduciendo las extensiones y las expresiones.

## Páginas relacionadas {#related}

<PageCards pages="translation/localization writing/keys-tree writing/key-naming settings/project-settings ai/mcp" />
