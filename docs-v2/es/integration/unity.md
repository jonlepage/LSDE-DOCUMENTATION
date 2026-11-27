---
title: "Unity"
description: "Unity Localization (CSV, XLIFF), escenas e interfaz C#, enlaces desde el editor de Unity."
outline: [2, 3]
verified: "2.9.1"
---

# Unity

LSDE lee y escribe los archivos del paquete [Unity Localization](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/index.html). Una tabla de Unity corresponde a un espacio de nombres.

## Archivos de idioma {#localization}

| Variante | Archivos | Detalles |
|---|---|---|
| `Unity [CSV]` | Uno por tabla, idiomas en columnas | Se escribe con BOM y CRLF. La columna `Id` se conserva en las propiedades de la clave |
| `Unity [XLIFF 2.0]` | Uno por idioma | El atributo `id` se conserva |
| `Unity [XLIFF 1.2]` | Uno por idioma | La versión que leen la mayoría de las agencias de traducción |

El número de entrada se conserva: una clave renombrada sigue siendo la misma entrada en Unity. Ajustes: [Localización](/es/translation/localization).

## Escenas {#scenes}

Las escenas se exportan en JSON `lsde-blueprints`, con una interfaz C# que lleva una constante por escena. El runtime LSDEDE para C# las reproduce en el juego. Consulta [Exportación de escenas](/es/scenes/graph-export), [Runtime LSDEDE](/es/integration/runtime).

## Enlaces {#deep-links}

`Application.OpenURL("lsde://scene/" + sceneId)` abre la escena en LSDE; `lsde://play/…` lanza el lector. Utilidad completa: [Enlaces lsde://](/es/integration/deep-links).

## Voces {#voices}

Las tomas seleccionadas se exportan como archivos de audio, con su `.lipsync.json` cuando la sincronización está calculada. Consulta [Doblaje](/es/voice/voices).

## Páginas relacionadas {#related}

<PageCards pages="translation/localization scenes/graph-export integration/runtime integration/deep-links voice/voices" />
