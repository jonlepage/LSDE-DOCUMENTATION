---
title: "Historial"
description: "Versiones anteriores de un texto, por idioma: comparar y restaurar todo o una parte."
outline: [2, 3]
verified: "2.9.1"
---

# Historial

Cada texto conserva sus versiones anteriores, idioma por idioma. Se guardan en el proyecto.

## Comparar y restaurar {#compare}

<DocShot id="text-history/compare" alt="Comparación entre el texto actual y una versión anterior, botones Cerrar y Restaurar" />

<ShotLegend for="text-history/compare">

1. La insignia: el idioma del texto donde está el cursor y su número de versiones. Cada clic retrocede una versión.
2. <Ui i18n="common.close" en="Close">Cerrar</Ui> sale de la comparación sin escribir nada.
3. <Ui i18n="common.restore" en="Restore">Restaurar</Ui> recupera la versión comparada.

</ShotLegend>

En verde lo que la restauración añadiría, en rojo lo que quitaría. Un clic en un cambio lo descarta: entonces solo se restaura una parte de la versión.

| Insignia | Estado |
|---|---|
| Apagada | <Ui i18n="panel.dialogEditor.historyNone" en="No earlier version for this text">Ninguna versión anterior para este texto</Ui> |
| `en 3` | El texto en inglés tiene tres versiones anteriores |
| `en 2/3` | La comparación está abierta en la segunda |

## Guardado de una versión {#when}

- Al salir de un texto modificado: toda la escritura forma una sola versión.
- Para una escritura sin teclado (propuesta aceptada, escena): tras un minuto sin cambios.
- Un texto idéntico a una versión ya conservada no se guarda dos veces.
- Una restauración también crea una versión, que se deshace como las demás.

## Ajustes {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ajustes del proyecto</Ui> → <Ui i18n="panel.projectSettings.sectionHistory" en="History">Historial</Ui>.

<DocShot id="text-history/settings" alt="Sección Historial de los ajustes del proyecto" />

<ShotLegend for="text-history/settings">

1. <Ui i18n="historySettings.keep" en="Keep text history">Guardar el historial de los textos</Ui>: apagado, ya no se conserva nada; lo existente se queda.
2. <Ui i18n="historySettings.maxPerText" en="Versions per text">Versiones por texto</Ui>: 20 por defecto, por clave y por idioma. Bajar este número elimina de inmediato las más antiguas.
3. <Ui i18n="historySettings.weightTitle" en="Weight">Lo que pesa</Ui>, y <Ui i18n="historySettings.clearAll" en="Forget everything">Olvidarlo todo</Ui>, que vacía el historial del proyecto sin confirmación.

</ShotLegend>

## Páginas relacionadas {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/pending-changes settings/project-settings" />
