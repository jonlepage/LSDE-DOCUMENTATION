---
title: "립싱크"
description: "테이크 속 소리의 시점, 음절별 보정, 게임의 입 모양, .lipsync.json 파일."
outline: [2, 3]
verified: "2.10.0"
---

# 립싱크

LSDE는 선택한 테이크에서 각 소리의 시점을 계산하고, 게임은 제공된 파일로 입 모양을 움직입니다. 기본적으로 계산은 컴퓨터에서 무료로 이루어집니다.

## 패널 {#panel}

<DocShot id="lipsync/panel" alt="립싱크 패널: 테이크, 엔진, 움직이는 얼굴, 타임라인, 재생" />

<ShotLegend for="lipsync/panel">

1. <Ui i18n="lipsync.take" en="Take">테이크</Ui>: 캐릭터, 언어, 부분별로 분석한 선택 테이크입니다.
2. 소리를 시간축에 배치하는 <Ui i18n="lipsync.calibration.engine" en="Engine">엔진</Ui>. <Ui i18n="lipsync.engineName.auto" en="Automatic (recommended)">자동 (권장)</Ui>은 사용할 수 있는 가장 좋은 엔진을 고릅니다.
3. 재생하는 동안 움직이는 얼굴과 텍스트.
4. 타임라인: 소리 크기, 단어, 음절, 입 모양, 호흡입니다. 마우스 휠로 확대/축소합니다.
5. 재생, <Ui i18n="lipsync.repeat" en="Loop">반복 재생</Ui>, 청취 속도(파일에는 영향 없음), 소리 크기.

</ShotLegend>

| 엔진 | 시점의 출처 |
|---|---|
| <Ui i18n="lipsync.engineName.provider" en="ElevenLabs — included">ElevenLabs — 포함됨</Ui> | ElevenLabs가 테이크와 함께 돌려주며, 추가 요금이 없습니다 |
| <Ui i18n="lipsync.engineName.alignment" en="ElevenLabs — standalone">ElevenLabs — 별도 요청</Ui> | 가져온 소리용 유료 정렬로, 자동으로 실행되지 않습니다 |
| <Ui i18n="lipsync.engineName.nativeGuided" en="Local, using the text">로컬 계산, 텍스트 사용</Ui> | 텍스트를 참고하는 LSDE 엔진 |
| <Ui i18n="lipsync.engineName.nativeFree" en="Local, without the text">로컬 계산, 텍스트 없이</Ui> | 신호만 사용합니다. 정확도는 낮지만 모든 언어에 쓸 수 있습니다 |

## 보정 {#corrections}

<DocShot id="lipsync/syllables" alt="음절 목록: 보정 버튼이 표시된 선택 음절" />

<ShotLegend for="lipsync/syllables">

1. 음절: 순서, 텍스트, 시점, 벌어짐입니다. 클릭하면 음절을 선택하고 재생 위치를 그곳으로 옮깁니다.
2. 이동: 20ms, 또는 그 음절과 뒤 음절을 함께 100ms. 마지막 버튼은 보정을 취소합니다.
3. 엔진이 고른 입 모양이 맞지 않을 때 바꾸는 입 모양.

</ShotLegend>

보정은 텍스트에 붙으므로 엔진을 바꿔도 남습니다. <Ui i18n="lipsync.correct.clearAll" en="Undo all">모두 취소</Ui>는 테이크의 모든 보정을 없앱니다.

## 캘리브레이션 {#calibration}

캘리브레이션은 표시된 대사를 조정합니다. 캐릭터의 기본값은 프로젝트 설정에서 그 음성 옆에 설정합니다.

| 설정 | 동작 |
|---|---|
| <Ui i18n="lipsync.calibration.blend" en="Responsiveness">반응 속도</Ui> | 한 모양에서 다른 모양으로 바뀌는 시간 |
| <Ui i18n="lipsync.calibration.amplitude" en="Amplitude">진폭</Ui> | 음량에 따라 입이 벌어지는 정도 |
| <Ui i18n="lipsync.calibration.closeGap" en="Close after">닫기 기준 시간</Ui> | 입을 닫게 하는 무음의 길이 |
| <Ui i18n="lipsync.calibration.offset" en="Offset">오프셋</Ui> | 트랙 전체를 시간축에서 옮깁니다 |
| <Ui i18n="lipsync.calibration.detectHeld" en="Detect held sounds">길게 끄는 소리 감지</Ui> | 비정상적으로 긴 모음을 찾아냅니다 |

세부 설정은 <Ui i18n="lipsync.calibration.placementGroup" en="Placement">배치</Ui>, <Ui i18n="lipsync.calibration.blinkGroup" en="Gaze">시선</Ui> 아래에 펼쳐집니다.

## 게임의 입 모양 {#mouths}

<Ui i18n="panel.projectSettings.title" en="Project settings">프로젝트 설정</Ui> → <Ui i18n="feature.voices" en="Voices">음성</Ui> → <Ui i18n="panel.projectSettings.sectionMouths" en="Mouths">입</Ui>.

<DocShot id="lipsync/mouths" alt="입 섹션: 사전, 테마, 시트 내보내기와 가져오기, 모양 그리드" />

<ShotLegend for="lipsync/mouths">

1. <Ui i18n="common.dictionary" en="Dictionary">사전</Ui>: 어떤 입 모양이 있고 각 모양이 어떤 소리를 맡는지 정합니다.
2. <Ui i18n="common.theme" en="Theme">테마</Ui>, 선 두께, 색상: 미리 보기의 그림이며, 제공되는 파일에는 영향이 없습니다.
3. 시트 <Ui i18n="mouths.exportSheet" en="Export">내보내기</Ui>, <Ui i18n="common.import" en="Import">가져오기</Ui>: 그림 소프트웨어에서 다시 그린 뒤 다시 가져옵니다.
4. 모양: 체크박스로 유지하거나 빼며, 그 아래에 소리가 나열됩니다. 뺀 모양의 소리는 다른 모양으로 넘어갑니다.

</ShotLegend>

| 사전 | 용도 |
|---|---|
| <Ui i18n="mouths.dictionaryName.prestonBlair9" en="Preston Blair · 9 shapes (2D cartoon)">Preston Blair · 9가지 모양 (2D 애니메이션)</Ui> | 2D 애니메이션. 기본값입니다 |
| <Ui i18n="mouths.dictionaryName.ovr15" en="Meta OVRLipSync · 15 visemes (3D rigs)">Meta OVRLipSync · 15가지 비짐 (3D 리그)</Ui> | Unity와 Unreal의 3D 캐릭터 |
| <Ui i18n="mouths.dictionaryName.azure22" en="Azure · 22 visemes (phonetic reference)">Azure · 22가지 비짐 (음성학 기준)</Ui> | 가장 세밀합니다 |

## 제공되는 파일 {#export}

계산한 트랙은 프로젝트에 저장됩니다. 프로젝트를 다시 열어도 다시 계산하지 않습니다. 엔진의 새 버전은 요청이 있을 때 한 번 다시 계산합니다.

오디오를 내보낼 때 계산한 테이크마다 소리 옆에 `<name>.lipsync.json` 파일이 생깁니다. 이 파일에는 시점, 텍스트, 세 가지 규칙의 입 모양이 들어 있습니다. [더빙](/ko/voice/voices#export)을 참고하세요.

## 관련 페이지 {#related}

<PageCards pages="voice/voices scenes/blueprint-reader scenes/graph-export integration/unity integration/runtime" />
