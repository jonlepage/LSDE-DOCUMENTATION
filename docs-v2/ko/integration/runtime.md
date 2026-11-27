---
title: "LSDEDE 런타임"
description: "내보낸 장면을 실행하는 엔진으로, TypeScript, C#, C++, GDScript로 제공됩니다."
outline: [2, 3]
verified: "2.9.1"
---

# LSDEDE 런타임

LSDEDE는 `lsde-blueprints` JSON을 불러와 게임 안에서 장면의 그래프를 따라갑니다. 화면 표시는 게임이 맡고, 런타임은 콜백 함수로 무엇을 표시할지 알려 줍니다. TypeScript, C#, C++, GDScript용이 있으며, 의존성이 없습니다.

## 입력 {#input}

| 파일 | 출처 |
|---|---|
| JSON 형식의 장면 | [장면 내보내기](/ko/scenes/graph-export) |
| 타입 인터페이스 | 익스포터의 옵션 |
| 언어별 텍스트 | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">텍스트 별도 쓰기</Ui> |

조건과 액션은 게임이 런타임에 제공하는 함수를 호출합니다.

## 역할 {#roles}

| | 역할 |
|---|---|
| LSDE | 그래프를 쓰고, 게임 없이 재생합니다([장면 리더](/ko/scenes/blueprint-reader)) |
| 런타임 | 게임 안에서 실제 값으로 같은 그래프를 따라갑니다 |
| 게임 | 대화 상자, 선택지, 초상화, 음성을 표시합니다 |

## 리소스 {#resources}

- [런타임 문서](https://jonlepage.github.io/LS-Dialog-Editor-Engine/)
- [LLM용 전체 가이드](https://jonlepage.github.io/LS-Dialog-Editor-Engine/llm-full-guide.txt)
- [TypeScript 데모](https://jonlepage.github.io/LSDEDE-DEMO-TS/)
- [Unity 데모](https://jonlepage.github.io/LSDEDE-runtime/)

## 관련 페이지 {#related}

<PageCards pages="scenes/graph-export scenes/blueprints scenes/blueprint-reader integration/unity integration/godot" />
