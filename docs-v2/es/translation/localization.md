---
title: "Localización"
description: "Archivos de traducción del juego: tecnología, importación inteligente, rutas por espacio de nombres e idioma, formato y exportación."
outline: [2, 3]
verified: "2.9.1"
---

# Localización

El panel <Ui i18n="panel.localization.title" en="Localization">Localizaciones</Ui> lee los archivos de traducción del juego al importar y los reescribe al exportar. Cada espacio de nombres tiene un archivo por idioma.

## Tecnología e importación {#import}

<DocShot id="localization/hero" alt="Parte superior del panel Localizaciones: tecnología, formato, documentación e importación inteligente" />

<ShotLegend for="localization/hero">

1. La tecnología del juego: i18next, Unity, Godot, Unreal Engine, RPG Maker, GameMaker, Roblox, SugarCube 2…
2. El formato de esa tecnología (CSV, XLIFF, JSON…), cuando tiene varios.
3. La documentación de la tecnología elegida.
4. <Ui i18n="panel.localization.smartImport" en="Smart import">Importación inteligente</Ui>: elegir la carpeta de los archivos de traducción.
5. <Ui i18n="panel.localization.advanced" en="Advanced options">Opciones avanzadas</Ui>: el patrón de las rutas y el formato de los archivos.

</ShotLegend>

Antes de escribir nada, la importación muestra las claves, los idiomas y los espacios de nombres encontrados.

::: warning La importación reemplaza
<Ui i18n="panel.localization.importReplace" en="Replace and import">Reemplazar e importar</Ui> reemplaza todas las claves del proyecto. La pantalla enumera primero las claves que desaparecerán y las que perderán sus propiedades.
:::

## Rutas y exportación {#export}

<DocShot id="first-project/export" alt="Un espacio de nombres, una ruta de archivo por idioma y el botón Exportar los archivos" />

<ShotLegend for="first-project/export">

1. Un espacio de nombres, con el número de archivos asignados.
2. Una ruta por idioma. <Ui i18n="panel.localization.pathPlaceholder" en="No file">Ningún archivo</Ui>: este idioma no se escribirá. Un clic derecho borra la ruta.
3. <Ui i18n="panel.localization.export" en="Export files">Exportar los archivos</Ui> escribe cada archivo en su ruta.

</ShotLegend>

| Acción | Efecto |
|---|---|
| <Ui i18n="panel.localization.fillAll" en="Fill every namespace path from one folder">Rellenar las rutas de todos los espacios de nombres desde una carpeta</Ui> | Rellena todas las rutas según el patrón, sin escribir nada. |
| <Ui i18n="common.exportAs" en="Export as…">Exportar como…</Ui> | Escribe los mismos archivos en otra carpeta, sin cambiar las rutas. |

Dos archivos que escribirían en el mismo lugar bloquean la exportación.

## Formato {#format}

<Ui i18n="panel.localization.advanced" en="Advanced options">Opciones avanzadas</Ui> ajusta el formato para este proyecto:

| Ajuste | Valores |
|---|---|
| Patrón de las rutas | con los tokens `{locale}` y `{namespace}` |
| <Ui i18n="panel.localization.flag.keyNesting" en="Key structure">Estructura de las claves</Ui> | objetos anidados o claves con puntos |
| Archivo | <Ui i18n="panel.localization.flag.jsonIndentation" en="Indentation">Indentación</Ui>, <Ui i18n="panel.localization.flag.lineEnding" en="EOL">EOL</Ui>, <Ui i18n="panel.localization.flag.finalNewline" en="Final newline">Salto de línea final</Ui>, <Ui i18n="panel.localization.flag.byteOrderMark" en="BOM (UTF-8)">BOM (UTF-8)</Ui> |
| Contenido | <Ui i18n="panel.localization.flag.writeKeysWithoutTranslation" en="Write untranslated keys">Escribir las claves sin traducción</Ui>, <Ui i18n="panel.localization.flag.sortKeysAlphabetically" en="Sort keys">Ordenar las claves</Ui> |

Una vista previa muestra lado a lado <Ui i18n="panel.localization.previewWrites" en="What LSDE will write">Lo que LSDE escribirá</Ui> y <Ui i18n="panel.localization.previewReads" en="What it understands from it">Lo que entiende de ello</Ui>, con un archivo del proyecto o uno pegado.

## Detalles {#good-to-know}

- Los textos de las escenas se escriben bajo el espacio de nombres `__blueprints__`.
- Para varios destinos, o solo para las traducciones validadas, usa un exportador: [Exportación de escenas](/es/scenes/graph-export).

## Páginas relacionadas {#related}

<PageCards pages="getting-started/first-project writing/key-naming scenes/graph-export translation/translation-status integration/unity" />
