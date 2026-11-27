---
title: "Blueprints"
description: "Escena en bloques conectados: tipos de bloques, gestos del lienzo y ordenaciones automáticas."
outline: [2, 3]
verified: "2.9.1"
---

# Blueprints

Una escena es un grafo de bloques unidos por conexiones. Cada escena es una carpeta de `__blueprints__`, y cada bloque una clave (`DIALOG-001`).

## Pantalla {#window}

La disposición <Ui i18n="layouts.factoryBlueprint" en="BLUEPRINT">BLUEPRINT</Ui> reúne todo lo necesario para construir una escena.

<DocShot id="blueprints/window" alt="Disposición BLUEPRINT: árbol de escenas, lienzo, propiedades y editor de diálogo" />

<ShotLegend for="blueprints/window">

1. Las escenas del proyecto y sus bloques.
2. La columna de acciones: <Ui i18n="panel.blueprints.actionTemplate" en="Create from a block template">Crear a partir de una plantilla de bloque</Ui>, <Ui i18n="common.undo" en="Undo">Deshacer</Ui>, <Ui i18n="common.redo" en="Redo">Rehacer</Ui>, <Ui i18n="panel.blueprints.actionAi" en="Generate with AI">Generar con la IA</Ui>, <Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">Abrir el lector</Ui>.
3. El número de bloques de la escena, por tipo.
4. La chuleta de atajos, según la selección. <kbd>H</kbd> la oculta.
5. <Ui i18n="panel.blueprints.settingsTitle" en="Graph settings">Ajustes del grafo</Ui>: cuadrícula, imantación, inercia, conexiones, minimapa, exportación como imagen.
6. <Ui i18n="panel.blueprints.layoutsTitle" en="Auto layouts">Ordenaciones automáticas</Ui> de la escena.
7. Las propiedades y el texto del bloque seleccionado, en todos los idiomas.

</ShotLegend>

## Bloques {#blocks}

<DocShot id="blueprints/scene" alt="Escena de cinco bloques: una réplica, un bloque de opción con dos opciones, dos respuestas y una nota" />

| Tecla | Tipo | Contenido | Salidas |
|---|---|---|---|
| <kbd>D</kbd> | <Ui i18n="panel.blueprints.kindDialog" en="Dialogue">Diálogo</Ui> | Una réplica traducida y el personaje que la dice | Una |
| <kbd>C</kbd> | <Ui i18n="panel.blueprints.kindChoice" en="Choice">Opción</Ui> | Las opciones del jugador, cada una traducida | Una por opción |
| <kbd>B</kbd> | <Ui i18n="panel.blueprints.kindCondition" en="Condition">Condición</Ui> | Casos evaluados en orden: gana el primero verdadero | Una por caso + por defecto |
| <kbd>R</kbd> | <Ui i18n="panel.blueprints.kindRouter" en="Router">Router</Ui> | Casos evaluados todos: cada caso verdadero lanza su pista | Una por caso + `then`, `catch` |
| <kbd>A</kbd> | <Ui i18n="panel.blueprints.kindAction" en="Action">Acción</Ui> | Llamadas a funciones del motor del juego | `then`, `catch` |
| <kbd>N</kbd> | <Ui i18n="panel.blueprints.kindNote" en="Note">Nota</Ui> | Un texto para el equipo, nunca exportado | Ninguna |

- Con un bloque seleccionado, el nuevo bloque se conecta a su salida activa. Sin selección, aparece suelto en el centro de la vista.
- El número de un bloque eliminado nunca se reutiliza.
- Renombrar una escena renombra las claves de sus bloques.
- Las réplicas aparecen atenuadas en el árbol de claves: se traducen allí, pero se crean y se eliminan desde el lienzo.

## Gestos {#gestures}

| Gesto | Efecto |
|---|---|
| Rueda | Hace zoom alrededor del cursor |
| Botón derecho o central, arrastrado | Mueve la vista |
| Clic derecho | Abre el menú del objeto bajo el ratón |
| Arrastrar desde una salida | Traza una conexión, que se suelta sobre un bloque |
| Arrastrar un bloque | Mueve la selección, con imantación y guías |
| Doble clic | Escribe en la réplica o la opción bajo el ratón |
| <kbd>F</kbd> | <Ui i18n="panel.blueprints.fit" en="Fit to content">Encuadrar en el contenido</Ui> |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> · <kbd>Esc</kbd> · <kbd>Supr</kbd> | Seleccionar todo · deseleccionar · eliminar |
| <kbd>↑</kbd> <kbd>↓</kbd> | <Ui i18n="panel.blueprints.hintPort" en="Active exit">Salida activa</Ui> del bloque seleccionado |
| <kbd>←</kbd> <kbd>→</kbd> | <Ui i18n="panel.blueprints.hintFollow" en="Follow the wires">Seguir los hilos</Ui> de un bloque a otro |
| <kbd>Ctrl</kbd> + flecha | <Ui i18n="panel.blueprints.hintNudge" en="Move the block">Mover el bloque</Ui> |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | Deshace, solo en la escena abierta |

## Menú del lienzo {#menu}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="blueprints/menu" alt="Menú del clic derecho en el vacío del lienzo, submenú Nuevo abierto" />
</template>

<ShotLegend for="blueprints/menu">

1. <Ui i18n="panel.blueprints.newBlock" en="New">Nuevo</Ui>: crea un bloque bajo el cursor.
2. Los seis tipos de bloques, con su letra.

</ShotLegend>

El mismo menú activa o desactiva <Ui i18n="panel.blueprints.snap" en="Snap to grid">Imantar a la cuadrícula</Ui>, <Ui i18n="panel.blueprints.settingsMinimap" en="Minimap">Minimapa</Ui>, <Ui i18n="panel.blueprints.settingsMainTrack" en="Main track number">Número de pista principal</Ui>, <Ui i18n="common.shortcuts" en="Shortcuts">Atajos</Ui>.

</SideBySide>

## Ordenaciones automáticas {#layouts}

<SideBySide media="left" width="60px">
<template #media>
<DocShot id="blueprints/layouts" alt="Columna de las ordenaciones automáticas" />
</template>

| Ordenación | Efecto |
|---|---|
| <Ui i18n="panel.blueprints.layoutFlow" en="Flow">Flujo</Ui> | Ordena en columnas de profundidad, con el menor número de cruces |
| <Ui i18n="panel.blueprints.layoutTree" en="Tree">Árbol</Ui> | Reserva una franja por rama |
| <Ui i18n="panel.blueprints.layoutLanes" en="Lanes">Carriles</Ui> | Pone a cada personaje en su línea |
| <Ui i18n="common.grid" en="Grid">Cuadrícula</Ui> | Ordena por nombre, sin mirar las conexiones |
| <Ui i18n="panel.blueprints.layoutCompact" en="Compact">Compactado</Ui> | Conserva la distribución y quita los huecos |
| <Ui i18n="panel.blueprints.spaceIn" en="Tighten">Juntar</Ui>, <Ui i18n="panel.blueprints.spaceOut" en="Spread out">Separar</Ui> | Cambia todas las distancias un nivel |

</SideBySide>

Un bloque fijado nunca se mueve: los demás se ordenan a su alrededor.

## Páginas relacionadas {#related}

<PageCards pages="scenes/blueprint-reader scenes/sequence-generation scenes/graph-export writing/variables writing/dialog-editor" />
