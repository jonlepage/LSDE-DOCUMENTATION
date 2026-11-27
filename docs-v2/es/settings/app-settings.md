---
title: "Ajustes de la aplicación"
description: "Ajustes del puesto, comunes a todos los proyectos, sección por sección, y transferencia de configuración."
outline: [2, 3]
verified: "2.9.1"
---

# Ajustes de la aplicación

Los ajustes que siguen a la persona, en este puesto, nunca en un `.lsde`. No afectan a ningún dato de proyecto.

<DocShot id="app-settings/screen" alt="Pantalla Ajustes globales: la lista de las secciones" />

<ShotLegend for="app-settings/screen">

1. Las secciones. La última abierta se recuerda de una sesión a otra.

</ShotLegend>

## Secciones {#sections}

| Sección | Contenido | Página |
|---|---|---|
| <Ui i18n="panel.appSettings.sectionGeneral" en="General">General</Ui> | Compactación, duración de los mensajes, contadores del pie, puente MCP, ocultar los LLM | [MCP](/es/ai/mcp#settings) |
| <Ui i18n="common.appearance" en="Appearance">Apariencia</Ui> | Tema, colores, densidad | [Espacio de trabajo](/es/getting-started/workspace) |
| <Ui i18n="panel.appSettings.sectionTypography" en="Typography">Tipografía</Ui> | Fuentes, tamaños, grosores, interlineado | |
| <Ui i18n="common.languages" en="Languages">Idiomas</Ui> | Los dos idiomas de trabajo; el n.º 1 es el de la interfaz, <kbd>F1</kbd> los intercambia | [Primer proyecto](/es/getting-started/first-project) |
| <Ui i18n="panel.appSettings.sectionExternalEditor" en="External editor">Editor externo</Ui> | Programa que se abre desde el escáner | [Escáner de código](/es/translation/code-scan) |
| <Ui i18n="feature.codeScan" en="Code scanner">Escáner de código</Ui> | Límites del barrido | [Escáner de código](/es/translation/code-scan) |
| <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">Proveedores de IA</Ui> | Claves de API, modelos, LLM por defecto | [Proveedores de LLM](/es/ai/llm-providers) |
| <Ui i18n="common.aiTasks" en="AI tasks">Tareas de IA</Ui> | Instrucciones, mensaje del sistema | [Tareas de LLM](/es/ai/llm-tasks) |
| <Ui i18n="panel.appSettings.sectionSpelling" en="Spelling">Ortografía</Ui> | Idiomas comprobados, palabras aceptadas | |
| <Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> | Copia descomprimida | [Archivo de proyecto](/es/getting-started/project-file#git) |
| <Ui i18n="panel.appSettings.sectionBackup" en="Backup">Copia de seguridad</Ui> | Copias de seguridad, transferencia de configuración | [Archivo de proyecto](/es/getting-started/project-file) |

## Transferencia {#transfer}

<Ui i18n="panel.appSettings.sectionBackup" en="Backup">Copia de seguridad</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">Configuración del software</Ui> escribe los ajustes en un archivo JSON, legible y modificable.

- Una casilla por tema: lo que no está marcado no se toca, ni al exportar ni al importar.
- Las claves de API se quedan en el almacén del puesto.
- La importación también acepta el archivo exportado por la V1.

## Páginas relacionadas {#related}

<PageCards pages="settings/project-settings ai/llm-providers getting-started/workspace getting-started/project-file settings/event-log" />
