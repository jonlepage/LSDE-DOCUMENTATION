---
title: "Sincronización labial"
description: "Instantes de los sonidos de una toma, correcciones por sílaba, bocas del juego y archivo .lipsync.json."
outline: [2, 3]
verified: "2.10.0"
---

# Sincronización labial

LSDE calcula el instante de cada sonido de una toma seleccionada; el juego anima las bocas a partir del archivo entregado. Por defecto, el cálculo se hace en el puesto, sin coste.

## Panel {#panel}

<DocShot id="lipsync/panel" alt="Panel de sincronización labial: toma, motor, cara animada, cronología y reproducción" />

<ShotLegend for="lipsync/panel">

1. <Ui i18n="lipsync.take" en="Take">Toma</Ui>: la toma seleccionada que se analiza, por personaje, idioma y parte.
2. <Ui i18n="lipsync.calibration.engine" en="Engine">Motor</Ui> que coloca los sonidos en el tiempo. <Ui i18n="lipsync.engineName.auto" en="Automatic (recommended)">Automático (recomendado)</Ui> toma el mejor disponible.
3. La cara y el texto, animados durante la reproducción.
4. La cronología: nivel del sonido, palabras, sílabas, bocas, respiraciones. La rueda hace zoom.
5. La reproducción, <Ui i18n="lipsync.repeat" en="Loop">En bucle</Ui>, la velocidad de escucha (sin efecto en el archivo) y el nivel del sonido.

</ShotLegend>

| Motor | Origen de los instantes |
|---|---|
| <Ui i18n="lipsync.engineName.provider" en="ElevenLabs — included">ElevenLabs — incluida</Ui> | Devuelta por ElevenLabs con la toma, sin coste adicional |
| <Ui i18n="lipsync.engineName.alignment" en="ElevenLabs — standalone">ElevenLabs — genérica</Ui> | Una alineación de pago, para un sonido importado; nunca automática |
| <Ui i18n="lipsync.engineName.nativeGuided" en="Local, using the text">Cálculo local, con el texto</Ui> | El motor de LSDE, guiado por el texto |
| <Ui i18n="lipsync.engineName.nativeFree" en="Local, without the text">Cálculo local, sin el texto</Ui> | Solo la señal: menos precisa, válida para cualquier idioma |

## Correcciones {#corrections}

<DocShot id="lipsync/syllables" alt="Lista de las sílabas: una sílaba seleccionada, con sus gestos de corrección" />

<ShotLegend for="lipsync/syllables">

1. Una sílaba: posición, texto, instante y apertura. Un clic la selecciona y lleva la reproducción hasta ella.
2. Los desfases: 20 ms, o 100 ms para ella y las siguientes. El último botón anula la corrección.
3. La boca, cuando la del motor no es la correcta.

</ShotLegend>

Una corrección se vincula al texto: sobrevive a un cambio de motor. <Ui i18n="lipsync.correct.clearAll" en="Undo all">Anularlo todo</Ui> quita todas las correcciones de la toma.

## Calibración {#calibration}

La calibración ajusta la réplica mostrada. El valor por defecto de un personaje se ajusta en los ajustes del proyecto, junto a su voz.

| Ajuste | Efecto |
|---|---|
| <Ui i18n="lipsync.calibration.blend" en="Responsiveness">Reactividad</Ui> | El tiempo de paso de una forma a otra |
| <Ui i18n="lipsync.calibration.amplitude" en="Amplitude">Amplitud</Ui> | La apertura de la boca según el volumen |
| <Ui i18n="lipsync.calibration.closeGap" en="Close after">Cerrar tras</Ui> | La duración de silencio que cierra la boca |
| <Ui i18n="lipsync.calibration.offset" en="Offset">Desfase</Ui> | Desplaza toda la pista en el tiempo |
| <Ui i18n="lipsync.calibration.detectHeld" en="Detect held sounds">Detectar los sonidos sostenidos</Ui> | Localiza las vocales anormalmente largas |

Los ajustes finos se despliegan bajo <Ui i18n="lipsync.calibration.placementGroup" en="Placement">Colocación</Ui>, <Ui i18n="lipsync.calibration.blinkGroup" en="Gaze">Mirada</Ui>.

## Bocas del juego {#mouths}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ajustes del proyecto</Ui> → <Ui i18n="feature.voices" en="Voices">Voces</Ui> → <Ui i18n="panel.projectSettings.sectionMouths" en="Mouths">Bocas</Ui>.

<DocShot id="lipsync/mouths" alt="Sección Bocas: diccionario, tema, exportación e importación de la plancha, cuadrícula de las formas" />

<ShotLegend for="lipsync/mouths">

1. <Ui i18n="common.dictionary" en="Dictionary">Diccionario</Ui>: qué bocas existen y qué sonidos cubre cada una.
2. <Ui i18n="common.theme" en="Theme">Tema</Ui>, grosor del trazo y colores: el dibujo de la vista previa, sin efecto en el archivo entregado.
3. <Ui i18n="mouths.exportSheet" en="Export">Exportar</Ui>, <Ui i18n="common.import" en="Import">Importar</Ui> la plancha: se vuelve a dibujar en un programa de dibujo y luego se vuelve a importar.
4. Una forma: su casilla la conserva o la quita, y sus sonidos se enumeran debajo. Una forma quitada envía sus sonidos a otra.

</ShotLegend>

| Diccionario | Uso |
|---|---|
| <Ui i18n="mouths.dictionaryName.prestonBlair9" en="Preston Blair · 9 shapes (2D cartoon)">Preston Blair · 9 formas (dibujos animados 2D)</Ui> | Los dibujos animados 2D; el valor por defecto |
| <Ui i18n="mouths.dictionaryName.ovr15" en="Meta OVRLipSync · 15 visemes (3D rigs)">Meta OVRLipSync · 15 visemas (rigs 3D)</Ui> | Los personajes 3D de Unity y de Unreal |
| <Ui i18n="mouths.dictionaryName.azure22" en="Azure · 22 visemes (phonetic reference)">Azure · 22 visemas (referencia fonética)</Ui> | El más fino |

## Archivo entregado {#export}

Las pistas calculadas se guardan en el proyecto: volver a abrir un proyecto no las recalcula. Una nueva versión del motor las recalcula una vez, a petición.

En la exportación de audio, cada toma calculada recibe un archivo `<nombre>.lipsync.json` junto a su sonido. Lleva los instantes, el texto y las bocas en las tres convenciones. Consulta [Doblaje](/es/voice/voices#export).

## Páginas relacionadas {#related}

<PageCards pages="voice/voices scenes/blueprint-reader scenes/graph-export integration/unity integration/runtime" />
