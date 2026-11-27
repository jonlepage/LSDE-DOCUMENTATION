---
title: "Espacio de trabajo"
description: "Paneles, pestañas, ventanas desacopladas, disposiciones guardadas y menú Ver."
outline: [2, 3]
verified: "2.9.1"
---

# Espacio de trabajo

El espacio de trabajo se compone de paneles colocados en celdas, cada uno con su pestaña.

<DocShot id="workspace/window" alt="Ventana de LSDE, disposición ESCRITURA" />

<ShotLegend for="workspace/window">

1. Los menús de la aplicación.
2. El punto indica cambios sin guardar.
3. Las disposiciones guardadas.
4. Los accesos directos de los paneles: un clic abre o cierra el panel.
5. Las pestañas de una celda.
6. El pie de ventana: contadores, cambios pendientes, proveedores de LLM.

</ShotLegend>

## Paneles {#panels}

- Una pestaña arrastrada sobre otra barra de pestañas se apila en ella.
- Los separadores redimensionan las celdas.
- Cerrar un panel no pierde nada: su contenido está en el proyecto.
- La lista completa de los paneles está en Ver → <Ui i18n="viewMenu.panels" en="Panels">Paneles</Ui>.

<SideBySide media="right" width="220px">
<template #media>
<DocShot id="workspace/tab-bar" alt="Botones al final de una barra de pestañas" />
</template>

Al pasar el ratón, aparecen tres botones al final de la barra de pestañas:

<ShotLegend for="workspace/tab-bar">

1. <Ui i18n="dock.detachView" en="Detach view into a window">Desacoplar la vista en una ventana</Ui>
2. <Ui i18n="dock.maximize" en="Maximize panel">Maximizar el panel</Ui>
3. <Ui i18n="common.advancedActions" en="Advanced actions">Acciones avanzadas</Ui>

</ShotLegend>
</SideBySide>

## Ventana desacoplada {#detach}

La selección sigue compartida con la ventana principal.

| Botón | Efecto |
|---|---|
| <Ui i18n="dock.reattachView">Devolver la vista a la disposición</Ui> | El panel recupera su lugar. |
| <Ui i18n="dock.detachedWindow.pinOnTop">Mantener delante de las demás ventanas</Ui> | La ventana permanece en primer plano. |
| La cruz | Cierra el panel. Al reabrirlo, vuelve a su ventana. |

Una ventana que quedó en una pantalla desconectada vuelve a una pantalla visible al iniciar.

## Menú de un panel {#system-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/system-menu" alt="Menú de las acciones avanzadas de un panel" />
</template>

<Ui i18n="common.advancedActions">Acciones avanzadas</Ui> enumera los gestos del panel, y luego:

<ShotLegend for="workspace/system-menu">

1. Una pregunta sobre este panel, preparada en la [Asistencia](/es/ai/assistant) sin enviarse.
2. <Ui i18n="feature.documentation" en="Documentation">Documentación</Ui>
3. <Ui i18n="viewMenu.panels" en="Panels">Paneles</Ui>

</ShotLegend>

<Ui i18n="common.restoreDefaults" en="Restore defaults">Restaurar los valores por defecto</Ui> enumera lo que se restablecerá antes de actuar.

</SideBySide>

## Disposiciones {#layouts}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="workspace/layouts-menu" alt="Menú de las disposiciones guardadas" />
</template>

Cada insignia recupera una disposición. Se incluyen cuatro: escritura, blueprint, voces, ajustes. Una disposición incluye las ventanas desacopladas.

<ShotLegend for="workspace/layouts-menu">

1. <Ui i18n="layouts.new" en="New layout">Nueva disposición</Ui>: guarda la distribución actual con un nombre.
2. <Ui i18n="layouts.load" en="Load a layout">Cargar una disposición</Ui>, modificarla o eliminarla.
3. <Ui i18n="layouts.compact" en="Compact display">Vista compacta</Ui>: solo este menú queda en la cabecera.
4. <Ui i18n="layouts.lockOrder" en="Lock the order">Bloquear el orden</Ui>: las insignias ya no se mueven con el ratón.
5. <Ui i18n="viewMenu.restoreLayout" en="Restore the original layout">Restablecer la disposición original</Ui>: restablece los paneles y las cuatro disposiciones incluidas, tras una confirmación.

</ShotLegend>
</SideBySide>

## Menú Ver {#view-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/view-menu" alt="Menú Ver" />
</template>

<ShotLegend for="workspace/view-menu">

1. <Ui i18n="viewMenu.panels" en="Panels">Paneles</Ui>
2. <Ui i18n="feature.zenMode" en="Focus mode">Modo de concentración</Ui>: <Ui i18n="viewMenu.zenOff">Mostrar todo</Ui>, <Ui i18n="viewMenu.zenPanels">Sin las cabeceras de los paneles</Ui>, <Ui i18n="viewMenu.zenFull">Sin nada alrededor</Ui>. <kbd>F11</kbd> pasa de uno a otro.
3. <Ui i18n="common.theme" en="Theme">Tema</Ui>
4. <Ui i18n="viewMenu.layouts" en="Layouts">Disposiciones</Ui>

</ShotLegend>
</SideBySide>

Al cerrar, LSDE recuerda la disposición, las ventanas desacopladas y tu posición en el proyecto.

## Páginas relacionadas {#related}

<PageCards pages="getting-started/project-file settings/app-settings ai/assistant resources/shortcuts" />
