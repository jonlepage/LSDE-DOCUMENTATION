---
title: "Incoherencias"
description: "Tokens perdidos o de más en una traducción, comparada con el idioma principal: ajuste, marcas y filtro."
outline: [2, 3]
verified: "2.9.1"
---

# Incoherencias

LSDE compara cada traducción con el idioma principal y señala los tokens perdidos o de más. Solo se comparan los tokens de los decoradores que designan una clave o una ficha.

## Ajuste {#setting}

<Ui i18n="panel.appSettings.title" en="App settings">Ajustes globales</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">General</Ui> → <Ui i18n="appSettings.divergenceWatch" en="Cross-language inconsistencies">Incoherencias entre idiomas</Ui>. La vigilancia está desactivada por defecto.

<DocShot id="cross-language-checks/setting" alt="Grupo Incoherencias entre idiomas de los ajustes de la aplicación" />

<ShotLegend for="cross-language-checks/setting">

1. <Ui i18n="appSettings.divergenceWatchTokens" en="Flag tokens lost in translation">Señalar los tokens perdidos en la traducción</Ui> activa la vigilancia.
2. <Ui i18n="appSettings.divergenceLetterCase" en="Distinguish letter case">Distinguir las mayúsculas</Ui>: `(lia)` y `(Lia)` pasan a ser dos tokens distintos.

</ShotLegend>

## Editor {#editor}

<DocShot id="cross-language-checks/editor" alt="Bloque teñido de rojo: la traducción francesa ha perdido un token presente en el inglés" />

<ShotLegend for="cross-language-checks/editor">

1. La cabecera del bloque se vuelve roja.
2. La fila incorrecta. Su tooltip nombra la diferencia: <Ui i18n="panel.divergence.missing" en="fr — amount is missing">fr — falta amount</Ui>.
3. El token en cuestión, resaltado en el idioma principal.

</ShotLegend>

## Árbol de claves {#tree}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="cross-language-checks/tree" alt="Árbol de claves: un triángulo en la clave incorrecta" />
</template>

<ShotLegend for="cross-language-checks/tree">

1. El triángulo de la clave incorrecta. Su tooltip nombra las diferencias.

</ShotLegend>

El filtro <Ui i18n="panel.keysTree.filterDivergent" en="Language mismatch">Idiomas discordantes</Ui> muestra solo estas claves.

</SideBySide>

## Detalles {#good-to-know}

- Una traducción vacía nunca se señala: es una traducción que falta.
- Un decorador desactivado sale de la vigilancia.
- Si todos los idiomas están marcados, es el idioma principal el que ha perdido el token.

## Páginas relacionadas {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/translation-status settings/app-settings settings/project-settings" />
