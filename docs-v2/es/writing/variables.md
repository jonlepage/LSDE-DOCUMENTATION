---
title: "Fichas"
description: "Personajes, objetos y lugares del juego: fichas, tags citados en el texto, categorías y roles."
outline: [2, 3]
verified: "2.10.0"
---

# Fichas

Una ficha describe un personaje, un objeto o un lugar, citado en el texto mediante un tag. Las fichas se gestionan en <Ui i18n="panel.projectSettings.title" en="Project settings">Ajustes del proyecto</Ui> → <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">Variables</Ui>.

## Lista {#list}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="variables/list" alt="Lista de las categorías y de las fichas" />
</template>

<ShotLegend for="variables/list">

1. <Ui i18n="common.category" en="Category">Categoría</Ui> crea una categoría.
2. <Ui i18n="panel.projectSettings.addCard" en="Card">Ficha</Ui> crea una ficha en la categoría seleccionada.
3. Una categoría, con el pictograma de su rol y su número de fichas.
4. Una ficha. Un doble clic la renombra; <kbd>Supr</kbd> la elimina, sin confirmación.

</ShotLegend>
</SideBySide>

| Clic derecho en | Menú |
|---|---|
| Una ficha | <Ui i18n="panel.references.findAll" en="Find all references">Buscar todas las referencias</Ui>, <Ui i18n="common.rename" en="Rename">Renombrar</Ui>, <Ui i18n="panel.projectSettings.deleteCard" en="Delete card">Eliminar la ficha</Ui> |
| Una categoría | <Ui i18n="panel.projectSettings.addCardHere" en="New card here">Nueva ficha aquí</Ui>, <Ui i18n="common.rename" en="Rename">Renombrar</Ui>, <Ui i18n="panel.projectSettings.deleteCategory" en="Delete category">Eliminar la categoría</Ui> |

Eliminar una categoría conserva sus fichas: pasan a <Ui i18n="panel.projectSettings.unclassified" en="Unfiled">Sin clasificar</Ui>.

## Ficha {#card}

<DocShot id="variables/card" alt="Detalle de una ficha: tags, clave del nombre, apariencia, nombre de exportación" />

<ShotLegend for="variables/card">

1. <Ui i18n="common.enabled" en="Active">Activa</Ui>. Sin marcar, la ficha deja de reconocerse: su token se muestra sin formato, y sale de las escenas y de las sugerencias.
2. <Ui i18n="panel.projectSettings.tagsLabel" en="Tags">Tags</Ui>: lo que cita el texto. Un tag es único, mayúsculas incluidas. Prefiere un identificador (`a1`) al nombre.
3. <Ui i18n="panel.projectSettings.nameKeyLabel" en="Name key">Clave del nombre</Ui>: la clave que lleva el nombre de la ficha en cada idioma.
4. <Ui i18n="panel.projectSettings.inlineIcon" en="Icon in text">Icono en el texto</Ui>: un emoji o una imagen que reemplaza el token en el editor. La imagen tiene prioridad sobre el emoji.
5. <Ui i18n="panel.projectSettings.portraitIcon" en="Card portrait">Retrato de la ficha</Ui>: la imagen de la tarjeta que se abre al pasar el ratón. Vacío, la tarjeta usa el icono del texto.
6. <Ui i18n="common.textColor" en="Text colour">Color del texto</Ui> y <Ui i18n="common.background" en="Background">Fondo</Ui> del token.
7. <Ui i18n="panel.projectSettings.extraLabel" en="Extra">Extra</Ui>: un texto libre, mostrado en la esquina superior derecha de la tarjeta.
8. <Ui i18n="panel.projectSettings.exportNameLabel" en="Export name">Nombre de exportación</Ui>: el nombre que recibe el juego. Vacío, es el primer tag.

</ShotLegend>

<DocShot id="variables/card-texts" alt="Propiedades, nota y directiva para el LLM de una ficha" />

<ShotLegend for="variables/card-texts">

1. <Ui i18n="common.properties" en="Properties">Propiedades</Ui>: los campos definidos por la categoría.
2. <Ui i18n="common.configure" en="Configure">Configurar</Ui> abre la categoría para ajustar sus propiedades.
3. <Ui i18n="common.note" en="Note">Nota</Ui>: un texto para el equipo, mostrado al pie de la tarjeta y en el detalle de las [sugerencias](/es/writing/suggestions).
4. <Ui i18n="panel.projectSettings.llmDirectiveLabel" en="LLM directive">Directiva para el LLM</Ui>: instrucciones para un LLM, como el tono del personaje. No se muestra en la tarjeta.

