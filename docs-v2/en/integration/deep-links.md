---
title: "lsde:// links"
description: "Open a scene, a key or the LSDE reader from an engine, a web page or a terminal."
outline: [2, 3]
verified: "2.9.1"
---

# lsde:// links

An `lsde://` address brings LSDE to the foreground on a scene or a key, on the same principle as `vscode://`. The links work on Windows.

They are registered once: <Ui i18n="common.help">Help</Ui> → <Ui i18n="menuItem.windowsIntegration">Windows integration</Ui> → <Ui i18n="menuItem.registerDeepLinkProtocol">Register links</Ui>. Registration happens in the user's registry, without administrator rights.

## Shape {#shape}

| Link | Effect |
|---|---|
| `lsde://scene/sc_7f3a9k2m` | Opens the scene |
| `lsde://scene/sc_7f3a9k2m/DIALOG-002` | Opens the scene, selects the block and frames it |
| `lsde://play/sc_7f3a9k2m` | Starts the reader from the starting point |
| `lsde://play/sc_7f3a9k2m/DIALOG-002` | Starts the reader from this block |
| `lsde://create/act1/forest/entrance` | Creates the empty scene and its folders, or opens it if it exists |
| `lsde://key/common.menu.play` | Selects the key; creates it empty if it is missing |
| `lsde://key/common/menu/play` | The same: a slash counts as a dot |
| `lsde://export` | Runs the ready exporters, like <kbd>Ctrl</kbd> + <kbd>E</kbd> |

- The scheme and the action ignore case.
- A scene identifier is written `sc_` followed by 8 characters from `0-9` and `a-z`.
- The block name is optional, compared exactly, and encoded like an address: `DIALOGUE%20A`.
- A new key follows the [naming](/en/writing/key-naming) rules.
- The `?…` parameters and the `#…` anchor are ignored. A link is 512 characters at most.

## Identifiers {#ids}

A scene's identifier never changes, even when the scene is renamed or moved.

| Source | Access |
|---|---|
| Keys tree | Right-click the scene → <Ui i18n="keyMenu.copySceneId">Scene id</Ui> |
| Game code | One constant per scene, written by the [export](/en/scenes/graph-export) |
| MCP agent | The `sceneId` field of each scene |

A block's name (`DIALOG-002`) does not change and is never reused.

## States {#states}

| Situation | Result |
|---|---|
| Links not registered | Windows answers that no application opens this link |
| LSDE closed | Windows starts LSDE; the link waits for a project to open |
| No project open | The link applies to the next project opened |
| Scene not found | Warning; nothing moves |
| Block not found | The scene opens with a warning; no playback starts |
| Malformed link | Warning; the link is ignored |
| Several links waiting | Only the last one applies |

Each link leaves a row in the event log. A link never opens, closes or reloads a project.

## Send a link {#send}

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
# cmd: start "" "lsde://play/sc_7f3a9k2m/DIALOG-002"
```

```html [Web page]
<a href="lsde://scene/sc_7f3a9k2m/DIALOG-002">View in LSDE</a>
```

:::

To create the scene of a place in the game, the engine sends `create`, then `export` to get the constant of the new scene.

## Security {#security}

- `scene` and `play` show. `create` and `key` add an empty scene or key, never text. `export` writes what <kbd>Ctrl</kbd> + <kbd>E</kbd> would write.
- A link never carries a file path, and no port listens.
- Without an open project, nothing happens.
- Modifying or deleting goes through [MCP](/en/ai/mcp), protected by a token.

If the links no longer respond, or if LSDE has been moved, register them again. With several copies, the last one registered receives the links.

## Related pages {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader scenes/graph-export integration/unity ai/mcp" />
