---
title: "lsde:// リンク"
description: "エンジン、ウェブページ、ターミナルから、LSDE のシーン、キー、リーダーを開きます。"
outline: [2, 3]
verified: "2.9.1"
---

# lsde:// リンク

`lsde://` アドレスは、`vscode://` と同じ仕組みで、LSDE を前面に出してシーンまたはキーを表示します。リンクは Windows で動作します。

リンクの登録は 1 回だけ行います：<Ui i18n="common.help" en="Help">ヘルプ</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Windows 統合</Ui> → <Ui i18n="menuItem.registerDeepLinkProtocol" en="Register links">リンクを登録する</Ui>。登録はユーザーのレジストリに行われ、管理者権限は不要です。

## 形式 {#shape}

| リンク | 動作 |
|---|---|
| `lsde://scene/sc_7f3a9k2m` | シーンを開きます |
| `lsde://scene/sc_7f3a9k2m/DIALOG-002` | シーンを開き、ブロックを選択して、そこに表示を合わせます |
| `lsde://play/sc_7f3a9k2m` | 開始点からリーダーを起動します |
| `lsde://play/sc_7f3a9k2m/DIALOG-002` | このブロックからリーダーを起動します |
| `lsde://create/act1/forest/entrance` | 空のシーンとそのフォルダーを作成します。シーンがある場合は開きます |
| `lsde://key/common.menu.play` | キーを選択します。キーがない場合は、空のキーを作成します |
| `lsde://key/common/menu/play` | 同じ動作です：スラッシュはドットと同じ扱いです |
| `lsde://export` | <kbd>Ctrl</kbd> + <kbd>E</kbd> と同じく、準備のできたエクスポーターを実行します |

- スキームとアクションは、大文字小文字を区別しません。
- シーンの識別子は、`sc_` に続く 8 文字で、`0-9` と `a-z` を使います。
- ブロック名は任意です。完全一致で比較され、URL と同じようにエンコードします：`DIALOGUE%20A`。
- 新しいキーは、[キーの命名](/ja/writing/key-naming)の規則に従います。
- パラメーター `?…` とアンカー `#…` は無視されます。リンクの長さは 512 文字までです。

## 識別子 {#ids}

シーンの識別子は、名前を変更しても、移動しても変わりません。

| 取得元 | 方法 |
|---|---|
| キーツリー | シーンを右クリック → <Ui i18n="keyMenu.copySceneId" en="Scene id">シーン ID</Ui> |
| ゲームのコード | [エクスポート](/ja/scenes/graph-export)が書き出す、シーンごとの定数 |
| MCP エージェント | 各シーンの `sceneId` フィールド |

ブロック名（`DIALOG-002`）は変わらず、再利用もされません。

## 状態 {#states}

| 状況 | 結果 |
|---|---|
| リンクが未登録 | このリンクを開くアプリがない、と Windows が応答します |
| LSDE が閉じている | Windows が LSDE を起動します。リンクは、プロジェクトが開くまで待機します |
| プロジェクトが開いていない | 次に開いたプロジェクトに、リンクが適用されます |
| シーンがない | 警告が表示されます。何も変わりません |
| ブロックがない | 警告とともにシーンが開きます。再生は始まりません |
| リンクの形式が正しくない | 警告が表示されます。リンクは無視されます |
| 複数のリンクが待機中 | 最後のリンクだけが適用されます |

リンクごとに、イベントログに 1 行が残ります。リンクがプロジェクトを開いたり、閉じたり、再読み込みしたりすることはありません。

## リンクの送信 {#send}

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

```powershell [ターミナル]
Start-Process "lsde://play/sc_7f3a9k2m/DIALOG-002"
Start-Process "lsde://key/common.menu.play"
# cmd: start "" "lsde://play/sc_7f3a9k2m/DIALOG-002"
```

```html [ウェブページ]
<a href="lsde://scene/sc_7f3a9k2m/DIALOG-002">LSDE で表示</a>
```

:::

ゲーム内のある場所のシーンを作るには、エンジンが `create` を送り、続けて `export` を送って、新しいシーンの定数を取得します。

## セキュリティ {#security}

- `scene` と `play` は表示するだけです。`create` と `key` は空のシーンまたはキーを追加し、テキストは追加しません。`export` は、<kbd>Ctrl</kbd> + <kbd>E</kbd> と同じものを書き出します。
- リンクにファイルのパスが含まれることはなく、待ち受けるポートもありません。
- プロジェクトが開いていない場合は、何も起きません。
- 変更や削除は、トークンで保護された [MCP](/ja/ai/mcp) を通して行います。

リンクが反応しなくなった場合や、LSDE を移動した場合は、登録し直してください。複数のコピーがある場合は、最後に登録したコピーがリンクを受け取ります。

## 関連ページ {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader scenes/graph-export integration/unity ai/mcp" />