</ShotLegend>

## Categoría {#category}

<DocShot id="variables/category" alt="Detalle de una categoría: rol, propiedades de las fichas, nombres de exportación" />

<ShotLegend for="variables/category">

1. <Ui i18n="panel.projectSettings.categoryRole" en="Role in the software">Rol en el software</Ui>: decide dónde se usan las fichas (tabla de abajo).
2. La casilla muestra la propiedad en las tarjetas. Sin marcar, los valores se quedan.
3. El tipo de la propiedad: <Ui i18n="common.text" en="Text">Texto</Ui>, <Ui i18n="common.longText" en="Long text">Texto largo</Ui>, <Ui i18n="common.number" en="Number">Número</Ui>, <Ui i18n="panel.projectSettings.fieldTypeBoolean" en="Boolean">Booleano</Ui>, <Ui i18n="common.color" en="Colour">Color</Ui>.
4. El número de fichas que rellenan la propiedad.
5. Subir, bajar, eliminar. Una propiedad recreada con el mismo nombre recupera sus valores.
6. <Ui i18n="panel.projectSettings.addFieldButton" en="Property">Propiedad</Ui> añade una propiedad a todas las fichas de la categoría.
7. <Ui i18n="panel.projectSettings.exportNamesLabel" en="Export names">Nombres de exportación</Ui> de las fichas, usados si la categoría tiene un rol.

</ShotLegend>

| Rol | Uso |
|---|---|
| <Ui i18n="common.none" en="None">Ninguno</Ui> | Solo organización |
| <Ui i18n="panel.projectSettings.roleCharacters" en="Characters">Personajes</Ui> | Reparto de los bloques de escena y de las voces |
| <Ui i18n="panel.projectSettings.roleEmotions" en="Emotions">Emociones</Ui> | Vocabulario de los bloques de escena |
| <Ui i18n="panel.projectSettings.rolePlaces" en="Places">Lugares</Ui> | Escenario propuesto a la [generación de escenas](/es/scenes/sequence-generation) |

Bajo el rol, <Ui i18n="panel.projectSettings.categoryUnspoken" en="Not spoken">No se pronuncia</Ui> sirve para las marcas destinadas al motor, como `{{eye10:800}}`. Sus tokens ya no cortan las réplicas y salen del texto enviado a la voz; se quedan en el texto del juego.

Marcar la casilla vuelve obsoletas las tomas que contenían estos tokens. Consulta [Doblaje](/es/voice/voices#takes).

## En el texto {#in-text}

<DocShot id="variables/hover" alt="Tarjeta de una ficha abierta al pasar el ratón sobre un token en el editor" />

<ShotLegend for="variables/hover">

1. El token, mostrado con el icono de la ficha.
2. Los tags de la ficha.
3. Las propiedades rellenadas.
4. La nota de la ficha.
5. <Ui i18n="variableCard.usageCount" en="references in the project">referencias en el proyecto</Ui>: un clic abre el panel de las referencias.

</ShotLegend>

Al pasar el ratón sobre el token, la tarjeta se abre y luego se cierra. Con el cursor dentro del token, permanece abierta y admite clics.

Un proyecto nuevo cita una ficha mediante tres decoradores: `{{@a1}}`, `{{a1}}` y `{:a1}`. Consulta <Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">Decoradores</Ui>.

## Referencias {#references}

El panel <Ui i18n="panel.references.title" en="References">Referencias</Ui> enumera los lugares donde se cita una ficha, una línea por cita: la clave, el idioma y el fragmento del texto. Un clic en una línea lleva la clave al editor.

Se abre con un clic derecho en una ficha → <Ui i18n="panel.references.findAll" en="Find all references">Buscar todas las referencias</Ui>, o con el número de referencias al pie de su tarjeta. La lista se actualiza mientras escribes, y tiene tantas líneas como citas anuncia la tarjeta.

Solo se leen los textos de las claves: las notas, las propiedades y los campos de los bloques de escena no aparecen.

## Páginas relacionadas {#related}

<PageCards pages="writing/dialog-editor writing/suggestions scenes/blueprints scenes/sequence-generation voice/voices settings/project-settings" />
