---
title: "Doblaje"
description: "Voces de los personajes, reparto de las réplicas, tomas generadas, procesamiento del sonido y exportación de audio."
outline: [2, 3]
verified: "2.10.0"
---

# Doblaje

Cada personaje asignado a una clave dice el texto con su propia voz; el juego elige quién habla en ejecución. Las voces vienen de ElevenLabs o de un servidor compatible con OpenAI, con tus claves.

## Voz de un personaje {#character}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ajustes del proyecto</Ui> → <Ui i18n="feature.voices" en="Voices">Voces</Ui> → <Ui i18n="panel.voiceSettings.actorVoices" en="Character voices">Voces de los personajes</Ui>.

<DocShot id="voices/character-voice" alt="Voces de los personajes: un personaje desplegado, con su voz, su velocidad y su instrucción de interpretación" />

<ShotLegend for="voices/character-voice">

1. La voz seleccionada, o <Ui i18n="common.noVoice" en="No voice">Ninguna voz</Ui>.
2. La voz, elegida en la lista del proveedor o escrita por su identificador.
3. <Ui i18n="panel.voices.speed" en="Speed">Velocidad</Ui>: `1` es el ritmo natural del modelo.
4. <Ui i18n="panel.voices.instructions" en="Instructions">Instrucciones</Ui>: la instrucción de interpretación enviada con el texto, para los modelos que la leen.

</ShotLegend>

- <Ui i18n="common.processing" en="Processing">Procesamiento</Ui> agrupa los filtros del sonido: tono, ecualizador, reverberación, eco…
- Las pestañas de idioma ajustan una voz por idioma. Un idioma sin ajustar hereda del idioma principal.
- La línea de prueba graba una muestra antes de dar la voz a todo el papel.
- Cada proveedor conserva sus propios ajustes; volver a uno los recupera.

## Panel {#panel}

<DocShot id="voices/panel" alt="Panel de las voces de una réplica: un personaje asignado, el idioma inglés grabado" />

<ShotLegend for="voices/panel">

1. Los personajes. Un clic asigna o quita un personaje en esta clave.
2. Un idioma: <Ui i18n="panel.voices.localeCount" en="1 line(s) to record">1 réplica(s) por grabar</Ui>, y el avance de las tomas seleccionadas.
3. La línea de un personaje, con el principio del texto.
4. Su voz solo para esta réplica.
5. Su procesamiento solo para esta réplica.

</ShotLegend>

- En una réplica de escena, el reparto es el del bloque en el lienzo.
- Una línea de color de acento señala un ajuste propio de la réplica. <Ui i18n="panel.voices.restoreDefaults" en="Back to this character's project default">Volver al valor por defecto del proyecto para este personaje</Ui> lo borra.
- En una carpeta, el panel enumera las tomas seleccionadas de todas sus claves. <Ui i18n="panel.voices.playFolder" en="Play the whole scene, in order">Escuchar la escena entera, en orden</Ui> las reproduce una tras otra.

## Toma {#takes}

<DocShot id="voices/take" alt="Una parte del texto y su toma: botones de generación, onda, receta de la toma" />

<ShotLegend for="voices/take">

1. <Ui i18n="panel.voices.generate" en="Generate this part">Generar esta parte</Ui>: una llamada al proveedor, de pago si el proveedor cobra.
2. <Ui i18n="panel.voices.improveForSpeech" en="Improve for TTS">Mejorar para TTS</Ui>: una tarea de LLM reescribe el texto para la voz. El texto de la clave no cambia.
3. <Ui i18n="panel.voices.importTake" en="Import an audio file for this chunk">Importar un archivo de audio para este fragmento</Ui>: una grabación hecha en otro lugar.
4. <Ui i18n="panel.voices.acceptTake" en="Check the take that ships to the game">Marcar la toma que va al juego</Ui>. Siguen el número, la fecha, la duración, el peso y la receta de la toma.
5. Escuchar la toma, con su procesamiento.

</ShotLegend>

