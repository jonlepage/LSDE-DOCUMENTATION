---
title: "Preguntas frecuentes"
description: "Respuestas breves: archivo de proyecto, archivos del juego, LLM, voces, interfaz y licencia."
outline: [2, 3]
verified: "2.9.1"
---

# Preguntas frecuentes

## Proyecto {#project}

### ¿Qué contiene un archivo `.lsde`? {#lsde-file}

Todo el proyecto: claves, textos, propiedades, escenas, ajustes del proyecto, imágenes y tomas de voz. Las preferencias personales y las claves de API nunca están en él. Consulta [Archivo de proyecto](/es/getting-started/project-file).

### ¿Se puede seguir un proyecto con Git? {#git}

Sí. <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">Copia descomprimida</Ui> también escribe el proyecto como carpeta de archivos en cada guardado. Consulta [Archivo de proyecto](/es/getting-started/project-file#git).

### ¿Se abren los proyectos de la V1? {#v1}

Sí, se convierten al abrirlos; el archivo original nunca se modifica. Consulta [Proyectos V1](/es/getting-started/v1-projects).

### ¿LSDE escribe en los archivos del juego sin avisar? {#game-files}

No. Solo escribe al exportar: un clic, <kbd>Ctrl</kbd> + <kbd>E</kbd>, o un exportador configurado para el guardado. Consulta [Localización](/es/translation/localization).

## LLM {#llm}

### ¿Qué proveedores de LLM son compatibles? {#providers}

OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek y Ollama. Sin clave de API, responde un servicio de chat gratuito. Consulta [Proveedores de LLM](/es/ai/llm-providers).

### ¿Adónde van mis claves de API? {#api-keys}

Al almacén de Windows, en tu puesto. Nunca viajan dentro de un `.lsde`.

### ¿Puede una respuesta de un LLM sobrescribir un texto? {#llm-writes}

No. Se convierte en una propuesta, que solo se escribe después de <Ui i18n="common.accept" en="Accept">Aceptar</Ui>. Consulta [Cambios pendientes](/es/translation/pending-changes).

### ¿Cómo proteger una traducción revisada? {#protect}

Valídala: la fila pasa a solo lectura y las tareas de LLM la descartan. Consulta [Aprobación](/es/translation/translation-status).

## Voces {#voices}

### ¿Qué proveedores de voz son compatibles? {#voice-providers}

ElevenLabs, y cualquier servidor compatible con la API de síntesis de OpenAI. Consulta [Doblaje](/es/voice/voices).

### ¿Pueden varios personajes decir la misma réplica? {#cast}

Sí. Cada personaje asignado tiene sus propias tomas, y el juego elige quién habla.

## Interfaz {#interface}

### ¿Cómo cambiar el idioma de la interfaz? {#ui-language}

La interfaz sigue al idioma de trabajo n.º 1. <kbd>F1</kbd> intercambia los dos idiomas de trabajo.

### ¿Dónde encontrar todos los atajos? {#shortcuts}

<Ui i18n="common.help" en="Help">Ayuda</Ui> → <Ui i18n="feature.shortcuts" en="Keyboard shortcuts">Atajos de teclado</Ui>, o la página [Atajos](/es/resources/shortcuts).

## Licencia {#license}

### ¿Se puede probar LSDE? {#trial}

Sí: una prueba gratuita de 20 días, una por puesto. Consulta [Licencia](/es/getting-started/license).

### ¿Qué pasa al final del periodo de actualizaciones? {#updates-end}

Las versiones publicadas durante el periodo siguen utilizables de por vida. Una versión más reciente requiere una renovación.

### ¿En qué sistemas funciona LSDE? {#platforms}

Windows.

## Páginas relacionadas {#related}

<PageCards pages="getting-started/introduction getting-started/project-file getting-started/license resources/good-practices resources/shortcuts" />
