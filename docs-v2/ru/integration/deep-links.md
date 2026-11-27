---
title: "Ссылки lsde://"
description: "Открыть сцену, ключ или проигрыватель LSDE из движка, веб-страницы или терминала."
outline: [2, 3]
verified: "2.9.1"
---

# Ссылки lsde://

Адрес `lsde://` выводит LSDE на передний план на сцене или ключе, по принципу `vscode://`. Ссылки работают в Windows.

Их регистрируют один раз: <Ui i18n="common.help" en="Help">Справка</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Интеграция с Windows</Ui> → <Ui i18n="menuItem.registerDeepLinkProtocol" en="Register links">Зарегистрировать ссылки</Ui>. Регистрация выполняется в реестре пользователя, без прав администратора.

## Формат {#shape}

| Ссылка | Действие |
|---|---|
| `lsde://scene/sc_7f3a9k2m` | Открывает сцену |
| `lsde://scene/sc_7f3a9k2m/DIALOG-002` | Открывает сцену, выбирает блок и показывает его |
| `lsde://play/sc_7f3a9k2m` | Запускает проигрыватель с начальной точки |
| `lsde://play/sc_7f3a9k2m/DIALOG-002` | Запускает проигрыватель с этого блока |
| `lsde://create/act1/forest/entrance` | Создаёт пустую сцену и её папки или открывает её, если она есть |
| `lsde://key/common.menu.play` | Выбирает ключ; создаёт пустой ключ, если его нет |
| `lsde://key/common/menu/play` | То же самое: косая черта равна точке |
| `lsde://export` | Запускает готовые экспортёры, как <kbd>Ctrl</kbd> + <kbd>E</kbd> |

- Схема и действие нечувствительны к регистру.
- Идентификатор сцены записывается как `sc_` и 8 символов из `0-9` и `a-z`.
- Имя блока необязательно, сравнивается точно и кодируется как часть адреса: `DIALOGUE%20A`.
- Новый ключ следует правилам [именования](/ru/writing/key-naming).
- Параметры `?…` и якорь `#…` игнорируются. Длина ссылки не больше 512 символов.

## Идентификаторы {#ids}

Идентификатор сцены никогда не меняется, даже при переименовании или перемещении.

| Источник | Как получить |
|---|---|
| Дерево ключей | Правый щелчок по сцене → <Ui i18n="keyMenu.copySceneId" en="Scene id">Идентификатор сцены</Ui> |
| Код игры | Константа на каждую сцену, которую записывает [экспорт](/ru/scenes/graph-export) |
| Агент MCP | Поле `sceneId` каждой сцены |

Имя блока (`DIALOG-002`) не меняется и никогда не используется повторно.

## Состояния {#states}

| Ситуация | Результат |
|---|---|
| Ссылки не зарегистрированы | Windows сообщает, что нет приложения для этой ссылки |
| LSDE закрыт | Windows запускает LSDE; ссылка ждёт открытия проекта |
| Нет открытого проекта | Ссылка применяется к следующему открытому проекту |
| Сцена не найдена | Предупреждение; ничего не меняется |
| Блок не найден | Сцена открывается с предупреждением; воспроизведение не запускается |
| Неверная ссылка | Предупреждение; ссылка игнорируется |
| Несколько ссылок в ожидании | Применяется только последняя |

Каждая ссылка оставляет строку в журнале событий. Ссылка никогда не открывает, не закрывает и не перезагружает проект.

## Отправить ссылку {#send}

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

```powershell [Терминал]
Start-Process "lsde://play/sc_7f3a9k2m/DIALOG-002"
Start-Process "lsde://key/common.menu.play"
# cmd: start "" "lsde://play/sc_7f3a9k2m/DIALOG-002"
```

```html [Веб-страница]
<a href="lsde://scene/sc_7f3a9k2m/DIALOG-002">Открыть в LSDE</a>
```

:::

Чтобы создать сцену для места в игре, движок отправляет `create`, затем `export`, чтобы получить константу новой сцены.

## Безопасность {#security}

- `scene` и `play` только показывают. `create` и `key` добавляют пустую сцену или ключ, никогда текст. `export` записывает то же, что записал бы <kbd>Ctrl</kbd> + <kbd>E</kbd>.
- Ссылка никогда не содержит пути к файлу, и никакой порт не прослушивается.
- Без открытого проекта ничего не происходит.
- Изменение и удаление проходят через [MCP](/ru/ai/mcp), защищённый токеном.

Если ссылки перестали работать или LSDE был перемещён, зарегистрируйте их заново. При нескольких копиях ссылки получает последняя зарегистрированная.

## Связанные страницы {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader scenes/graph-export integration/unity ai/mcp" />
