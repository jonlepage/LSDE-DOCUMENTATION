---
title: "lsde:// 链接"
description: "从引擎、网页或终端打开 LSDE 中的场景、键或播放器。"
outline: [2, 3]
verified: "2.9.1"
---

# lsde:// 链接

`lsde://` 地址会把 LSDE 切换到前台，并定位到某个场景或键，原理与 `vscode://` 相同。这些链接在 Windows 上可用。

链接只需注册一次：<Ui i18n="common.help" en="Help">帮助</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Windows 集成</Ui> → <Ui i18n="menuItem.registerDeepLinkProtocol" en="Register links">注册链接</Ui>。注册写入当前用户的注册表，不需要管理员权限。

## 格式 {#shape}

| 链接 | 作用 |
|---|---|
| `lsde://scene/sc_7f3a9k2m` | 打开场景 |
| `lsde://scene/sc_7f3a9k2m/DIALOG-002` | 打开场景，选中该块并将视图对准它 |
| `lsde://play/sc_7f3a9k2m` | 从起点启动播放器 |
| `lsde://play/sc_7f3a9k2m/DIALOG-002` | 从该块启动播放器 |
| `lsde://create/act1/forest/entrance` | 创建空场景及其文件夹；场景已存在时则打开它 |
| `lsde://key/common.menu.play` | 选中该键；键不存在时创建一个空键 |
| `lsde://key/common/menu/play` | 效果相同：斜杠等同于点 |
| `lsde://export` | 运行已就绪的导出器，与 <kbd>Ctrl</kbd> + <kbd>E</kbd> 相同 |

- 协议名和操作不区分大小写。
- 场景标识符写作 `sc_`，后跟 8 个取自 `0-9` 和 `a-z` 的字符。
- 块名称可选，按完全一致比较，并像网址一样编码：`DIALOGUE%20A`。
- 新建的键遵循[命名](/zh/writing/key-naming)规则。
- `?…` 参数和 `#…` 锚点会被忽略。链接最长 512 个字符。

## 标识符 {#ids}

场景的标识符永远不会改变，即使重命名或移动场景也是如此。

| 来源 | 获取方式 |
|---|---|
| 键树 | 右键单击场景 → <Ui i18n="keyMenu.copySceneId" en="Scene id">场景 ID</Ui> |
| 游戏代码 | 每个场景一个常量，由[导出](/zh/scenes/graph-export)写出 |
| MCP 智能体 | 每个场景的 `sceneId` 字段 |

块的名称（`DIALOG-002`）不会改变，也永远不会被重新使用。

## 状态 {#states}

| 情况 | 结果 |
|---|---|
| 链接未注册 | Windows 提示没有应用程序能打开此链接 |
| LSDE 未运行 | Windows 启动 LSDE；链接等待项目打开 |
| 没有打开的项目 | 链接作用于下一个打开的项目 |
| 场景不存在 | 显示警告；不做任何改动 |
| 块不存在 | 打开场景并显示警告；不启动播放 |
| 链接格式错误 | 显示警告；忽略该链接 |
| 有多个等待中的链接 | 只执行最后一个 |

每个链接都会在事件日志中留下一行。链接永远不会打开、关闭或重新加载项目。

## 发送链接 {#send}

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

```powershell [终端]
Start-Process "lsde://play/sc_7f3a9k2m/DIALOG-002"
Start-Process "lsde://key/common.menu.play"
# cmd: start "" "lsde://play/sc_7f3a9k2m/DIALOG-002"
```

```html [网页]
<a href="lsde://scene/sc_7f3a9k2m/DIALOG-002">在 LSDE 中查看</a>
```

:::

要为游戏中的某个位置创建场景，引擎先发送 `create`，再发送 `export` 以获得新场景的常量。

## 安全 {#security}

- `scene` 和 `play` 只负责显示。`create` 和 `key` 添加空场景或空键，从不写入文本。`export` 写出的内容与 <kbd>Ctrl</kbd> + <kbd>E</kbd> 相同。
- 链接中从不包含文件路径，也没有监听任何端口。
- 没有打开的项目时，什么都不会发生。
- 修改或删除需要通过受令牌保护的 [MCP](/zh/ai/mcp) 进行。

如果链接不再响应，或者 LSDE 被移动过，请重新注册。有多个副本时，最后注册的副本接收链接。

## 相关页面 {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader scenes/graph-export integration/unity ai/mcp" />
