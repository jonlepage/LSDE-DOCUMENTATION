---
title: "Proyectos V1"
description: "Abrir un proyecto de la V1: conversión, elementos que no se recuperan y archivo original intacto."
outline: [2, 3]
verified: "2.9.1"
---

# Proyectos V1

Un `.lsde` de la V1 se abre como un proyecto normal y se convierte. El archivo original nunca se modifica.

## Abrir {#open}

<Steps>

1. <Ui i18n="menuItem.openProject" en="Open project…">Abrir un proyecto…</Ui> o <Ui i18n="welcome.card.loadProject.title" en="Load a project">Cargar un proyecto</Ui>.
2. Un mensaje confirma la recuperación y enumera lo que no se ha trasladado.
3. <kbd>Ctrl</kbd> + <kbd>S</kbd> pregunta dónde guardar el nuevo archivo V2.

</Steps>

::: warning Versión mínima: 1.2
Un archivo más antiguo se rechaza: ábrelo y vuelve a guardarlo primero en la V1.
:::

## Conversión {#converted}

| V1 | LSDE 2 |
|---|---|
| Claves, textos, orden del árbol | Idénticos |
| Metadatos | [Propiedades](/es/writing/properties) |
| Patrones de texto | Decoradores |
| Variables | [Fichas](/es/writing/variables); su tipo se convierte en una categoría |
| Grupos de contextos | [Contextos](/es/writing/contexts) |
| Idiomas | [Localización](/es/translation/localization) |
| Validaciones, fechas | [Aprobación](/es/translation/translation-status) |
| Historial de los textos | [Historial](/es/writing/text-history), sin fechas: la V1 no las guardaba |
| Diccionario del corrector | Diccionario del proyecto |
| Escáner de código | [Escáner de código](/es/translation/code-scan) |
| Blueprints, firmas | [Blueprints](/es/scenes/blueprints); las firmas se convierten en funciones |

## No recuperado {#not-converted}

- Las voces y sus archivos de audio.
- Las plantillas de bloques y los preajustes de generación.
- Las capturas adjuntas a un bloque.
- Los scripts de importación y exportación en JavaScript: el proyecto se abre con la tecnología «formato personalizado».

## Configuración de la V1 {#configuration}

La tipografía, el corrector y las cuentas de LLM se recuperan por separado. <Ui i18n="panel.appSettings.title" en="App settings">Ajustes globales</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">Configuración del software</Ui> → <Ui i18n="appSettings.configurationImport" en="Import…">Importar…</Ui>: elige el archivo exportado por la V1.

## Páginas relacionadas {#related}

<PageCards pages="getting-started/project-file getting-started/welcome-screen settings/app-settings" />
