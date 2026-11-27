---
title: "더빙"
description: "캐릭터의 음성, 대사 캐스팅, 생성된 테이크, 사운드 처리, 오디오 내보내기."
outline: [2, 3]
verified: "2.10.0"
---

# 더빙

키에 배정된 캐릭터는 저마다 자기 음성으로 텍스트를 말합니다. 누가 말할지는 게임이 실행 중에 고릅니다. 음성은 ElevenLabs나 OpenAI 호환 서버에서 여러분의 키로 가져옵니다.

## 캐릭터 음성 {#character}

<Ui i18n="panel.projectSettings.title" en="Project settings">프로젝트 설정</Ui> → <Ui i18n="feature.voices" en="Voices">음성</Ui> → <Ui i18n="panel.voiceSettings.actorVoices" en="Character voices">캐릭터 음성</Ui>.

<DocShot id="voices/character-voice" alt="캐릭터 음성: 펼친 캐릭터 하나와 그 음성, 속도, 연기 지시" />

<ShotLegend for="voices/character-voice">

1. 선택한 음성 또는 <Ui i18n="common.noVoice" en="No voice">음성 없음</Ui>.
2. 공급자의 목록에서 고르거나 식별자를 입력한 음성.
3. <Ui i18n="panel.voices.speed" en="Speed">속도</Ui>: `1`이 모델의 자연스러운 속도입니다.
4. <Ui i18n="panel.voices.instructions" en="Instructions">지시문</Ui>: 지시를 읽는 모델에 텍스트와 함께 보내는 연기 지시입니다.

</ShotLegend>

- <Ui i18n="common.processing" en="Processing">처리</Ui>에는 피치, 이퀄라이저, 리버브, 에코 같은 사운드 필터가 모여 있습니다.
- 언어 탭에서 언어마다 음성을 설정합니다. 설정하지 않은 언어는 기준 언어를 상속합니다.
- 시험 줄은 역할 전체에 음성을 주기 전에 샘플을 녹음합니다.
- 공급자마다 자기 설정을 유지하며, 그 공급자로 돌아가면 설정도 돌아옵니다.

## 패널 {#panel}

<DocShot id="voices/panel" alt="대사의 음성 패널: 배정된 캐릭터 하나, 녹음된 영어" />

<ShotLegend for="voices/panel">

1. 캐릭터. 클릭하면 이 키에 캐릭터를 배정하거나 뺍니다.
2. 언어: <Ui i18n="panel.voices.localeCount" en="1 line(s) to record">녹음할 대사 1개</Ui>와 선택한 테이크의 진행 상황입니다.
3. 캐릭터의 줄과 텍스트의 앞부분.
4. 이 대사에만 쓰는 캐릭터의 음성.
5. 이 대사에만 쓰는 캐릭터의 처리.

</ShotLegend>

- 장면의 대사에서는 캔버스에 있는 블록의 캐스팅을 따릅니다.
- 강조색 선은 대사 고유의 설정을 나타냅니다. <Ui i18n="panel.voices.restoreDefaults" en="Back to this character's project default">이 캐릭터의 프로젝트 기본값으로 되돌리기</Ui>는 그 설정을 지웁니다.
- 폴더에서는 패널이 모든 키의 선택한 테이크를 나열합니다. <Ui i18n="panel.voices.playFolder" en="Play the whole scene, in order">장면 전체를 순서대로 재생</Ui>은 그 테이크를 이어서 재생합니다.

## 테이크 {#takes}

<DocShot id="voices/take" alt="텍스트의 한 부분과 그 테이크: 생성 버튼, 파형, 테이크의 생성 정보" />

<ShotLegend for="voices/take">

1. <Ui i18n="panel.voices.generate" en="Generate this part">이 부분 생성</Ui>: 공급자를 한 번 호출하며, 공급자가 요금을 받으면 요금이 부과됩니다.
2. <Ui i18n="panel.voices.improveForSpeech" en="Improve for TTS">TTS용으로 개선</Ui>: LLM 작업이 음성용으로 텍스트를 다시 씁니다. 키의 텍스트는 바뀌지 않습니다.
3. <Ui i18n="panel.voices.importTake" en="Import an audio file for this chunk">이 부분에 오디오 파일 가져오기</Ui>: 다른 곳에서 만든 녹음입니다.
4. <Ui i18n="panel.voices.acceptTake" en="Check the take that ships to the game">게임에 넣을 테이크 선택</Ui>. 그 뒤로 테이크의 번호, 날짜, 길이, 용량, 생성 정보가 이어집니다.
5. 처리를 적용해 테이크를 듣습니다.

</ShotLegend>

