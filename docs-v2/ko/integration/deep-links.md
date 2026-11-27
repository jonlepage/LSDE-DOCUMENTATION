---
title: "lsde:// 링크"
description: "엔진, 웹 페이지 또는 터미널에서 LSDE의 장면, 키, 리더를 엽니다."
outline: [2, 3]
verified: "2.9.1"
---

# lsde:// 링크

`lsde://` 주소는 `vscode://`와 같은 원리로 LSDE를 장면이나 키에 맞춰 맨 앞으로 가져옵니다. 링크는 Windows에서 작동합니다.

링크는 한 번만 등록합니다: <Ui i18n="common.help" en="Help">도움말</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Windows 통합</Ui> → <Ui i18n="menuItem.registerDeepLinkProtocol" en="Register links">링크 등록</Ui>. 등록은 사용자 레지스트리에 이루어지며, 관리자 권한이 필요 없습니다.

## 형식 {#shape}

| 링크 | 동작 |
|---|---|
| `lsde://scene/sc_7f3a9k2m` | 장면을 엽니다 |
| `lsde://scene/sc_7f3a9k2m/DIALOG-002` | 장면을 열고, 블록을 선택해 화면에 맞춥니다 |
| `lsde://play/sc_7f3a9k2m` | 시작점부터 리더를 실행합니다 |
| `lsde://play/sc_7f3a9k2m/DIALOG-002` | 이 블록부터 리더를 실행합니다 |
| `lsde://create/act1/forest/entrance` | 빈 장면과 그 폴더를 만들며, 장면이 이미 있으면 엽니다 |
| `lsde://key/common.menu.play` | 키를 선택합니다. 키가 없으면 빈 키로 만듭니다 |
| `lsde://key/common/menu/play` | 같은 동작입니다. 슬래시는 점과 같습니다 |
| `lsde://export` | <kbd>Ctrl</kbd> + <kbd>E</kbd>처럼 준비된 익스포터를 실행합니다 |

- 스킴과 동작은 대소문자를 구분하지 않습니다.
- 장면 식별자는 `sc_` 뒤에 `0-9`와 `a-z` 중 8자가 붙습니다.
- 블록 이름은 선택 사항이며, 정확히 비교하고, 주소처럼 인코딩합니다: `DIALOGUE%20A`.
- 새 키는 [키 이름 규칙](/ko/writing/key-naming)을 따릅니다.
- `?…` 매개변수와 `#…` 앵커는 무시됩니다. 링크는 최대 512자입니다.

## 식별자 {#ids}

장면의 식별자는 이름을 바꾸거나 옮겨도 절대 바뀌지 않습니다.

| 출처 | 확인 방법 |
|---|---|
| 키 트리 | 장면을 마우스 오른쪽 버튼으로 클릭 → <Ui i18n="keyMenu.copySceneId" en="Scene id">장면 ID</Ui> |
| 게임 코드 | [내보내기](/ko/scenes/graph-export)가 장면마다 쓰는 상수 |
| MCP 에이전트 | 각 장면의 `sceneId` 필드 |

블록 이름(`DIALOG-002`)은 바뀌지 않으며, 다시 쓰이지 않습니다.

## 상태 {#states}

| 상황 | 결과 |
|---|---|
| 링크가 등록되지 않음 | Windows가 이 링크를 여는 애플리케이션이 없다고 답합니다 |
| LSDE가 닫혀 있음 | Windows가 LSDE를 실행하고, 링크는 프로젝트가 열리기를 기다립니다 |
| 열린 프로젝트가 없음 | 링크는 다음에 여는 프로젝트에 적용됩니다 |
| 장면이 없음 | 경고가 나오고, 아무것도 바뀌지 않습니다 |
| 블록이 없음 | 경고와 함께 장면이 열리며, 재생은 시작되지 않습니다 |
| 잘못된 형식의 링크 | 경고가 나오고, 링크는 무시됩니다 |
| 대기 중인 링크가 여러 개 | 마지막 링크만 적용됩니다 |

링크마다 이벤트 로그에 한 줄이 남습니다. 링크는 프로젝트를 열거나, 닫거나, 다시 불러오지 않습니다.

## 링크 보내기 {#send}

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

```powershell [터미널]
Start-Process "lsde://play/sc_7f3a9k2m/DIALOG-002"
Start-Process "lsde://key/common.menu.play"
# cmd: start "" "lsde://play/sc_7f3a9k2m/DIALOG-002"
```

```html [웹 페이지]
<a href="lsde://scene/sc_7f3a9k2m/DIALOG-002">LSDE에서 보기</a>
```

:::

게임의 특정 위치에 해당하는 장면을 만들려면, 엔진이 `create`를 보낸 다음 `export`를 보내 새 장면의 상수를 받습니다.

## 보안 {#security}

- `scene`과 `play`는 보여 주기만 합니다. `create`와 `key`는 빈 장면이나 빈 키를 추가하며, 텍스트는 절대 추가하지 않습니다. `export`는 <kbd>Ctrl</kbd> + <kbd>E</kbd>가 쓸 내용을 씁니다.
- 링크에는 파일 경로가 절대 들어가지 않으며, 수신 대기하는 포트도 없습니다.
- 열린 프로젝트가 없으면 아무 일도 일어나지 않습니다.
- 수정이나 삭제는 토큰으로 보호되는 [MCP](/ko/ai/mcp)를 거칩니다.

링크가 더 이상 응답하지 않거나 LSDE를 옮겼다면 다시 등록하세요. 사본이 여러 개라면 마지막으로 등록한 사본이 링크를 받습니다.

## 관련 페이지 {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader scenes/graph-export integration/unity ai/mcp" />
