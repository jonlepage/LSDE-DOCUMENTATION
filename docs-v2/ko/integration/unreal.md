---
title: "Unreal Engine"
description: "Easy Localization, String Tables 또는 Gettext PO, 장면과 C++ 인터페이스."
outline: [2, 3]
verified: "2.9.1"
---

# Unreal Engine

LSDE는 Unreal의 텍스트 형식마다 하나씩, 세 가지 변형을 제공합니다.

## 언어 파일 {#localization}

| 변형 | 파일 | 세부 사항 |
|---|---|---|
| `Unreal Engine [Easy Localization]` | 모든 언어에 하나 | `Namespace` 열이 맨 앞에 오고, 언어는 `lang-fr` 형태로 CRLF로 씁니다. 플러그인 [UE4EasyLocalizationTool](https://github.com/zompi2/UE4EasyLocalizationTool) |
| `Unreal Engine [STRING TABLE CSV]` | `<language>/<namespace>.csv` | 네이티브 [String Tables](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-string-tables-for-text-in-unreal-engine). 줄바꿈은 `\n`으로 씁니다 |
| `Unreal Engine [GETTEXT PO]` | `<language>/<namespace>.po` | [Localization Dashboard](https://dev.epicgames.com/documentation/en-us/unreal-engine/localization-overview-for-unreal-engine). 키는 `msgctxt`(`UI,menu.file`)에 들어가며, 파일의 복수형은 무시됩니다 |

가져오기와 내보내기는 [현지화](/ko/translation/localization)에서 설정합니다.

## 장면 {#scenes}

장면은 `lsde-blueprints` JSON으로 내보내며, 장면마다 상수 하나를 담은 C++ 인터페이스가 함께 나갑니다. C++용 LSDEDE 런타임이 게임 안에서 장면을 재생합니다. [장면 내보내기](/ko/scenes/graph-export), [LSDEDE 런타임](/ko/integration/runtime)을 참고하세요.

## 링크 {#deep-links}

```cpp
FPlatformProcess::LaunchURL(*(TEXT("lsde://scene/") + SceneId), nullptr, nullptr);
```

다른 동작은 [lsde:// 링크](/ko/integration/deep-links)에 있습니다.

## 관련 페이지 {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