- 테이크는 절대 수정되지 않습니다. 새 테이크를 생성합니다.
- 첫 번째 테이크는 자동으로 선택됩니다.
- 여러 테이크를 체크하면 변형이 되며, 게임이 그중 하나를 무작위로 고릅니다.
- 긴 텍스트는 표식에서 여러 부분으로 나뉘며, 부분마다 테이크가 있습니다. [발음하지 않는](/ko/writing/variables#category) 카테고리의 토큰은 텍스트를 나누지 않고, 말하는 텍스트에서 빠집니다.

선택한 테이크가 다시 생성했을 때 들릴 내용과 더 이상 같지 않으면 <Ui i18n="panel.voices.outdated" en="outdated">오래됨</Ui>이 됩니다. 캐릭터 헤더의 도구 설명이 그 이유를 알려 줍니다.

| 이유 | 원인 |
|---|---|
| <Ui i18n="panel.voices.stale" en="text changed">텍스트 변경됨</Ui> | 테이크 이후 대사의 텍스트가 바뀌었습니다. |
| `Lise → Harry` | 캐릭터가 이 공급자에서 더 이상 같은 음성을 쓰지 않습니다. |
| <Ui i18n="panel.voices.pronunciationOutdated" en="pronunciation changed">발음 변경됨</Ui> | 언어의 발음 설정 하나가 테이크와 맞지 않습니다. |

- 폴더에서는 오래된 키가 경고로 표시되고, 언어 헤더가 오래된 테이크의 수를 셉니다.
- 선택한 테이크의 생성 정보에서 캐릭터가 더 이상 쓰지 않는 음성은 주황색으로 표시됩니다.
- 공급자, 모델, 슬라이더를 바꿔도 테이크는 오래된 것이 되지 않습니다. 가져온 테이크는 음성 때문에 오래된 것이 되지 않습니다.

## 음성 컨텍스트 {#voice-context}

키로 나뉜 장면은 대사마다 따로 공급자에게 보내므로 억양이 끊깁니다. 음성 컨텍스트는 테이크마다 바로 앞에 말한 텍스트를 함께 보냅니다. 음성은 그 텍스트를 억양을 위해 읽기만 하고 소리 내어 말하지 않습니다.

[속성](/ko/writing/properties) 패널에서 폴더의 <Ui i18n="metaField.voiceContext" en="Voice context">음성 컨텍스트</Ui> 속성을 체크하세요. 이 속성은 폴더의 모든 키에 적용되며, 키마다 자기 테이크를 유지합니다.

| 위치 | “앞”에 해당하는 것 |
|---|---|
| 폴더 안 | 키 트리 순서에서 앞에 있는 키. |
| 장면 안 | 연결을 거슬러 올라간 앞쪽의 대사. 선택지 다음에서는 선택 블록부터 거슬러 올라갑니다. |
| 두 번째 이후의 부분 | 앞의 텍스트, 그다음 같은 키의 앞 부분. |

- 컨텍스트는 가장 가까운 대사부터 최소 15자가 모일 때까지 거슬러 올라갑니다.
- 토큰은 제거됩니다. 컨텍스트는 음성이 말하는 그대로의 텍스트입니다.
- 부분 아래쪽의 별표는 컨텍스트를 함께 보낸다는 표시이며, 도구 설명에 그 내용이 나옵니다. 선택한 모델이 컨텍스트를 거부하면 주황색으로 바뀝니다.

::: warning 컨텍스트를 거부하는 모델
ElevenLabs에서는 `eleven_v3`와 `eleven_v3_conversational`이 컨텍스트를 거부합니다. OpenAI 호환 서버에는 컨텍스트를 보내지 않습니다. 이때 테이크는 컨텍스트 없이 생성되며, 그 전에 <Ui i18n="panel.voices.precedingContextWarningSilence" en="Don't warn again in this project">이 프로젝트에서 다시 경고하지 않기</Ui>를 제안하는 경고가 나옵니다.
:::

## 발음 {#pronunciations}

단어를 마우스 오른쪽 버튼으로 클릭하면 언어 전체에 대해 음성에 다른 발음을 가르칩니다. 쓰인 텍스트는 바뀌지 않습니다. 전체 목록: <Ui i18n="panel.voices.pronunciations" en="Pronunciations of this language">이 언어의 발음</Ui>.

## 오디오 내보내기 {#export}

선택한 테이크는 <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">오디오 파일</Ui>을 체크한 익스포터로 내보냅니다. <Ui i18n="panel.projectSettings.exporterVoiceNaming" en="File naming">파일 이름 규칙</Ui>이 각 파일의 이름을 만듭니다. [장면 내보내기](/ko/scenes/graph-export)를 참고하세요.

- 사운드는 처리를 적용한 채로 내보냅니다.
- 이미 쓰였고 바뀌지 않은 파일은 다시 쓰지 않습니다.
- 오디오 내보내기는 Professional, Enterprise, Education 플랜에 포함됩니다.

테이크는 `.lsde`에 저장됩니다. 공급자는 [LLM 공급자](/ko/ai/llm-providers)에서 고릅니다.

## 관련 페이지 {#related}

<PageCards pages="voice/lipsync writing/variables scenes/blueprints scenes/graph-export ai/llm-providers" />