- Una toma nunca se modifica: se genera otra.
- La primera toma se selecciona automáticamente.
- Varias tomas marcadas son variantes: el juego elige una al azar.
- Un texto largo se divide en partes en los marcadores, cada una con sus tomas. Los tokens de una categoría que [no se pronuncia](/es/writing/variables#category) no cortan: salen del texto dicho.

Una toma seleccionada pasa a <Ui i18n="panel.voices.outdated" en="outdated">obsoleta</Ui> cuando ya no dice lo que se oiría al regenerarla. El tooltip de la cabecera del personaje da los motivos:

| Motivo | Causa |
|---|---|
| <Ui i18n="panel.voices.stale" en="text changed">texto modificado</Ui> | El texto de la réplica ha cambiado desde la toma. |
| `Lise → Harry` | El personaje ya no tiene la misma voz en este proveedor. |
| <Ui i18n="panel.voices.pronunciationOutdated" en="pronunciation changed">pronunciación cambiada</Ui> | Una pronunciación del idioma contradice la toma. |

- En una carpeta, una clave obsoleta pasa a alerta, y la cabecera del idioma cuenta las tomas obsoletas.
- En la receta de una toma seleccionada, una voz que el personaje ya no tiene se escribe en naranja.
- Cambiar de proveedor, de modelo o de control deslizante no deja obsoleta ninguna toma. Una toma importada nunca lo está por su voz.

## Contexto de voz {#voice-context}

Una escena dividida en claves da entonaciones inconexas: cada réplica se envía sola al proveedor. El contexto de voz envía con cada toma los textos dichos justo antes. La voz los lee para su entonación, sin pronunciarlos.

Marca la propiedad <Ui i18n="metaField.voiceContext" en="Voice context">Contexto de voz</Ui> de una carpeta, en el panel [Propiedades](/es/writing/properties). Se aplica a todas las claves de la carpeta; cada clave conserva su propia toma.

| Dónde | Lo que va «antes» |
|---|---|
| En una carpeta | Las claves anteriores, en el orden del árbol de claves. |
| En una escena | Las réplicas anteriores, remontando las conexiones. Después de una opción, se remonta desde el bloque de opción. |
| Para una parte 2 o posterior | Los textos anteriores, y luego las partes anteriores de la misma clave. |

- El contexto remonta hasta reunir al menos 15 caracteres, empezando por la réplica más cercana.
- Los tokens se quitan: el contexto es el texto tal como lo dice la voz.
- Un asterisco al pie de una parte indica que se enviará un contexto; su tooltip lo muestra. Pasa a naranja cuando el modelo elegido rechaza el contexto.

::: warning Modelos que rechazan el contexto
En ElevenLabs, `eleven_v3` y `eleven_v3_conversational` rechazan el contexto; un servidor compatible con OpenAI nunca lo recibe. La toma se genera entonces sin contexto, tras un aviso que ofrece <Ui i18n="panel.voices.precedingContextWarningSilence" en="Don't warn again in this project">No volver a avisar en este proyecto</Ui>.
:::

## Pronunciaciones {#pronunciations}

Un clic derecho en una palabra enseña a la voz otra pronunciación, para todo el idioma; el texto escrito no cambia. La lista completa: <Ui i18n="panel.voices.pronunciations" en="Pronunciations of this language">Pronunciaciones de este idioma</Ui>.

## Exportación de audio {#export}

Las tomas seleccionadas se exportan con un exportador que marca <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">Archivos de audio</Ui>. <Ui i18n="panel.projectSettings.exporterVoiceNaming" en="File naming">Nombres de los archivos</Ui> compone el nombre de cada archivo. Consulta [Exportación de escenas](/es/scenes/graph-export).

- El sonido se exporta con su procesamiento.
- Un archivo ya escrito y sin cambios no se vuelve a escribir.
- La exportación de audio forma parte de los planes Professional, Enterprise y Education.

Las tomas se guardan en el `.lsde`. El proveedor se elige en [Proveedores de LLM](/es/ai/llm-providers).

## Páginas relacionadas {#related}

<PageCards pages="voice/lipsync writing/variables scenes/blueprints scenes/graph-export ai/llm-providers" />
