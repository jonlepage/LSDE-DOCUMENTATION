---
title: "Primer proyecto"
description: "Crear un proyecto, comprobar sus idiomas, crear claves y exportar los archivos del juego."
outline: [2, 3]
verified: "2.9.1"
---

# Primer proyecto

Los pasos desde la pantalla de bienvenida hasta los archivos del juego. No se escribe nada en la carpeta del juego antes de la exportación.

## 1. Crear el proyecto {#create}

<DocShot id="first-project/new-project" alt="Ventana Crear un proyecto" />

<Ui i18n="welcome.card.newProject.title" en="New project">Nuevo proyecto</Ui> en la pantalla de bienvenida, y luego:

<Steps>

1. <Ui i18n="modal.newProject.nameLabel" en="Project name">Nombre del proyecto</Ui> <Zone for="first-project/new-project" n="1" />.
2. <Ui i18n="modal.newProject.popularLocales" en="Start with the most widely used languages">Empezar con los idiomas más extendidos</Ui> <Zone for="first-project/new-project" n="2" />: opcional.
3. Tecnología del juego <Zone for="first-project/new-project" n="3" />: fija el formato de los archivos.
4. <Ui i18n="modal.newProject.genresTitle" en="Project template">Plantilla de proyecto</Ui> <Zone for="first-project/new-project" n="4" />: los ajustes iniciales según el tipo de juego.
5. <Ui i18n="modal.newProject.variantTitle" en="Text format">Formato de los textos</Ui> <Zone for="first-project/new-project" n="5" />, si la tecnología ofrece varios.
6. <Ui i18n="common.create" en="Create">Crear</Ui> <Zone for="first-project/new-project" n="6" />.

</Steps>

El proyecto recibe los dos idiomas de trabajo de la pantalla de bienvenida. El n.º 1 pasa a ser el idioma de referencia.

## 2. Comprobar los idiomas {#languages}

<DocShot id="first-project/languages" alt="Idiomas del proyecto en el panel Localizaciones" />

Panel <Ui i18n="panel.localization.title" en="Localization">Localizaciones</Ui>:

1. <Ui i18n="panel.localization.referenceLocale" en="Main language">Idioma principal</Ui> <Zone for="first-project/languages" n="1" />: el idioma de referencia, desde el que se traduce.
2. <Ui i18n="panel.localization.addLocale" en="Install a language">Instalar un idioma</Ui> <Zone for="first-project/languages" n="2" />.
3. Idiomas del proyecto <Zone for="first-project/languages" n="3" />: arrastra para reordenar. El orden es el de las líneas del editor.

## 3. Crear las claves {#keys}

[Árbol de claves](/es/writing/keys-tree) → <Ui i18n="common.newKey" en="New key…">Nueva clave…</Ui>. Una ruta como `menu.options.audio` crea las carpetas que faltan.

::: warning Nombrar antes de crear
El código del juego llama a la clave por su ruta. Consulta [Nombres de claves](/es/writing/key-naming).
:::

## 4. Escribir {#write}

Selecciona una clave: el [editor de diálogo](/es/writing/dialog-editor) muestra una línea por idioma.

## 5. Exportar {#export}

<DocShot id="first-project/export" alt="Espacio de nombres, archivos por idioma y exportación" />

1. Para cada espacio de nombres <Zone for="first-project/export" n="1" />, indica la ruta del archivo de cada idioma <Zone for="first-project/export" n="2" />.
2. <Ui i18n="panel.localization.export" en="Export files">Exportar los archivos</Ui> <Zone for="first-project/export" n="3" />.

¿El juego ya tiene archivos? <Ui i18n="panel.localization.smartImport" en="Smart import">Importación inteligente</Ui> los lee. Consulta [Localización](/es/translation/localization).

## 6. Guardar {#save}

<kbd>Ctrl</kbd> + <kbd>S</kbd>. El primer guardado pregunta dónde colocar el `.lsde`. Consulta [Archivo de proyecto](/es/getting-started/project-file).

## Páginas relacionadas {#related}

<PageCards pages="writing/keys-tree writing/key-naming writing/dialog-editor translation/localization" />
