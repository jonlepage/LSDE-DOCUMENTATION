---
title: "Proveedores de LLM"
description: "Claves de API, modelos, proveedor seleccionado para el texto y la voz, y LLM por defecto sin clave."
outline: [2, 3]
verified: "2.9.1"
---

# Proveedores de LLM

Tus claves de API sirven para todos los proyectos. Se configuran en <Ui i18n="panel.appSettings.title" en="App settings">Ajustes globales</Ui> → <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">Proveedores de IA</Ui>.

| Función | Proveedores |
|---|---|
| Texto | OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek, Ollama |
| Voz | ElevenLabs, cualquier servidor compatible con OpenAI |

Las claves se cifran en el almacén de Windows, fuera de los proyectos, y no se vuelven a mostrar después de guardarlas.

## Proveedores {#providers}

<DocShot id="llm-providers/providers" alt="Pantalla Proveedores de IA: la lista de los proveedores de texto y de voz, y luego el proveedor seleccionado para cada función" />

<ShotLegend for="llm-providers/providers">

1. Los proveedores de texto. <Ui i18n="common.byDefault" en="Default">Por defecto</Ui> marca el que responde.
2. Los proveedores de voz.
3. <Ui i18n="panel.appSettings.activeTitle" en="Active provider">Proveedor seleccionado</Ui> para el texto: responde a las tareas y a la Asistencia. La línea de debajo dice lo que falta.
4. El proveedor seleccionado para las voces.

</ShotLegend>

## Tarjeta {#card}

<DocShot id="llm-providers/card" alt="Tarjeta OpenAI desplegada: claves de API, rotación de las claves, modelo, consumo" />

<ShotLegend for="llm-providers/card">

1. <Ui i18n="panel.appSettings.keysTitle" en="API keys">Claves de API</Ui>: pega la clave y pulsa <kbd>Intro</kbd>. Una tarjeta puede llevar varias claves.
2. <Ui i18n="panel.appSettings.rotationEnable" en="Switch to the next key on error">Pasar a la clave siguiente en caso de error</Ui>, con <Ui i18n="panel.appSettings.rotationCycles" en="Maximum passes">Pasadas máximas</Ui> y <Ui i18n="panel.appSettings.rotationDelay" en="Wait between passes">Espera entre dos pasadas</Ui>.
3. <Ui i18n="panel.appSettings.model" en="Model">Modelo</Ui>: la lista viene del proveedor una vez comprobada la clave. El corazón marca un modelo como favorito.
4. <Ui i18n="panel.appSettings.checkUsage" en="Check my usage">Comprobar mi consumo</Ui> abre la página de consumo del proveedor.

</ShotLegend>

- Ollama y el servidor de voz compatible requieren una dirección; la clave es opcional.
- LSDE no acumula ningún coste: el consumo se consulta en el proveedor.

## Pie de ventana {#footer}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="llm-providers/footer" alt="Insignias de los proveedores en el pie de ventana" />
</template>

<ShotLegend for="llm-providers/footer">

1. La insignia de un proveedor de texto.
2. La insignia de un proveedor de voz.

</ShotLegend>

</SideBySide>

| Gesto | Efecto |
|---|---|
| Clic | Selecciona o quita el proveedor. Sin clave, abre sus ajustes. |
| Clic derecho | Enumera los modelos favoritos. |

El menú <Ui i18n="menu.llm" en="LLM">LLM</Ui> de la barra de título hace lo mismo.

## LLM por defecto {#fallback}

Sin una clave activa para el texto, LSDE confía las peticiones a la versión gratuita de un servicio de chat, en una ventana del software.

<DocShot id="llm-providers/fallback" alt="Bloque LLM por defecto: servicio, ventana, botones Abrir y Probar el respaldo" />

<ShotLegend for="llm-providers/fallback">

1. <Ui i18n="panel.appSettings.fallbackService" en="Service">Servicio</Ui>: ChatGPT, Google Gemini, Mistral Le Chat, DeepSeek.
2. <Ui i18n="panel.appSettings.fallbackVisibleHint" en="Show the window while it works">Mostrar la ventana durante el trabajo</Ui>, <Ui i18n="panel.appSettings.fallbackFreshHint" en="Start each request in a fresh conversation">Empezar cada petición en una conversación nueva</Ui>.
3. <Ui i18n="panel.appSettings.fallbackOpen" en="Open">Abrir</Ui> la ventana para iniciar sesión; <Ui i18n="common.reset" en="Reset">Restablecer</Ui> borra su sesión.
4. <Ui i18n="panel.appSettings.fallbackTest" en="Test the fallback">Probar el respaldo</Ui>: un intercambio completo de ida y vuelta con el servicio.

</ShotLegend>

Una versión gratuita conserva los límites de su proveedor, entre ellos una cuota por hora.

<Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">Ocultar la IA</Ui>, en la sección <Ui i18n="panel.appSettings.sectionGeneral" en="General">General</Ui>, quita todo lo que lleva a los LLM.

## Páginas relacionadas {#related}

<PageCards pages="translation/translate-with-llm ai/llm-tasks ai/assistant voice/voices ai/mcp" />
