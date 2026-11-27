---
title: "Pantalla de bienvenida"
description: "Crear o abrir un proyecto, proyectos recientes, idioma de la interfaz y proyectos de demostración."
outline: [2, 3]
verified: "2.9.1"
---

# Pantalla de bienvenida

La pantalla que se muestra cuando no hay ningún proyecto abierto.

<DocShot id="welcome-screen/welcome" alt="Pantalla de bienvenida de LSDE" />

<ShotLegend for="welcome-screen/welcome">

1. Los dos idiomas de trabajo. El n.º 1 es el de la interfaz; <kbd>F1</kbd> intercambia los dos.
2. <Ui i18n="welcome.card.loadProject.title" en="Load a project">Cargar un proyecto</Ui>: abre un archivo `.lsde`.
3. <Ui i18n="welcome.card.newProject.title" en="New project">Nuevo proyecto</Ui>. Consulta [Primer proyecto](/es/getting-started/first-project).
4. <Ui i18n="welcome.card.demoProject.title" en="Demo project">Proyecto de demostración</Ui>
5. <Ui i18n="welcome.recent.title" en="Recent projects">Proyectos recientes</Ui>
6. <Ui i18n="welcome.whatsNew" en="What's new">Novedades</Ui>, <Ui i18n="feature.documentation" en="Documentation">Documentación</Ui>, <Ui i18n="welcome.support" en="Support">Soporte</Ui>.

</ShotLegend>

## Proyectos recientes {#recent}

| Acción | Efecto |
|---|---|
| <Ui i18n="welcome.recent.pin" en="Pin">Anclar</Ui> | Protege la entrada de <Ui i18n="welcome.recent.clear" en="Clear history (keeps pinned)">Vaciar el historial</Ui>. |
| <Ui i18n="welcome.recent.reveal" en="Show in folder">Abrir la ubicación</Ui> | Muestra el archivo en el explorador. |
| <Ui i18n="welcome.recent.forget" en="Remove from list">Quitar de la lista</Ui> | Borra la entrada. |

La lista no tiene límite. Una entrada cuyo archivo ha desaparecido se quita al hacer clic. La columna de versión indica la versión de LSDE que escribió el archivo.

## Demostraciones {#demo-projects}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="welcome-screen/demo-projects" alt="Ventana de los proyectos de demostración" />
</template>

1. La búsqueda <Zone for="welcome-screen/demo-projects" n="1" />, en el nombre y la descripción.
2. Los filtros por tecnología <Zone for="welcome-screen/demo-projects" n="2" />, combinables.
3. La tarjeta de un proyecto <Zone for="welcome-screen/demo-projects" n="3" />: tecnología, contenido, idiomas y versión.

El proyecto incluido nunca se modifica: el primer guardado pregunta dónde colocar tu copia.

</SideBySide>

Para añadir una demostración, coloca un `.lsde` en la carpeta indicada al pie de la ventana (<Ui i18n="common.revealFolder" en="Show folder">Mostrar la carpeta</Ui>).

## Páginas relacionadas {#related}

<PageCards pages="getting-started/first-project getting-started/project-file getting-started/license settings/app-settings" />
