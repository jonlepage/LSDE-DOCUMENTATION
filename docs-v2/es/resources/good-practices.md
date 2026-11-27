---
title: "Buenas prácticas"
description: "Nombres de claves, textos traducibles, contexto para traductores y LLM, proyecto mantenido con el repositorio del juego."
outline: [2, 3]
verified: "2.9.1"
---

# Buenas prácticas

## Claves {#keys}

- Una ruta que se entiende sin el código: `ui.menus.new_game.label`. La tarea <Ui i18n="task.fill" en="Fill in">Rellenar</Ui> la usa para escribir el texto.
- El primer segmento es el espacio de nombres: se convierte en el archivo de idioma. Consulta [Nombres de claves](/es/writing/key-naming).
- Una clave se escribe completa en el código: `` t(`items.${id}.name`) `` escapa al [escáner](/es/translation/code-scan). Una tabla que asocia cada valor con su clave completa conserva el vínculo.
- Un campo de datos con un nombre único, como `i18nKey`, se encuentra con una expresión; `key` designa cualquier cosa.

| Evitar | Defecto |
|---|---|
| `game.events.001` | Demasiado vago: ¿dónde se usa este evento? |
| `scenes.scenes_harbor.intro` | La ruta se repite |
| `ui.menus.new_game_label` | El último segmento junta dos datos |

## Textos {#writing}

- Una frase entera por clave: nunca dos claves puestas una tras otra, ni un texto cortado con `split()`. El orden de las palabras cambia de un idioma a otro.
- Un texto comprensible fuera de su pantalla: «Continuar al pago» en lugar de «Haz clic aquí».
- Marcadores con nombre, `{{count}}` en lugar de `{0}`. Una etiqueta lleva un identificador, `<img id=1/>`, nunca un estilo.
- Ni modismos ni juegos de palabras en un texto genérico.
- Los plurales y los géneros como variantes (`_one`, `_female`), no en el código: cada idioma escribe todas sus formas. Consulta [Contextos](/es/writing/contexts).

## Contexto {#context}

| Soporte | Contenido |
|---|---|
| [Nota](/es/writing/notes) | Lo que pasa y el tono de la réplica |
| [Propiedad](/es/writing/properties) | Una restricción de visualización, una captura de la pantalla |
| [Ficha](/es/writing/variables) | El personaje y su forma de hablar |
| [Tarea personalizada](/es/ai/llm-tasks#custom) | Los contextos adjuntos a la petición al LLM |

## Proyecto y repositorio {#project}

- Guarda el `.lsde` en el repositorio del juego, y marca <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">Copia descomprimida</Ui> para leer las diferencias en Git.
- Configura un exportador para el guardado: los archivos del juego siguen al proyecto. Consulta [Exportación de escenas](/es/scenes/graph-export).
- Activa la vigilancia de las [incoherencias](/es/translation/cross-language-checks): un token perdido se ve antes de llegar al juego.
- Valida las traducciones revisadas: ya no se modifican por error. Consulta [Aprobación](/es/translation/translation-status).
- Vuelve a importar los archivos del juego antes de crear las claves que el escáner indica como faltantes.

## Páginas relacionadas {#related}

<PageCards pages="writing/key-naming writing/contexts writing/notes translation/code-scan translation/cross-language-checks" />
