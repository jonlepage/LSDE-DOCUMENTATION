---
title: "Unreal Engine"
description: "Easy Localization, String Tables ou Gettext PO, scènes et interface C++."
outline: [2, 3]
verified: "2.9.1"
---

# Unreal Engine

LSDE propose trois variantes, une par format de texte d'Unreal.

## Fichiers de langue {#localization}

| Variante | Fichiers | Détails |
|---|---|---|
| `Unreal Engine [Easy Localization]` | Un pour toutes les langues | La colonne `Namespace` vient en premier, les langues s'écrivent `lang-fr`, en CRLF. Greffon [UE4EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool) |
| `Unreal Engine [STRING TABLE CSV]` | `<langue>/<espace>.csv` | [String Tables](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-string-tables-for-text-in-unreal-engine) natives. Les sauts de ligne s'écrivent `\n` |
| `Unreal Engine [GETTEXT PO]` | `<langue>/<espace>.po` | [Localization Dashboard](https://dev.epicgames.com/documentation/en-us/unreal-engine/localization-overview-for-unreal-engine). La clé vit dans `msgctxt` (`UI,menu.file`) ; les pluriels du fichier sont ignorés |

L'import et l'export se règlent dans [Localisation](/fr/translation/localization).

## Scènes {#scenes}

Les scènes partent en JSON `lsde-blueprints`, avec une interface C++ qui porte une constante par scène. Le runtime LSDEDE pour C++ les joue dans le jeu. Voir [Export des scènes](/fr/scenes/graph-export), [Runtime LSDEDE](/fr/integration/runtime).

## Liens {#deep-links}

```cpp
FPlatformProcess::LaunchURL(*(TEXT("lsde://scene/") + SceneId), nullptr, nullptr);
```

Les autres actions sont dans [Liens lsde://](/fr/integration/deep-links).

## Pages liées {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
