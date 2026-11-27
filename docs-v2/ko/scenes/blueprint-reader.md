---
title: "장면 리더"
description: "게임처럼 장면을 재생합니다: 대화 상자, 선택, 실행 속성, 로그."
outline: [2, 3]
verified: "2.9.1"
---

# 장면 리더

리더는 게임 엔진처럼 열린 장면을 재생합니다. 리더는 프로젝트에 아무것도 쓰지 않습니다.

캔버스 작업 열의 <Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">리더 열기</Ui>로 엽니다. 재생은 선택한 블록에서 시작하며, 선택이 없으면 장면의 시작점(별)에서 시작합니다.

## 대사 {#line}

<DocShot id="blueprint-reader/line" alt="장면 리더: 캐릭터의 얼굴과 이름과 함께 표시된 대사, 그 아래의 로그" />

<ShotLegend for="blueprint-reader/line">

1. 재생과 정지. 바로 옆에 <Ui i18n="panel.blueprintReader.pause" en="Pause">일시 정지</Ui>가 있습니다.
2. <Ui i18n="panel.blueprintReader.back" en="Back to the previous line">이전 줄로 돌아가기</Ui>.
3. <Ui i18n="panel.blueprintReader.music" en="Load background music">배경 음악 불러오기</Ui>. 음악은 프로젝트에 들어가지 않습니다.
4. <Ui i18n="panel.blueprintReader.auto" en="Auto-advance">자동 진행</Ui>: 클릭을 기다리지 않고 다음 블록으로 넘어갑니다. `waitInput` 블록은 예외입니다.
5. <Ui i18n="panel.blueprintReader.natives" en="Native props">네이티브 props</Ui>: `delay`, `timeout`, `waitInput`, `isAsync`, `debug`, `waitForBlocks`를 적용합니다. 체크를 해제하면 한 단계씩 진행합니다.
6. <Ui i18n="panel.blueprintReader.speed" en="Reading speed, in characters per second">읽기 속도 (초당 글자 수)</Ui>.
7. <Ui i18n="panel.blueprintReader.language" en="Language played, in the reader only">재생 언어 (리더에서만)</Ui>.
8. 장면의 변수: 조건과 라우터가 읽는 게임 상태입니다.
9. 대화 상자: 얼굴, 캐릭터 이름, 대사.
10. 로그: 지나간 블록마다 경과 시간과 함께 한 줄씩 표시됩니다. 클릭하면 캔버스의 해당 블록으로 갑니다.

</ShotLegend>

| 조작 | 동작 |
|---|---|
| 표시 중에 클릭 | 대사 전체를 한 번에 표시합니다 |
| 다 표시된 대사에서 클릭 | 다음 블록으로 계속합니다 |
| 마우스 오른쪽 클릭 | 이전 줄로 돌아갑니다 |

## 선택 {#choice}

<DocShot id="blueprint-reader/choice" alt="선택 블록에 있는 장면 리더: 플레이어에게 제시된 선택지 두 개" />

<ShotLegend for="blueprint-reader/choice">

1. 재생 언어로 표시된 선택지. 클릭하면 그 출구로 갑니다.
2. 다른 선택지.
3. 로그에 표시된 현재 선택 블록.

</ShotLegend>

## 끝과 음성 {#good-to-know}

- 연결된 출구가 없는 블록에서는 재생이 멈춥니다: <Ui i18n="panel.blueprintReader.hintEnd" en="No wired exit: the run stops here.">연결된 출구가 없습니다. 여기서 멈춥니다.</Ui>
- 시작점이 없는 장면은 실행되지 않습니다. 캔버스에서 블록 하나를 진입점으로 표시하세요.
- 더빙된 대사는 테이크를 들려줍니다. 테이크에 [립싱크](/ko/voice/lipsync)가 있으면 얼굴이 움직입니다. 테이크가 없으면 <Ui i18n="panel.blueprintReader.voiceMissing" en="No voice in fr">fr 음성 없음</Ui>이 표시됩니다.

## 관련 페이지 {#related}

<PageCards pages="scenes/blueprints scenes/graph-export voice/voices voice/lipsync" />
