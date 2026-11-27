---
title: "MCP"
description: "Conectar Claude Code, Cursor u otro agente MCP al proyecto abierto: instalación, escrituras y seguridad."
outline: [2, 3]
verified: "2.9.1"
---

# MCP

Un agente MCP, como Claude Code o Cursor, trabaja en el proyecto abierto: lee, crea, ajusta y traduce.

## Instalación {#setup}

Añade el servidor al archivo `.mcp.json`, en la raíz del proyecto del juego:

```json
{
  "mcpServers": {
    "lsde": {
      "command": "npx",
      "args": ["-y", "@lsde/mcp-server@2"]
    }
  }
}
```

Reinicia el agente con LSDE abierto. `@2` apunta a LSDE 2; `@1` sigue siendo el de LSDE 1.

| Herramienta | Función |
|---|---|
| `lsde_describe_capabilities` | Enumera las herramientas; la lista viene del LSDE abierto, no del paquete |
| `lsde_connection_status` | Dice por qué no aparece ninguna herramienta: LSDE cerrado, puente apagado, licencia |

## Escrituras {#writes}

| Acción del agente | Efecto |
|---|---|
| Leer | No cambia nada |
| Estructura: claves, fichas, escenas, ajustes | Escribe en el proyecto abierto; el disco cambia al guardar |
| Texto del juego | Se convierte en una propuesta por aceptar. Consulta [Cambios pendientes](/es/translation/pending-changes) |
| Exportar, generar una voz | Escribe en el disco, o gasta una llamada de pago |

Cada llamada se anuncia con un mensaje abajo a la derecha: <Ui i18n="toast.mcpReads" en="Assistant — read">Asistente — lectura</Ui>, <Ui i18n="toast.mcpWritesProject" en="Assistant — project changed">Asistente — proyecto modificado</Ui>, <Ui i18n="toast.mcpProposes" en="Assistant — changes to review">Asistente — cambios por validar</Ui>, <Ui i18n="toast.mcpSpends" en="Assistant — paid generation">Asistente — generación de pago</Ui>.

Cerrar el proyecto sin guardarlo deshace todo lo que el agente ha escrito desde el último guardado.

Para una escena entera, consulta [Generación de escenas](/es/scenes/sequence-generation).

## Ajustes del puente {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">Ajustes globales</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">General</Ui>:

| Ajuste | Por defecto | Efecto |
|---|---|---|
| <Ui i18n="appSettings.mcpBridgeOpen" en="Open the bridge port">Abrir el puerto del puente</Ui> | marcado | Sin marcar, ningún agente llega al proyecto |
| <Ui i18n="appSettings.mcpBridgePort" en="Port">Puerto</Ui> | 9225 | El agente lo descubre solo |
| <Ui i18n="appSettings.mcpBridgeFollow" en="Follow the agent">Seguir al agente</Ui> | | Cada modificación abre la pantalla que afecta, salvo mientras escribes |

## Seguridad {#security}

- El puente solo escucha a la propia máquina.
- Un token de 32 bytes, generado en cada inicio, se escribe en `~/.lsde/mcp-bridge.json`.
- Una petición procedente de un navegador se rechaza.
- El puente forma parte de los planes Professional, Enterprise y Education, y de la prueba gratuita. Consulta [Licencia](/es/getting-started/license).

## Páginas relacionadas {#related}

<PageCards pages="translation/pending-changes scenes/sequence-generation integration/deep-links ai/llm-providers getting-started/license" />
