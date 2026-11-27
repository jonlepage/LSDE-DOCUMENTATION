---
title: "Liens lsde://"
description: "Ouvrir une scène, une clé ou le lecteur de LSDE depuis un moteur, une page web ou un terminal."
outline: [2, 3]
verified: "2.9.1"
---

# Liens lsde://

Une adresse `lsde://` met LSDE au premier plan sur une scène ou une clé, sur le principe de `vscode://`. Les liens fonctionnent sous Windows.

Ils s'inscrivent une fois : <Ui i18n="common.help" en="Help">Aide</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Intégration Windows</Ui> → <Ui i18n="menuItem.registerDeepLinkProtocol" en="Register links">Inscrire les liens</Ui>. L'inscription se fait dans le registre de l'utilisateur, sans droits d'administrateur.

## Forme {#shape}

| Lien | Effet |
|---|---|
| `lsde://scene/sc_7f3a9k2m` | Ouvre la scène |
| `lsde://scene/sc_7f3a9k2m/DIALOG-002` | Ouvre la scène, sélectionne le bloc et cadre dessus |
| `lsde://play/sc_7f3a9k2m` | Lance le lecteur depuis le point de départ |
| `lsde://play/sc_7f3a9k2m/DIALOG-002` | Lance le lecteur à partir de ce bloc |
| `lsde://create/acte1/foret/entree` | Crée la scène vide et ses dossiers, ou l'ouvre si elle existe |
| `lsde://key/common.menu.play` | Sélectionne la clé ; la crée vide si elle manque |
| `lsde://key/common/menu/play` | La même chose : une barre vaut un point |
| `lsde://export` | Lance les exportateurs prêts, comme <kbd>Ctrl</kbd> + <kbd>E</kbd> |

- Le schéma et l'action ignorent la casse.
- Un identifiant de scène s'écrit `sc_` suivi de 8 caractères parmi `0-9` et `a-z`.
- Le nom de bloc est facultatif, comparé exactement, et encodé comme une adresse : `DIALOGUE%20A`.
- Une clé neuve suit les règles de [nommage](/fr/writing/key-naming).
- Les paramètres `?…` et l'ancre `#…` sont ignorés. Un lien fait 512 caractères au plus.

## Identifiants {#ids}

L'identifiant d'une scène ne change jamais, même quand on la renomme ou la déplace.

| Source | Accès |
|---|---|
| Arbre des clés | Clic droit sur la scène → <Ui i18n="keyMenu.copySceneId" en="Scene id">Identifiant de scène</Ui> |
| Code du jeu | Une constante par scène, écrite par l'[export](/fr/scenes/graph-export) |
| Agent MCP | Le champ `sceneId` de chaque scène |

Le nom d'un bloc (`DIALOG-002`) ne change pas et n'est jamais réutilisé.

## États {#states}

| Situation | Résultat |
|---|---|
| Liens non inscrits | Windows répond qu'aucune application n'ouvre ce lien |
| LSDE fermé | Windows lance LSDE ; le lien attend l'ouverture d'un projet |
| Aucun projet ouvert | Le lien s'applique au prochain projet ouvert |
| Scène absente | Avertissement ; rien ne bouge |
| Bloc absent | La scène s'ouvre avec un avertissement ; aucune lecture ne part |
| Lien mal formé | Avertissement ; le lien est ignoré |
| Plusieurs liens en attente | Seul le dernier s'applique |

Chaque lien laisse une ligne dans le journal d'événements. Un lien n'ouvre, ne ferme et ne recharge jamais de projet.

## Envoyer un lien {#send}

::: code-group

```csharp [Unity]
#if UNITY_EDITOR
using System;
using UnityEngine;

public static class LsdeLinks
{
    public static void Reveal(string sceneId, string blockName = null) =>
        Application.OpenURL(Build("scene", sceneId, blockName));

    public static void Play(string sceneId, string blockName = null) =>
        Application.OpenURL(Build("play", sceneId, blockName));

    static string Build(string action, string sceneId, string blockName) =>
        string.IsNullOrEmpty(blockName)
            ? $"lsde://{action}/{sceneId}"
            : $"lsde://{action}/{sceneId}/{Uri.EscapeDataString(blockName)}";
}
#endif
```

```gdscript [Godot]
func reveal_in_lsde(scene_id: String, block_name := "") -> void:
    var url := "lsde://scene/" + scene_id
    if block_name != "":
        url += "/" + block_name.uri_encode()
    OS.shell_open(url)
```

```cpp [Unreal Engine]
void RevealInLsde(const FString& SceneId, const FString& BlockName)
{
    FString Url = TEXT("lsde://scene/") + SceneId;
    if (!BlockName.IsEmpty())
    {
        Url += TEXT("/") + FGenericPlatformHttp::UrlEncode(BlockName);
    }
    FPlatformProcess::LaunchURL(*Url, nullptr, nullptr);
}
```

```powershell [Terminal]
Start-Process "lsde://play/sc_7f3a9k2m/DIALOG-002"
Start-Process "lsde://key/common.menu.play"
# cmd : start "" "lsde://play/sc_7f3a9k2m/DIALOG-002"
```

```html [Page web]
<a href="lsde://scene/sc_7f3a9k2m/DIALOG-002">Voir dans LSDE</a>
```

:::

Pour créer la scène d'un endroit du jeu, le moteur envoie `create`, puis `export` pour obtenir la constante de la nouvelle scène.

## Sécurité {#security}

- `scene` et `play` montrent. `create` et `key` ajoutent une scène ou une clé vide, jamais de texte. `export` écrit ce que <kbd>Ctrl</kbd> + <kbd>E</kbd> écrirait.
- Un lien ne porte jamais de chemin de fichier, et aucun port n'écoute.
- Sans projet ouvert, rien ne se passe.
- Modifier ou supprimer passe par le [MCP](/fr/ai/mcp), protégé par un jeton.

Si les liens ne répondent plus, ou si LSDE a été déplacé, réinscrivez-les. Avec plusieurs copies, la dernière inscrite reçoit les liens.

## Pages liées {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader scenes/graph-export integration/unity ai/mcp" />
