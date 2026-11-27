---
title: "Exportación de escenas"
description: "Exportadores: carpeta, contenido (idiomas, audio, escenas, claves tipadas), activación y formato JSON de las escenas."
outline: [2, 3]
verified: "2.9.1"
---

# Exportación de escenas

Un exportador escribe los archivos del juego en una carpeta: textos, audio, escenas y claves tipadas. Un proyecto puede tener varios, y cada sistema escribe en su subcarpeta: `localization/`, `voices/`, `blueprints/`.

<Ui i18n="panel.projectSettings.title" en="Project settings">Ajustes del proyecto</Ui> → <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">Exportadores</Ui>. <kbd>Ctrl</kbd> + <kbd>E</kbd> lanza todos los exportadores listos.

## Exportador {#exporter}

<DocShot id="graph-export/exporter" alt="Tarjeta de un exportador desplegada: carpeta, qué se exporta, cuándo se exporta, archivos producidos" />

<ShotLegend for="graph-export/exporter">

1. La marca verde indica que el exportador está listo; la casilla lo activa. A la derecha: subir, bajar, duplicar, eliminar.
2. <Ui i18n="common.folder" en="Folder">Carpeta</Ui> de destino, en el repositorio del juego.
3. <Ui i18n="panel.projectSettings.exporterApprovedOnly" en="Approved translations only">Solo traducciones validadas</Ui>: solo exporta las traducciones aprobadas.
4. <Ui i18n="panel.projectSettings.exporterBlueprintGraphFiles" en="Scenes">Escenas</Ui>: el grafo de las escenas; el bloque se despliega con sus ajustes.
5. <Ui i18n="panel.projectSettings.exporterTypedKeys" en="Typed keys">Claves tipadas</Ui>: un archivo de constantes, una por clave, para el código del juego.
6. <Ui i18n="common.onEverySave" en="On every save">En cada guardado</Ui>: exporta en cada guardado del proyecto.
7. <Ui i18n="panel.projectSettings.exporterRunsWithHeaderButton" en="With the Export button">Con el botón Exportar</Ui>: el botón de la cabecera lanza este exportador.
8. <Ui i18n="panel.projectSettings.exporterPreview" en="Files produced">Archivos producidos</Ui>: lo que escribirá la exportación, antes de lanzarla.
9. <Ui i18n="common.export" en="Export">Exportar</Ui> escribe lo que está marcado, sin guardar el proyecto. <Ui i18n="common.exportAs" en="Export as…">Exportar como…</Ui> escribe en otra carpeta, para hacer pruebas.

</ShotLegend>

Los demás contenidos se marcan del mismo modo: <Ui i18n="panel.projectSettings.exporterLocalizationFiles" en="Language files">Archivos de idioma</Ui> ([Localización](/es/translation/localization)), <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">Archivos de audio</Ui> ([Doblaje](/es/voice/voices)).

## Ajustes de las escenas {#scenes}

<DocShot id="graph-export/scenes-block" alt="Bloque Escenas desplegado: división, formato, convención de nombres, contenido, interfaz tipada" width="380px" />

| Ajuste | Valores |
|---|---|
| <Ui i18n="panel.projectSettings.exporterFileMode" en="File split">División</Ui> | <Ui i18n="panel.projectSettings.exporterFileModeSingle" en="A single file">Un solo archivo</Ui>, <Ui i18n="panel.projectSettings.exporterFileModePerScene" en="One file per scene">Un archivo por escena</Ui> |
| <Ui i18n="panel.projectSettings.exporterConvention" en="Naming convention">Convención de nombres</Ui> | <Ui i18n="panel.projectSettings.exporterConventionAsIs" en="As is">Tal cual</Ui> conserva las rutas del árbol; las demás imponen un estilo de mayúsculas |
| <Ui i18n="panel.projectSettings.exporterBpContent" en="Content">Contenido</Ui> | Textos de las réplicas, nombres, propiedades de bloque, notas del equipo, JSON Schema |
| Archivos | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">Escribir los textos aparte</Ui>, <Ui i18n="panel.projectSettings.exporterBpMinified" en="Minified">Minificado</Ui> |
| <Ui i18n="panel.projectSettings.exporterBpInterface" en="Typed interface">Interfaz tipada</Ui> | TypeScript, C#, GDScript, C++ o Luau: el compilador del juego comprueba las escenas citadas |

## Formato {#format}

El archivo de las escenas es un JSON en formato `lsde-blueprints`:

```json
{
  "format": "lsde-blueprints",
  "version": 1,
  "locales": ["en", "fr"],
  "referenceLocale": "en",
  "cards": [{ "id": "var1", "name": "a1", "role": "characters" }],
  "scenes": [{
    "scene": "intro",
    "id": "sc_x1y2z3",
    "start": "DIALOG-001",
    "blocks": [{
      "id": "DIALOG-001",
      "key": "__blueprints__.intro.DIALOG-001",
      "type": "dialog",
      "actors": ["var1"],
      "text": { "en": "Hello.", "fr": "Bonjour." },
      "next": [{ "port": "out", "to": "CHOICE-001", "toPort": "in" }]
    }]
  }]
}
```

| Campo | Contenido |
|---|---|
| `cards` | Las fichas citadas, con su nombre de exportación y su rol |
| `scenes[].id` | El identificador de la escena, que no cambia al renombrarla: es el que guarda el código |
| `blocks[]` | Cada bloque: clave, tipo, reparto, texto por idioma y salidas `next` |

Los textos de las escenas también se escriben en los archivos de idioma, bajo el espacio de nombres `__blueprints__`.

## Páginas relacionadas {#related}

<PageCards pages="scenes/blueprints translation/localization voice/voices settings/project-settings integration/runtime" />
