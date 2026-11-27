---
title: "Nombres de claves"
description: "Reglas de una ruta de clave: rechazo al crear, tolerancia al importar, bloqueo al exportar."
outline: [2, 3]
verified: "2.9.1"
---

# Nombres de claves

La ruta de una clave es su identificador: es lo que llama el código del juego.

```text
menu.options.audio
│    │       └─ la clave
│    └───────── una carpeta
└────────────── el espacio de nombres
```

- Una clave colocada en la raíz no tiene espacio de nombres: la exportación lo señala.
- La carpeta `__blueprints__` está reservada a las escenas.

## Rechazado al crear {#refused}

<DocShot id="key-naming/refused-path" alt="Ruta rechazada en la ventana Nueva clave" />

Mientras escribes la ruta <Zone for="key-naming/refused-path" n="1" />, el motivo del rechazo aparece debajo <Zone for="key-naming/refused-path" n="2" />.

| Rechazo | Ejemplo |
|---|---|
| Dos puntos seguidos | `menu..audio` |
| Punto al principio o al final | `.menu`, `menu.` |
| Espacio en el borde o alrededor de un punto | `menu. audio` |
| Carácter invisible | un espacio de no separación pegado desde una hoja de cálculo |
| Más de 512 caracteres | |
| Padre que ya es una clave | `menu.audio.volume` si `menu.audio` lleva un texto |
| Ruta existente, mayúsculas incluidas | `Menu.Audio` y `menu.audio` |
| En un espacio de nombres: `< > : " / \ \| ? *` | `ui:menu` |
| Nombre reservado por Windows | `con`, `aux`, `nul`, `com1`, `lpt1` |

::: warning Pérdidas evitadas
- Un padre que ya es clave: al exportar en objetos anidados, el texto del padre desaparecería.
- Las mayúsculas: `main.json` y `Main.json` son el mismo archivo en Windows y macOS.
:::

## Importación y exportación {#import-export}

| Momento | Ruta incorrecta |
|---|---|
| Creación | Rechazada, con el motivo. |
| Importación | Aceptada y señalada, para no perder ningún texto. Solo se descarta un segmento vacío. |
| Exportación | Bloqueada cuando un archivo sobrescribiría a otro. |

## Convenciones {#conventions}

- Nombra la ubicación, no el texto: `menu.pause.resume` sigue siendo correcto cuando el texto cambia.
- Usa un solo estilo de mayúsculas: algunos motores confunden `Start` y `start`.

Renombrar una clave no modifica el código del juego. Consulta [Escáner de código](/es/translation/code-scan).

## Páginas relacionadas {#related}

<PageCards pages="writing/keys-tree translation/localization translation/code-scan resources/good-practices" />
