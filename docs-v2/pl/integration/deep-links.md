---
title: "Linki lsde://"
description: "Otwieranie sceny, klucza lub czytnika LSDE z silnika, strony WWW lub terminala."
outline: [2, 3]
verified: "2.9.1"
---

# Linki lsde://

Adres `lsde://` przenosi LSDE na pierwszy plan i otwiera scenę lub klucz, na wzór `vscode://`. Linki działają w systemie Windows.

Rejestruje się je raz: <Ui i18n="common.help" en="Help">Pomoc</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Integracja z Windows</Ui> → <Ui i18n="menuItem.registerDeepLinkProtocol" en="Register links">Zarejestruj linki</Ui>. Rejestracja odbywa się w rejestrze użytkownika, bez uprawnień administratora.

## Format {#shape}

| Link | Działanie |
|---|---|
| `lsde://scene/sc_7f3a9k2m` | Otwiera scenę |
| `lsde://scene/sc_7f3a9k2m/DIALOG-002` | Otwiera scenę, zaznacza blok i kadruje na nim widok |
| `lsde://play/sc_7f3a9k2m` | Uruchamia czytnik od punktu startowego |
| `lsde://play/sc_7f3a9k2m/DIALOG-002` | Uruchamia czytnik od tego bloku |
| `lsde://create/akt1/las/polana` | Tworzy pustą scenę i jej foldery albo otwiera ją, jeśli istnieje |
| `lsde://key/common.menu.play` | Zaznacza klucz; tworzy go pusty, jeśli go brakuje |
| `lsde://key/common/menu/play` | To samo: ukośnik jest równoważny kropce |
| `lsde://export` | Uruchamia gotowe eksportery, jak <kbd>Ctrl</kbd> + <kbd>E</kbd> |

- Schemat i akcja nie rozróżniają wielkości liter.
- Identyfikator sceny zapisuje się jako `sc_` i 8 znaków z zakresu `0-9` i `a-z`.
- Nazwa bloku jest opcjonalna, porównywana dokładnie i kodowana jak adres: `DIALOGUE%20A`.
- Nowy klucz podlega zasadom [nazewnictwa](/pl/writing/key-naming).
- Parametry `?…` i kotwica `#…` są ignorowane. Link ma najwyżej 512 znaków.

## Identyfikatory {#ids}

Identyfikator sceny nigdy się nie zmienia, nawet po zmianie nazwy lub przeniesieniu sceny.

| Źródło | Dostęp |
|---|---|
| Drzewo kluczy | Kliknij scenę prawym przyciskiem → <Ui i18n="keyMenu.copySceneId" en="Scene id">Identyfikator sceny</Ui> |
| Kod gry | Jedna stała na scenę, zapisywana przez [eksport](/pl/scenes/graph-export) |
| Agent MCP | Pole `sceneId` każdej sceny |

Nazwa bloku (`DIALOG-002`) się nie zmienia i nigdy nie jest używana ponownie.

## Stany {#states}

| Sytuacja | Wynik |
|---|---|
| Linki niezarejestrowane | Windows odpowiada, że żadna aplikacja nie otwiera tego linku |
| LSDE zamknięty | Windows uruchamia LSDE; link czeka na otwarcie projektu |
| Brak otwartego projektu | Link zostaje zastosowany do następnego otwartego projektu |
| Brak sceny | Ostrzeżenie; nic się nie zmienia |
| Brak bloku | Scena otwiera się z ostrzeżeniem; odtwarzanie się nie rozpoczyna |
| Nieprawidłowy link | Ostrzeżenie; link jest ignorowany |
| Kilka oczekujących linków | Stosowany jest tylko ostatni |

Każdy link zostawia wiersz w dzienniku zdarzeń. Link nigdy nie otwiera, nie zamyka ani nie przeładowuje projektu.

## Wysyłanie linku {#send}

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

```html [Strona WWW]
<a href="lsde://scene/sc_7f3a9k2m/DIALOG-002">Zobacz w LSDE</a>
```

:::

Aby utworzyć scenę dla miejsca w grze, silnik wysyła `create`, a potem `export`, aby otrzymać stałą nowej sceny.

## Bezpieczeństwo {#security}

- `scene` i `play` tylko pokazują. `create` i `key` dodają pustą scenę lub pusty klucz, nigdy tekst. `export` zapisuje to, co zapisałby <kbd>Ctrl</kbd> + <kbd>E</kbd>.
- Link nigdy nie zawiera ścieżki pliku i żaden port nie nasłuchuje.
- Bez otwartego projektu nic się nie dzieje.
- Modyfikowanie lub usuwanie odbywa się przez [MCP](/pl/ai/mcp), chroniony tokenem.

Jeśli linki przestają odpowiadać lub LSDE zostało przeniesione, zarejestruj je ponownie. Przy kilku kopiach linki otrzymuje ostatnio zarejestrowana.

## Powiązane strony {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader scenes/graph-export integration/unity ai/mcp" />
