---
title: "Enlaces lsde://"
description: "Abrir una escena, una clave o el lector de LSDE desde un motor, una página web o una terminal."
outline: [2, 3]
verified: "2.9.1"
---

# Enlaces lsde://

Una dirección `lsde://` trae LSDE al primer plano en una escena o una clave, con el mismo principio que `vscode://`. Los enlaces funcionan en Windows.

Se registran una vez: <Ui i18n="common.help" en="Help">Ayuda</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Integración con Windows</Ui> → <Ui i18n="menuItem.registerDeepLinkProtocol" en="Register links">Registrar enlaces</Ui>. El registro se hace en el registro del usuario, sin derechos de administrador.

## Forma {#shape}

| Enlace | Efecto |
|---|---|
| `lsde://scene/sc_7f3a9k2m` | Abre la escena |
| `lsde://scene/sc_7f3a9k2m/DIALOG-002` | Abre la escena, selecciona el bloque y lo encuadra |
| `lsde://play/sc_7f3a9k2m` | Lanza el lector desde el punto de inicio |
| `lsde://play/sc_7f3a9k2m/DIALOG-002` | Lanza el lector a partir de ese bloque |
| `lsde://create/acto1/bosque/entrada` | Crea la escena vacía y sus carpetas, o la abre si existe |
| `lsde://key/common.menu.play` | Selecciona la clave; la crea vacía si falta |
| `lsde://key/common/menu/play` | Lo mismo: una barra equivale a un punto |
| `lsde://export` | Lanza los exportadores listos, como <kbd>Ctrl</kbd> + <kbd>E</kbd> |

- El esquema y la acción no distinguen mayúsculas.
- Un identificador de escena se escribe `sc_` seguido de 8 caracteres entre `0-9` y `a-z`.
- El nombre de bloque es opcional, se compara de forma exacta y se codifica como una dirección: `DIALOGUE%20A`.
- Una clave nueva sigue las reglas de [nombres de claves](/es/writing/key-naming).
- Los parámetros `?…` y el ancla `#…` se ignoran. Un enlace tiene como máximo 512 caracteres.

## Identificadores {#ids}

El identificador de una escena nunca cambia, aunque se renombre o se mueva.

| Origen | Acceso |
|---|---|
| Árbol de claves | Clic derecho en la escena → <Ui i18n="keyMenu.copySceneId" en="Scene id">Id de escena</Ui> |
| Código del juego | Una constante por escena, escrita por la [exportación](/es/scenes/graph-export) |
| Agente MCP | El campo `sceneId` de cada escena |

El nombre de un bloque (`DIALOG-002`) no cambia y nunca se reutiliza.

## Estados {#states}

| Situación | Resultado |
|---|---|
| Enlaces sin registrar | Windows responde que ninguna aplicación abre este enlace |
| LSDE cerrado | Windows lanza LSDE; el enlace espera a que se abra un proyecto |
| Ningún proyecto abierto | El enlace se aplica al próximo proyecto abierto |
| Escena ausente | Advertencia; no se mueve nada |
| Bloque ausente | La escena se abre con una advertencia; no se lanza ninguna lectura |
| Enlace mal formado | Advertencia; el enlace se ignora |
| Varios enlaces en espera | Solo se aplica el último |

Cada enlace deja una línea en el registro de eventos. Un enlace nunca abre, cierra ni recarga un proyecto.

## Enviar un enlace {#send}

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

```html [Página web]
<a href="lsde://scene/sc_7f3a9k2m/DIALOG-002">Ver en LSDE</a>
```

:::

Para crear la escena de un lugar del juego, el motor envía `create`, y luego `export` para obtener la constante de la nueva escena.

## Seguridad {#security}

- `scene` y `play` muestran. `create` y `key` añaden una escena o una clave vacía, nunca texto. `export` escribe lo que escribiría <kbd>Ctrl</kbd> + <kbd>E</kbd>.
- Un enlace nunca lleva una ruta de archivo, y ningún puerto escucha.
- Sin un proyecto abierto, no pasa nada.
- Modificar o eliminar pasa por el [MCP](/es/ai/mcp), protegido por un token.

Si los enlaces dejan de responder, o si LSDE se ha movido, vuelve a registrarlos. Con varias copias, la última registrada recibe los enlaces.

## Páginas relacionadas {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader scenes/graph-export integration/unity ai/mcp" />
