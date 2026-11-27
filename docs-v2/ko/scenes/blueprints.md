---
title: "블루프린트"
description: "연결된 블록으로 이루어진 장면: 블록 유형, 캔버스 조작, 자동 정렬."
outline: [2, 3]
verified: "2.9.1"
---

# 블루프린트

장면은 연결로 이어진 블록의 그래프입니다. 각 장면은 `__blueprints__` 아래의 폴더이고, 각 블록은 키(`DIALOG-001`)입니다.

## 화면 {#window}

<Ui i18n="layouts.factoryBlueprint" en="BLUEPRINT">블루프린트</Ui> 레이아웃은 장면을 만드는 데 필요한 모든 것을 모아 둡니다.

<DocShot id="blueprints/window" alt="블루프린트 레이아웃: 장면 트리, 캔버스, 속성, 대화 편집기" />

<ShotLegend for="blueprints/window">

1. 프로젝트의 장면과 그 블록.
2. 작업 열: <Ui i18n="panel.blueprints.actionTemplate" en="Create from a block template">블록 템플릿에서 만들기</Ui>, <Ui i18n="common.undo" en="Undo">실행 취소</Ui>, <Ui i18n="common.redo" en="Redo">다시 실행</Ui>, <Ui i18n="panel.blueprints.actionAi" en="Generate with AI">AI로 생성</Ui>, <Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">리더 열기</Ui>.
3. 장면의 블록 수(유형별).
4. 선택에 따라 바뀌는 단축키 안내. <kbd>H</kbd>로 숨깁니다.
5. <Ui i18n="panel.blueprints.settingsTitle" en="Graph settings">그래프 설정</Ui>: 그리드, 자석 맞춤, 관성, 연결, 미니맵, 이미지로 내보내기.
6. 장면의 <Ui i18n="panel.blueprints.layoutsTitle" en="Auto layouts">자동 정렬</Ui>.
7. 선택한 블록의 속성과 모든 언어의 텍스트.

</ShotLegend>

## 블록 {#blocks}

<DocShot id="blueprints/scene" alt="블록 다섯 개로 된 장면: 대사 하나, 선택지가 두 개인 선택, 응답 두 개, 메모 하나" />

| 키 | 유형 | 내용 | 출구 |
|---|---|---|---|
| <kbd>D</kbd> | <Ui i18n="panel.blueprints.kindDialog" en="Dialogue">대화</Ui> | 번역된 대사 하나와 그 대사를 말하는 캐릭터 | 하나 |
| <kbd>C</kbd> | <Ui i18n="panel.blueprints.kindChoice" en="Choice">선택</Ui> | 각각 번역된 플레이어의 선택지 | 선택지마다 하나 |
| <kbd>B</kbd> | <Ui i18n="panel.blueprints.kindCondition" en="Condition">조건</Ui> | 순서대로 검사하는 경우: 처음으로 참인 경우가 이깁니다 | 경우마다 하나 + 기본값 |
| <kbd>R</kbd> | <Ui i18n="panel.blueprints.kindRouter" en="Router">Router</Ui> | 모두 검사하는 경우: 참인 경우마다 자기 트랙을 실행합니다 | 경우마다 하나 + `then`, `catch` |
| <kbd>A</kbd> | <Ui i18n="panel.blueprints.kindAction" en="Action">액션</Ui> | 게임 엔진의 함수 호출 | `then`, `catch` |
| <kbd>N</kbd> | <Ui i18n="panel.blueprints.kindNote" en="Note">메모</Ui> | 팀을 위한 텍스트로, 절대 내보내지 않습니다 | 없음 |

- 블록을 선택한 상태에서는 새 블록이 그 블록의 활성 출구에 연결됩니다. 선택이 없으면 새 블록은 연결 없이 화면 가운데에 나타납니다.
- 삭제한 블록의 번호는 다시 쓰이지 않습니다.
- 장면의 이름을 바꾸면 그 블록들의 키 이름도 바뀝니다.
- 대사는 키 트리에 흐리게 표시됩니다. 그곳에서 번역하지만, 만들고 삭제하는 것은 캔버스에서 합니다.

