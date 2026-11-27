---
title: "Registro de eventos"
description: "Errores, advertencias e información de la sesión: contadores, filtros, códigos y explicación de un mensaje."
outline: [2, 3]
verified: "2.9.1"
---

# Registro de eventos

El registro conserva cada mensaje mostrado abajo a la derecha, con su código y su detalle. Dura lo que dura la sesión y conserva las 500 últimas líneas.

## Contadores {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="event-log/footer" alt="Contadores de advertencias y de errores en el pie de ventana" />
</template>

<ShotLegend for="event-log/footer">

1. Las advertencias: la acción se ha realizado, con una reserva.
2. Los errores: la acción solicitada no se ha realizado.

</ShotLegend>

Un clic abre el registro filtrado por ese tipo. Los contadores vuelven a cero al vaciar el registro o al cambiar de proyecto.

</SideBySide>

## Registro {#log}

<DocShot id="event-log/log" alt="Ventana del registro: filtros por tipo, búsqueda, líneas con su código" />

<ShotLegend for="event-log/log">

1. Los filtros: <Ui i18n="common.errors" en="Errors">Errores</Ui>, <Ui i18n="common.warnings" en="Warnings">Advertencias</Ui>, <Ui i18n="common.information" en="Information">Información</Ui>.
2. <Ui i18n="eventLog.search" en="Search an event or a code">Buscar un evento o un código</Ui>.
3. <Ui i18n="eventLog.copyAll" en="Copy everything shown">Copiar todo lo que se muestra</Ui>, <Ui i18n="eventLog.clear" en="Clear the log">Vaciar el registro</Ui>.
4. El código del mensaje. Un clic lo copia: es el que se envía al soporte.

</ShotLegend>

Una línea se despliega para mostrar su detalle, por ejemplo la respuesta exacta de un proveedor. Un mensaje repetido se acumula en una sola línea.

| Botón de línea | Efecto |
|---|---|
| <Ui i18n="eventLog.explain" en="Ask the assistant what this message means">Preguntar al asistente qué significa este mensaje</Ui> | Prepara una pregunta sobre este mensaje en la [Asistencia](/es/ai/assistant#explain) |
| <Ui i18n="eventLog.copyEntry" en="Copy this line">Copiar esta línea</Ui> | Copia el mensaje y su código |
| <Ui i18n="eventLog.reveal" en="Show in the file explorer">Mostrar en el explorador</Ui> | Abre la carpeta que nombra el mensaje, por ejemplo después de una exportación |

La duración de un mensaje en pantalla se ajusta en <Ui i18n="appSettings.messages" en="On-screen messages">Mensajes en pantalla</Ui>, en los ajustes de la aplicación.

## Páginas relacionadas {#related}

<PageCards pages="ai/assistant settings/app-settings ai/mcp translation/localization resources/faq" />
