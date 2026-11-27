---
title: "Unity"
description: "Unity Localization(CSV, XLIFF), 장면과 C# 인터페이스, Unity 에디터에서 여는 링크."
outline: [2, 3]
verified: "2.9.1"
---

# Unity

LSDE는 [Unity Localization](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/index.html) 패키지의 파일을 읽고 씁니다. Unity 테이블 하나가 네임스페이스 하나에 해당합니다.

## 언어 파일 {#localization}

| 변형 | 파일 | 세부 사항 |
|---|---|---|
| `Unity [CSV]` | 테이블마다 하나, 언어는 열로 | BOM과 CRLF로 씁니다. `Id` 열은 키의 속성에 보관됩니다 |
| `Unity [XLIFF 2.0]` | 언어마다 하나 | `id` 속성이 보관됩니다 |
| `Unity [XLIFF 1.2]` | 언어마다 하나 | 대부분의 번역 업체가 읽는 버전입니다 |

항목 번호가 보존되므로, 이름을 바꾼 키도 Unity에서는 같은 항목으로 남습니다. 설정: [현지화](/ko/translation/localization).

## 장면 {#scenes}

장면은 `lsde-blueprints` JSON으로 내보내며, 장면마다 상수 하나를 담은 C# 인터페이스가 함께 나갑니다. C#용 LSDEDE 런타임이 게임 안에서 장면을 재생합니다. [장면 내보내기](/ko/scenes/graph-export), [LSDEDE 런타임](/ko/integration/runtime)을 참고하세요.

## 링크 {#deep-links}

`Application.OpenURL("lsde://scene/" + sceneId)`는 LSDE에서 장면을 엽니다. `lsde://play/…`는 리더를 실행합니다. 전체 유틸리티: [lsde:// 링크](/ko/integration/deep-links).

## 음성 {#voices}

선택한 테이크는 오디오 파일로 내보내며, 립싱크를 계산했다면 `.lipsync.json`도 함께 나갑니다. [더빙](/ko/voice/voices)을 참고하세요.

## 관련 페이지 {#related}

<PageCards pages="translation/localization scenes/graph-export integration/runtime integration/deep-links voice/voices" />
