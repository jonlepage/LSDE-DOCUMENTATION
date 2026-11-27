---
title: "Contextos"
description: "Declinar una clave por número, género u otro dato del juego, con los sufijos del motor."
outline: [2, 3]
verified: "2.9.1"
---

# Contextos

Una variante es una clave cuyo último segmento termina en un afijo: `menu.save_one`, `menu.save_female`. LSDE lee estos afijos como el motor i18n del juego.

Un proyecto nuevo recibe tres grupos: género, booleano y plural. Se ajustan en <Ui i18n="panel.projectSettings.title" en="Project settings">Ajustes del proyecto</Ui> → <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">Contextos</Ui>.

## Grupos {#groups}

<DocShot id="contexts/settings" alt="Sección Contextos: vista previa de una clave declinada y tres grupos" />

<ShotLegend for="contexts/settings">

1. La vista previa de una clave compuesta con cada grupo, y el número de claves con contexto del proyecto.
2. <Ui i18n="contextSettings.add" en="Add a group">Añadir un grupo</Ui>: un grupo vacío, o una plantilla (plurales, ordinales, género…).
3. <Ui i18n="contextSettings.enabled" en="Read this affix in keys">Leer este afijo en las claves</Ui>: sin marcar, estas claves se leen como claves normales.
4. El nombre corto, mostrado en las insignias, y el nombre del grupo.
5. El color del grupo, que se repite en sus insignias.
6. Subir, bajar, duplicar, eliminar. Eliminar un grupo no elimina ninguna clave.
7. Los valores: los afijos reconocidos.
8. El número de claves que llevan un afijo del grupo.
9. <Ui i18n="contextSettings.llmDescription" en="Description for the LLM">Descripción para el LLM</Ui>: lo que el grupo significa en este proyecto. Nunca llega al juego.
10. <Ui i18n="common.advanced" en="Advanced">Avanzado</Ui>: origen de los valores, separador, variante sin afijo.

</ShotLegend>

El orden de los grupos es el orden de los afijos en la clave. i18next espera el plural al final: `clave_male_one`.

### Avanzado {#advanced}

<DocShot id="contexts/advanced" alt="Grupo Plurales con sus ajustes avanzados desplegados" />

<ShotLegend for="contexts/advanced">

1. Los valores de un grupo CLDR, deducidos de los idiomas del proyecto.
2. <Ui i18n="common.values" en="Values">Valores</Ui>: <Ui i18n="contextSettings.sourceList" en="List written here">Lista escrita aquí</Ui>, <Ui i18n="contextSettings.sourceCldrCardinal" en="Language plurals (CLDR)">Plurales del idioma (CLDR)</Ui>, <Ui i18n="contextSettings.sourceCldrOrdinal" en="Language ordinals (CLDR)">Ordinales del idioma (CLDR)</Ui>.
3. <Ui i18n="common.separator" en="Separator">Separador</Ui>: lo que precede al afijo, `_` en i18next. Un punto se rechaza.
4. <Ui i18n="contextSettings.allowsAbsentValue" en="The variant without this affix is legitimate">La variante sin este afijo es legítima</Ui>: la clave sin afijo sirve de respaldo al motor.

</ShotLegend>

## Declinar una clave {#decline}

Clic derecho en una clave → <Ui i18n="keyMenu.createVariants" en="Create contexts…">Crear contextos…</Ui>.

<DocShot id="contexts/modal" alt="Ventana Crear contextos: una columna por grupo y la vista previa de las claves" />

<ShotLegend for="contexts/modal">

1. La casilla del grupo marca o desmarca todos sus valores.
2. <Ui i18n="contextVariants.absentValue" en="(none)">(ninguno)</Ui>: produce también la clave sin este afijo.
3. La vista previa de las claves creadas, existentes y eliminadas.
4. El botón cuenta lo que realmente se creará y eliminará.

</ShotLegend>

Marcar crea una variante, desmarcar la elimina. Las variantes que contienen texto se señalan antes de la eliminación.

## Árbol y editor {#display}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="contexts/tree" alt="Árbol de claves: una clave base y sus variantes de plural desplegadas" />
</template>

<ShotLegend for="contexts/tree">

1. La insignia de una clave base: letra del grupo y número de variantes. Un clic las despliega.
2. Las variantes, colocadas bajo su clave base.
3. Otra clave base, con sus variantes plegadas.

</ShotLegend>

Un clic derecho en una insignia despliega o pliega todas las claves.

</SideBySide>

<DocShot id="contexts/editor" alt="Editor de diálogo: una clave y sus variantes de plural apiladas en un bloque" />

<ShotLegend for="contexts/editor">

1. Los grupos cuyas variantes se muestran en los bloques.
2. Las variantes y los grupos de la clave.
3. El afijo de cada fila.

</ShotLegend>

## Reglas de lectura {#good-to-know}

- Solo cuenta el último segmento: en `menu.one.save`, `one` no es un plural.
- `menu.other` se lee como un plural, igual que la leerá el motor.
- Un grupo CLDR solo ofrece las categorías de los idiomas del proyecto: en inglés y en francés, `one`, `many` y `other`.

## Páginas relacionadas {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-naming translation/localization settings/project-settings" />
