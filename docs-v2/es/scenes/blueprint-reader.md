---
title: "Lector de escenas"
description: "Reproducir una escena como el juego: cuadro de diálogo, opciones, propiedades de ejecución y registro."
outline: [2, 3]
verified: "2.9.1"
---

# Lector de escenas

El lector reproduce la escena abierta como lo haría el motor del juego. Nunca escribe en el proyecto.

<Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">Abrir el lector</Ui>, en la columna de acciones del lienzo, lo abre. La lectura parte del bloque seleccionado o, si no hay ninguno, del punto de inicio de la escena (la estrella).

## Réplica {#line}

<DocShot id="blueprint-reader/line" alt="Lector de escenas: una réplica mostrada con la cara y el nombre del personaje, y el registro debajo" />

<ShotLegend for="blueprint-reader/line">

1. Reproducir y detener. <Ui i18n="panel.blueprintReader.pause" en="Pause">Pausar</Ui> está justo al lado.
2. <Ui i18n="panel.blueprintReader.back" en="Back to the previous line">Volver a la línea anterior</Ui>.
3. <Ui i18n="panel.blueprintReader.music" en="Load background music">Cargar música de ambiente</Ui>. No entra en el proyecto.
4. <Ui i18n="panel.blueprintReader.auto" en="Auto-advance">Encadenar</Ui>: pasa al bloque siguiente sin esperar el clic, salvo en un bloque `waitInput`.
5. <Ui i18n="panel.blueprintReader.natives" en="Native props">Props nativas</Ui>: aplica `delay`, `timeout`, `waitInput`, `isAsync`, `debug` y `waitForBlocks`. Sin marcar, la lectura avanza paso a paso.
6. <Ui i18n="panel.blueprintReader.speed" en="Reading speed, in characters per second">Velocidad de lectura, en caracteres por segundo</Ui>.
7. <Ui i18n="panel.blueprintReader.language" en="Language played, in the reader only">Idioma reproducido, solo en el lector</Ui>.
8. Las variables de la escena: el estado de partida que leen las condiciones y los routers.
9. El cuadro de diálogo: cara, nombre del personaje y réplica.
10. El registro: una línea por bloque recorrido, con el tiempo transcurrido. Un clic lleva al bloque en el lienzo.

</ShotLegend>

| Gesto | Efecto |
|---|---|
| Clic durante la visualización | Muestra toda la réplica de una vez |
| Clic en una réplica completa | Continúa hacia el bloque siguiente |
| Clic derecho | Vuelve a la línea anterior |

## Opción {#choice}

<DocShot id="blueprint-reader/choice" alt="Lector de escenas en un bloque de opción: dos opciones ofrecidas al jugador" />

<ShotLegend for="blueprint-reader/choice">

1. Una opción, en el idioma reproducido. Un clic toma su salida.
2. La otra opción.
3. El bloque de opción en curso, en el registro.

</ShotLegend>

## Final y voz {#good-to-know}

- En un bloque sin salida conectada, la lectura se detiene: <Ui i18n="panel.blueprintReader.hintEnd" en="No wired exit: the run stops here.">Ninguna salida conectada: el recorrido termina aquí.</Ui>
- Una escena sin punto de inicio no se lanza: marca un bloque como entrada en el lienzo.
- Una réplica doblada reproduce su toma; la cara se mueve si la toma tiene una [sincronización labial](/es/voice/lipsync). Sin toma: <Ui i18n="panel.blueprintReader.voiceMissing" en="No voice in fr">Sin voz en es</Ui>.

## Páginas relacionadas {#related}

<PageCards pages="scenes/blueprints scenes/graph-export voice/voices voice/lipsync" />
