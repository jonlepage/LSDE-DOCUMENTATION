---
title: "RPG Maker"
description: "RPG Maker MZ y MV: textos de los datos del juego, o archivos de traducción del plugin i18n de LEPASOFT."
outline: [2, 3]
verified: "2.9.1"
---

# RPG Maker

LSDE traduce los juegos de RPG Maker MZ y MV. VX Ace y las versiones anteriores no son compatibles: sus datos no están en JSON.

| Variante | Escribe |
|---|---|
| `MZ [I18N-LEPASOFT]` | Archivos en `data/i18n/<idioma>/`; los datos del juego quedan intactos |
| <Ui i18n="project.variant.rpgMakerMzGameData" en="MZ [GAME DATA]">MZ [DATOS DEL JUEGO]</Ui>, <Ui i18n="project.variant.rpgMakerMvGameData" en="MV [GAME DATA]">MV [DATOS DEL JUEGO]</Ui> | Los textos directamente en `data/` |

## Lectura {#read}

La importación apunta a la carpeta del proyecto de RPG Maker y extrae de ella:

- los mapas (`Map001.json`…), las tropas y los eventos comunes;
- la base de datos: héroes, clases, habilidades, objetos, armas, armaduras, enemigos, estados;
- los términos de `System.json`;
- en MZ, el nombre mostrado encima de la ventana de diálogo.

## Con el plugin {#plugin}

`MZ [I18N-LEPASOFT]` escribe una carpeta por idioma, que reproduce la estructura de los datos reducida a los textos. El idioma de referencia no se reescribe. El plugin: [LSDE_i18n.js](https://raw.githubusercontent.com/jonlepage/LSDE-RMMZ-I18N/refs/heads/main/dist/LSDE_i18n.js), que añade la elección del idioma en el juego.

Una nueva importación vuelve a leer juntos los datos del juego y las traducciones.

## Sin plugin {#game-data}

Los textos se reescriben en su lugar en `data/`, conservando el formato. El juego lleva entonces un solo idioma a la vez. Para probar sin tocar el juego: <Ui i18n="common.exportAs" en="Export as…">Exportar como…</Ui>.

## Páginas relacionadas {#related}

<PageCards pages="translation/localization getting-started/first-project translation/translate-with-llm translation/code-scan" />
