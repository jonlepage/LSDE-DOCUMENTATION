---
title: "Ajustes del proyecto"
description: "Ajustes guardados en el .lsde, sección por sección, y transferencia de configuración."
outline: [2, 3]
verified: "2.9.1"
---

# Ajustes del proyecto

Los ajustes que siguen al proyecto, guardados en el `.lsde`. Los ajustes personales están en los [ajustes de la aplicación](/es/settings/app-settings).

<DocShot id="project-settings/screen" alt="Pantalla Ajustes del proyecto: la búsqueda y la lista de las secciones" />

<ShotLegend for="project-settings/screen">

1. La búsqueda encuentra un ajuste por su nombre, en todas las secciones.
2. Las secciones, descritas en la página de su sistema.

</ShotLegend>

## Secciones {#sections}

| Sección | Contenido | Página |
|---|---|---|
| <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">Variables</Ui> | Categorías de fichas, campos | [Fichas](/es/writing/variables) |
| <Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">Decoradores</Ui> | Patrones del texto, colores, ficha citada | [Editor de diálogo](/es/writing/dialog-editor) |
| <Ui i18n="feature.properties" en="Properties">Propiedades</Ui> | Campos de las claves | [Propiedades](/es/writing/properties) |
| <Ui i18n="feature.blueprints" en="Blueprints">Blueprints</Ui> | Vocabulario del motor, propiedades de bloque, funciones | [Blueprints](/es/scenes/blueprints) |
| <Ui i18n="feature.voices" en="Voices">Voces</Ui> | Voces de los personajes, bocas | [Doblaje](/es/voice/voices), [Sincronización labial](/es/voice/lipsync) |
| <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">Contextos</Ui> | Plurales, géneros, ordinales | [Contextos](/es/writing/contexts) |
| <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">Sugerencias</Ui> | Disparadores | [Sugerencias](/es/writing/suggestions) |
| <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">Tareas personalizadas</Ui> | Tareas de LLM del proyecto | [Tareas de LLM](/es/ai/llm-tasks#custom) |
| <Ui i18n="feature.codeScan" en="Code scanner">Escáner de código</Ui> | Carpeta de origen, expresiones | [Escáner de código](/es/translation/code-scan) |
| <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">Exportadores</Ui> | Destinos de la exportación | [Exportación de escenas](/es/scenes/graph-export) |
| <Ui i18n="common.dictionary" en="Dictionary">Diccionario</Ui> | Vocabulario impuesto a los textos | |
| <Ui i18n="common.images" en="Images">Imágenes</Ui> | Calidad y peso de las capturas | [Propiedades](/es/writing/properties) |
| <Ui i18n="panel.projectSettings.sectionHistory" en="History">Historial</Ui> | Versiones conservadas por texto | [Historial](/es/writing/text-history) |

## Transferencia {#transfer}

<Ui i18n="panel.appSettings.title" en="App settings">Ajustes globales</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">Copia de seguridad</Ui> → <Ui i18n="appSettings.projectConfigurationTransfer" en="Project configuration">Configuración del proyecto</Ui> guarda los ajustes de un proyecto, sin su contenido, para aplicarlos a otro.

- Una casilla por tema: solo los temas marcados se exportan y se importan.
- Las claves, los textos, las escenas, las tomas y las imágenes nunca se exportan.

## Páginas relacionadas {#related}

<PageCards pages="settings/app-settings getting-started/project-file writing/variables scenes/graph-export translation/localization" />