## 조작 {#gestures}

| 조작 | 동작 |
|---|---|
| 마우스 휠 | 커서를 중심으로 확대/축소합니다 |
| 오른쪽 또는 가운데 버튼으로 드래그 | 화면을 이동합니다 |
| 마우스 오른쪽 클릭 | 마우스를 올린 개체의 메뉴를 엽니다 |
| 출구에서 드래그 | 연결을 끌어내며, 블록 위에서 놓습니다 |
| 블록 드래그 | 자석 맞춤과 안내선을 따라 선택 항목을 옮깁니다 |
| 두 번 클릭 | 마우스를 올린 대사나 선택지에 씁니다 |
| <kbd>F</kbd> | <Ui i18n="panel.blueprints.fit" en="Fit to content">내용에 맞추기</Ui> |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> · <kbd>Esc</kbd> · <kbd>Del</kbd> | 모두 선택 · 선택 해제 · 삭제 |
| <kbd>↑</kbd> <kbd>↓</kbd> | 선택한 블록의 <Ui i18n="panel.blueprints.hintPort" en="Active exit">활성 출구</Ui> |
| <kbd>←</kbd> <kbd>→</kbd> | 블록에서 블록으로 <Ui i18n="panel.blueprints.hintFollow" en="Follow the wires">연결선 따라가기</Ui> |
| <kbd>Ctrl</kbd> + 화살표 | <Ui i18n="panel.blueprints.hintNudge" en="Move the block">블록 이동</Ui> |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | 열린 장면 안에서만 실행 취소합니다 |

## 캔버스 메뉴 {#menu}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="blueprints/menu" alt="캔버스의 빈 곳을 마우스 오른쪽 버튼으로 클릭한 메뉴, 새로 만들기 하위 메뉴가 열림" />
</template>

<ShotLegend for="blueprints/menu">

1. <Ui i18n="panel.blueprints.newBlock" en="New">새로 만들기</Ui>: 커서 아래에 블록을 만듭니다.
2. 여섯 가지 블록 유형과 각각의 글자.

</ShotLegend>

같은 메뉴에서 <Ui i18n="panel.blueprints.snap" en="Snap to grid">그리드에 맞춤</Ui>, <Ui i18n="panel.blueprints.settingsMinimap" en="Minimap">미니맵</Ui>, <Ui i18n="panel.blueprints.settingsMainTrack" en="Main track number">메인 트랙 번호</Ui>, <Ui i18n="common.shortcuts" en="Shortcuts">단축키</Ui>를 켜고 끕니다.

</SideBySide>

## 자동 정렬 {#layouts}

<SideBySide media="left" width="60px">
<template #media>
<DocShot id="blueprints/layouts" alt="자동 정렬 열" />
</template>

| 정렬 | 동작 |
|---|---|
| <Ui i18n="panel.blueprints.layoutFlow" en="Flow">흐름</Ui> | 교차가 가장 적도록 깊이별 열로 정렬합니다 |
| <Ui i18n="panel.blueprints.layoutTree" en="Tree">트리</Ui> | 분기마다 띠 하나를 할당합니다 |
| <Ui i18n="panel.blueprints.layoutLanes" en="Lanes">레인</Ui> | 캐릭터마다 자기 줄에 놓습니다 |
| <Ui i18n="common.grid" en="Grid">그리드</Ui> | 연결은 보지 않고 이름순으로 정렬합니다 |
| <Ui i18n="panel.blueprints.layoutCompact" en="Compact">밀집</Ui> | 배치는 유지하고 빈 공간을 없앱니다 |
| <Ui i18n="panel.blueprints.spaceIn" en="Tighten">좁히기</Ui>, <Ui i18n="panel.blueprints.spaceOut" en="Spread out">벌리기</Ui> | 모든 간격을 한 단계씩 바꿉니다 |

</SideBySide>

잠긴 블록은 절대 움직이지 않습니다. 다른 블록이 그 주위에 정렬됩니다.

## 관련 페이지 {#related}

<PageCards pages="scenes/blueprint-reader scenes/sequence-generation scenes/graph-export writing/variables writing/dialog-editor" />
