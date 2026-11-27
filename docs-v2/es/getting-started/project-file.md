---
title: "Archivo de proyecto"
description: "Contenido de un .lsde, guardado, copias de seguridad y copia para Git."
outline: [2, 3]
verified: "2.9.1"
---

# Archivo de proyecto

Un proyecto cabe en un archivo `.lsde`: claves, textos de todos los idiomas, propiedades, escenas, ajustes del proyecto, imágenes y tomas de voz.

Se quedan en el puesto: las preferencias (tema, fuente, disposición, idioma), las claves de API, la clave actual y las pestañas abiertas.

## Menú Archivo {#file-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="project-file/file-menu" alt="Menú Archivo" />
</template>

<ShotLegend for="project-file/file-menu">

1. <Ui i18n="menuItem.newProject" en="New project">Nuevo proyecto</Ui> <kbd>Ctrl</kbd> + <kbd>N</kbd>
2. <Ui i18n="menuItem.openProject" en="Open project…">Abrir un proyecto…</Ui> <kbd>Ctrl</kbd> + <kbd>O</kbd>
3. <Ui i18n="common.save" en="Save">Guardar</Ui> <kbd>Ctrl</kbd> + <kbd>S</kbd>
4. <Ui i18n="menuItem.saveAs" en="Save as…">Guardar como…</Ui> <kbd>Ctrl</kbd> + <kbd>Mayús</kbd> + <kbd>S</kbd>
5. <Ui i18n="menuItem.revealProject" en="Open the project folder">Abrir la ubicación del proyecto</Ui>
6. <Ui i18n="menuItem.closeProject" en="Close project">Cerrar el proyecto</Ui>

</ShotLegend>
</SideBySide>

El guardado es atómico: un corte durante la escritura deja intacto el archivo anterior.

## Cambios sin guardar {#unsaved}

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="project-file/unsaved-changes" alt="Pregunta antes de perder cambios" />
</template>

<ShotLegend for="project-file/unsaved-changes">

1. <Ui i18n="common.cancel" en="Cancel">Cancelar</Ui>: no cambia nada. <kbd>Esc</kbd> y la cruz hacen lo mismo.
2. <Ui i18n="modal.confirm.discard" en="Don't save">No guardar</Ui>: los cambios se pierden.
3. <Ui i18n="common.save" en="Save">Guardar</Ui>, y luego continuar. Un guardado fallido no cierra nada.

</ShotLegend>
</SideBySide>

## Copias de seguridad {#backups}

<Ui i18n="panel.appSettings.title" en="App settings">Ajustes globales</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">Copia de seguridad</Ui>:

| Ajuste | Efecto |
|---|---|
| <Ui i18n="appSettings.backupAutomatic">A intervalos regulares</Ui> | Copia el proyecto durante el trabajo, solo si ha cambiado. |
| <Ui i18n="appSettings.backupRoot">Ubicación</Ui> | La carpeta de las copias. Sin ubicación, no hay copias. |
| <Ui i18n="appSettings.backupInterval">Intervalo</Ui> | El tiempo entre dos copias. |
| <Ui i18n="appSettings.backupKept">Copias conservadas</Ui> | Por encima de este número, se elimina la copia más antigua. |
| <Ui i18n="appSettings.backupCaptureNow">Guardar copia ahora</Ui> | Hace una copia en el momento. |

::: warning
Una copia de seguridad no guarda el proyecto: <kbd>Ctrl</kbd> + <kbd>S</kbd> sigue siendo necesario.
:::

## Git {#git}

<Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> → <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">Copia descomprimida</Ui>: en cada guardado, el proyecto también se escribe como una carpeta de archivos legibles por Git, una subcarpeta por proyecto.

::: warning Carpeta gestionada por LSDE
Todo lo que no pertenece al proyecto se elimina de ella, salvo los archivos y carpetas cuyo nombre empieza por un punto.
:::

## Doble clic {#double-click}

Para abrir un `.lsde` con doble clic: <Ui i18n="common.help" en="Help">Ayuda</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Integración con Windows</Ui> → <Ui i18n="menuItem.registerProjectFileAssociation" en="Associate project files">Asociar archivos de proyecto</Ui>.

## Páginas relacionadas {#related}

<PageCards pages="getting-started/welcome-screen getting-started/v1-projects settings/app-settings translation/localization" />
