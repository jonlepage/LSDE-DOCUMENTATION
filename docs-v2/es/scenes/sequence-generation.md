---
title: "Generación de escenas"
description: "Petición de secuencia escrita por un LLM o un agente MCP, revisada en modo diferencia antes de aceptarla."
outline: [2, 3]
verified: "2.9.1"
---

# Generación de escenas

Un LLM o un agente MCP propone bloques, y la escena pasa a modo diferencia. No se conserva nada sin un clic en <Ui i18n="common.accept" en="Accept">Aceptar</Ui>.

<Ui i18n="panel.blueprints.actionAi" en="Generate with AI">Generar con la IA</Ui>, en la columna de acciones del lienzo, abre la petición. El modelo utilizado es el LLM por defecto de los textos; sin LLM, la petición espera a un agente MCP. La escena permanece bloqueada durante la sesión.

## Petición {#window}

<DocShot id="sequence-generation/window" alt="Ventana Generar una secuencia: alcance, directiva, desenlaces, salvaguardas y ajustes" />

<ShotLegend for="sequence-generation/window">

1. El alcance: <Ui i18n="sequence.window.scopeExtendTitle" en="Extend">Prolongar</Ui>, <Ui i18n="sequence.window.scopeRewriteTitle" en="Rewrite the texts">Reescribir los textos</Ui>, <Ui i18n="sequence.window.scopeReplaceTitle" en="Replace everything">Reemplazar todo</Ui>, que propone eliminar todos los bloques.
2. <Ui i18n="sequence.window.directive" en="Directive">Directiva</Ui>: lo que la secuencia debe contar. <kbd>↑</kbd> recupera las directivas anteriores.
3. <Ui i18n="sequence.window.issues" en="Outcomes">Desenlaces</Ui> y <Ui i18n="sequence.window.guardrails" en="Guardrails">Salvaguardas</Ui>: lo que la escena debe alcanzar, y lo que el texto nunca debe revelar.
4. <Ui i18n="sequence.window.sectionPath" en="Path">Recorrido</Ui>: <Ui i18n="sequence.window.anchor" en="Starting block">Bloque de inicio</Ui>, <Ui i18n="sequence.window.blocksRange" en="Blocks">Bloques</Ui>, <Ui i18n="sequence.window.wordsRange" en="Words per line">Palabras por línea</Ui>. Un límite en `0` queda libre.
5. Los tonos. Un clic añade un tono y luego sube su intensidad, en tres niveles; un clic derecho lo quita.
6. <Ui i18n="sequence.window.kinds" en="Allowed blocks">Bloques permitidos</Ui> en la propuesta.
7. <Ui i18n="sequence.window.shuffle" en="Random">Al azar</Ui> sortea ajustes, <Ui i18n="common.clear" en="Clear">Borrar</Ui> los restablece, <Ui i18n="sequence.window.generate" en="Generate">Generar</Ui> abre la sesión.

</ShotLegend>

La sección <Ui i18n="sequence.window.sectionContext" en="Context">Contexto</Ui> ajusta el <Ui i18n="sequence.window.cast" en="Cast">Reparto</Ui>, los personajes <Ui i18n="sequence.window.cited" en="Mentioned only">Solo mencionados</Ui> y los <Ui i18n="sequence.window.variables" en="Game data">Datos del juego</Ui>.

## Modo diferencia {#diff}

<DocShot id="sequence-generation/diff" alt="Escena en modo diferencia: un bloque añadido con borde verde, los demás atenuados, y el HUD de generación" />

<ShotLegend for="sequence-generation/diff">

1. El HUD: tiempo transcurrido, número de pasadas, y el recuento de bloques añadidos, modificados y eliminados.
2. <Ui i18n="sequence.hud.retry" en="Retry">Reintentar</Ui>: un comentario, y la propuesta vuelve a partir de la escena actual.
3. <Ui i18n="common.refuse" en="Refuse">Rechazar</Ui>: la escena vuelve exactamente a su estado anterior.
4. <Ui i18n="common.accept" en="Accept">Aceptar</Ui>: la propuesta se convierte en la escena, en un solo paso de deshacer.

</ShotLegend>

| Borde | Estado |
|---|---|
| Verde | Bloque añadido |
| Amarillo | Bloque modificado: texto, reparto, propiedades, opciones o casos |
| Rojo, en fantasma | Bloque eliminado |
| Atenuado | Bloque intacto |

Un bloque propuesto se mueve, pero no se edita. Antes de reintentar, un doble clic marca los bloques que hay que rehacer.

## Fallo {#failed}

El HUD muestra el motivo, y luego <Ui i18n="sequence.hud.resume" en="Resume">Reanudar</Ui>, <Ui i18n="sequence.hud.acceptPartial" en="Accept what is there">Aceptar lo que hay</Ui>, <Ui i18n="common.refuse" en="Refuse">Rechazar</Ui>. <Ui i18n="sequence.hud.transcript" en="See what was sent to the model">Ver lo que se envió al modelo</Ui> muestra la petición exacta.

## Agente MCP {#agent}

Un agente MCP puede hacer el papel del LLM: lee la petición y envía sus bloques por pasadas. Mientras tanto, el HUD muestra <Ui i18n="sequence.hud.waitingForAgent" en="Waiting for your agent">Esperando a tu agente</Ui>. También puede abrir la sesión él mismo ([MCP](/es/ai/mcp)).

## Páginas relacionadas {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader ai/llm-providers ai/mcp writing/variables" />
