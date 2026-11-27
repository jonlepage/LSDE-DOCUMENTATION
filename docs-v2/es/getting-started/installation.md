---
title: "Instalación"
description: "Descargar LSDE, instalarlo y actualizarlo."
outline: [2, 3]
verified: "2.9.1"
---

# Instalación

LSDE funciona en Windows.

## Instalar {#install}

<Steps>

1. Descarga el instalador en [lepasoft.com](https://lepasoft.com/es/software/ls-dialog-editor#download).
2. Ejecútalo y elige la carpeta de instalación.

</Steps>

Para abrir los `.lsde` con doble clic y aceptar los enlaces `lsde://`: <Ui i18n="common.help" en="Help">Ayuda</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Integración con Windows</Ui>.

El primer inicio pide una licencia o una prueba gratuita. Consulta [Licencia](/es/getting-started/license).

## Actualizar {#update}

Cuando existe una nueva versión, aparece una insignia en el pie de ventana. <Ui i18n="common.help" en="Help">Ayuda</Ui> → <Ui i18n="menuItem.checkUpdates" en="Check for updates">Buscar actualizaciones</Ui> abre la misma pantalla.

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="installation/update-screen" alt="Pantalla de actualización del software" />
</template>

<ShotLegend for="installation/update-screen">

1. <Ui i18n="update.installedVersion" en="Installed version">Versión instalada</Ui> y <Ui i18n="update.newVersion" en="New version">Nueva versión</Ui>.
2. Las versiones publicadas, con sus notas, su fecha y su tamaño.
3. <Ui i18n="update.option.checkAtStartup" en="Check on startup">Comprobar al iniciar</Ui> y <Ui i18n="update.option.offerPrereleases" en="Offer prereleases">Ofrecer preversiones</Ui>.

</ShotLegend>

</SideBySide>

| Botón | Efecto |
|---|---|
| <Ui i18n="update.installNow" en="Update now">Actualizar</Ui> | Descarga la versión, reemplaza los archivos en una terminal y reinicia LSDE. |
| <Ui i18n="update.ignoreThisVersion" en="Skip this version">Ignorar esta versión</Ui> | Esta versión ya no se ofrecerá. |
| <Ui i18n="common.later" en="Later">Más tarde</Ui> | La versión se ofrecerá en el próximo inicio. |

::: warning Licencia
Solo se instalan las versiones publicadas durante el periodo de actualizaciones de la licencia. Después, el botón pasa a ser <Ui i18n="update.renewToUpdate" en="Renew to update">Renovar para actualizar</Ui>.
:::

## Páginas relacionadas {#related}

<PageCards pages="getting-started/license getting-started/first-project getting-started/project-file integration/deep-links" />
