---
title: "Godot"
description: "CSV de traducción de Godot, escenas e interfaz GDScript, enlaces desde el editor de Godot."
outline: [2, 3]
verified: "2.9.1"
---

# Godot

La variante `Godot [CSV]` escribe un archivo `<espacio>.csv` por espacio de nombres: una fila por clave, una columna por idioma. Godot lo carga mediante `TranslationServer`, y el juego lee una clave con `tr()`. [Formato de Godot](https://docs.godotengine.org/en/stable/tutorials/i18n/internationalizing_games.html).

## Archivos de idioma {#localization}

- La fila `?pluralrule` se ignora al importar.
- Las columnas `?context` y `?plural` no se escriben: un plural se exporta como claves separadas (`manzanas_one`, `manzanas_other`), una fila cada una. Consulta [Contextos](/es/writing/contexts).
- La importación y la exportación se ajustan en [Localización](/es/translation/localization).

## Escenas {#scenes}

Las escenas se exportan en JSON `lsde-blueprints`, con una interfaz GDScript que lleva una constante por escena. El runtime LSDEDE para GDScript las reproduce en el juego. Consulta [Exportación de escenas](/es/scenes/graph-export), [Runtime LSDEDE](/es/integration/runtime).

## Enlaces {#deep-links}

```gdscript
OS.shell_open("lsde://scene/" + scene_id)
```

Las demás acciones están en [Enlaces lsde://](/es/integration/deep-links).

## Páginas relacionadas {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
