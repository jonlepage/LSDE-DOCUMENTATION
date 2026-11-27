---
title: "Unreal Engine"
description: "Easy Localization, String Tables o Gettext PO, escenas e interfaz C++."
outline: [2, 3]
verified: "2.9.1"
---

# Unreal Engine

LSDE ofrece tres variantes, una por formato de texto de Unreal.

## Archivos de idioma {#localization}

| Variante | Archivos | Detalles |
|---|---|---|
| `Unreal Engine [Easy Localization]` | Uno para todos los idiomas | La columna `Namespace` va primero, los idiomas se escriben `lang-fr`, en CRLF. Plugin [UE4EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool) |
| `Unreal Engine [STRING TABLE CSV]` | `<idioma>/<espacio>.csv` | [String Tables](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-string-tables-for-text-in-unreal-engine) nativas. Los saltos de línea se escriben `\n` |
| `Unreal Engine [GETTEXT PO]` | `<idioma>/<espacio>.po` | [Localization Dashboard](https://dev.epicgames.com/documentation/en-us/unreal-engine/localization-overview-for-unreal-engine). La clave vive en `msgctxt` (`UI,menu.file`); los plurales del archivo se ignoran |

La importación y la exportación se ajustan en [Localización](/es/translation/localization).

## Escenas {#scenes}

Las escenas se exportan en JSON `lsde-blueprints`, con una interfaz C++ que lleva una constante por escena. El runtime LSDEDE para C++ las reproduce en el juego. Consulta [Exportación de escenas](/es/scenes/graph-export), [Runtime LSDEDE](/es/integration/runtime).

## Enlaces {#deep-links}

```cpp
FPlatformProcess::LaunchURL(*(TEXT("lsde://scene/") + SceneId), nullptr, nullptr);
```

Las demás acciones están en [Enlaces lsde://](/es/integration/deep-links).

## Páginas relacionadas {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
