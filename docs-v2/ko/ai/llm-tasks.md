---
title: "LLM 작업"
description: "기본 제공 작업, 시스템 메시지, 프로젝트의 사용자 지정 작업, 함께 보내는 컨텍스트."
outline: [2, 3]
verified: "2.9.1"
---

# LLM 작업

작업은 게임 텍스트와 함께 LLM에 보내는 지시입니다. 응답은 제안으로 돌아옵니다. 화면에 표시된 텍스트가 그대로 전송됩니다.

## 기본 제공 작업 {#built-in}

| 작업 | 동작 |
|---|---|
| <Ui i18n="task.translate" en="Translate">번역</Ui> | 기준 언어를 바탕으로 그 줄의 언어를 씁니다 |
| <Ui i18n="task.correct" en="Correct">교정</Ui> | 맞춤법, 문법, 구두점을 고칩니다 |
| <Ui i18n="task.rewrite" en="Rewrite">다시 쓰기</Ui> | 의미는 유지하고 표현을 바꿉니다 |
| <Ui i18n="task.lengthen" en="Lengthen">늘리기</Ui> · <Ui i18n="task.shorten" en="Shorten">줄이기</Ui> | 고른 비율만큼 텍스트를 늘리거나 줄입니다 |
| <Ui i18n="task.continue" en="Continue">이어 쓰기</Ui> | 기존 텍스트를 이어받아 계속 씁니다 |
| <Ui i18n="task.fill" en="Fill in">채우기</Ui> | 키의 경로가 가리키는 텍스트를 씁니다 |
| <Ui i18n="task.compose" en="Compose">작성</Ui> | 프로젝트에 있는 내용을 바탕으로 텍스트를 씁니다 |
| <Ui i18n="task.annotate" en="Annotate">주석 달기</Ui> | 메모가 없는 대사에 메모를 씁니다 |

두 작업에는 전용 버튼이 있습니다: [요약](/ko/writing/key-summary), <Ui i18n="task.improveSpeech" en="Improve for TTS">TTS용으로 다듬기</Ui>([더빙](/ko/voice/voices)).

## 설정 {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">앱 설정</Ui> → <Ui i18n="common.aiTasks" en="AI tasks">AI 작업</Ui>. 이 설정은 모든 프로젝트에 적용됩니다.

<DocShot id="llm-tasks/built-in" alt="AI 작업 화면: 시스템 메시지, 작업 목록, 펼쳐진 번역 지시" />

<ShotLegend for="llm-tasks/built-in">

1. <Ui i18n="panel.appSettings.rulesTitle" en="System message">시스템 메시지</Ui>: 작업마다 함께 보내는 규칙입니다.
2. 수정할 수 있는 작업 지시와 그 단어 수, 토큰 수.
3. <Ui i18n="panel.appSettings.taskCopyRequest" en="Copy request">요청 복사</Ui>는 시스템 메시지를 포함한 전체 호출을 복사합니다.
4. <Ui i18n="common.reset" en="Reset">초기화</Ui>는 기본 제공 지시로 되돌립니다. 삼각형은 수정된 지시를 표시합니다.
5. <Ui i18n="panel.appSettings.taskEnabled" en="Offer this task">이 작업 제공</Ui>: 체크를 해제하면 작업이 메뉴에서 빠집니다.

</ShotLegend>

기본 제공 지시는 프랑스어로 되어 있으며, 모델은 그 줄의 언어로 응답합니다.

## 사용자 지정 작업 {#custom}

<Ui i18n="panel.projectSettings.title" en="Project settings">프로젝트 설정</Ui> → <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">사용자 지정 작업</Ui> → <Ui i18n="common.aiTask" en="AI task">AI 작업</Ui>. 사용자 지정 작업은 `.lsde`에 저장됩니다.

<DocShot id="llm-tasks/custom" alt="사용자 지정 작업: 이름, 설명, 토큰이 들어간 지시, 함께 보내는 컨텍스트" />

<ShotLegend for="llm-tasks/custom">

1. 메뉴에 표시되는 이름과 작업을 활성화하는 체크박스.
2. <Ui i18n="panel.projectSettings.customTaskRowNote" en="What it does">무엇을 하는가</Ui>: 메뉴에서 작업의 도구 설명입니다.
3. 토큰이 들어간 <Ui i18n="panel.projectSettings.customTaskRowInstruction" en="Instruction">지시</Ui>: `$key`, `$speaker`, `$sourceLang`, `$targetLang`, `$project`, `$note`.
4. <Ui i18n="panel.projectSettings.customTaskRowContext" en="Attached context">함께 보낼 컨텍스트</Ui>: 텍스트와 함께 보낼 내용과 토큰 추정치입니다.

</ShotLegend>

| 컨텍스트 | 용량 |
|---|---|
| <Ui i18n="customTask.contextKeyPath" en="The key path">키 경로</Ui>, <Ui i18n="customTask.contextMarkers" en="The text markers">본문의 마커</Ui> | 가벼움 |
| <Ui i18n="customTask.contextKeyProperties" en="The key properties">키의 속성</Ui>, <Ui i18n="customTask.contextSpeakerCard" en="The speaker's card">말하는 인물의 카드</Ui>, <Ui i18n="customTask.contextKeySummary" en="The key summary">키의 요약</Ui> | 보통 |
| <Ui i18n="customTask.contextOtherLocales" en="The other languages">다른 언어</Ui>, <Ui i18n="customTask.contextSiblingTexts" en="The neighbouring texts">이웃 본문</Ui> | 무거움 |
| <Ui i18n="customTask.contextProjectKeyPaths" en="The project key paths">프로젝트의 키 경로</Ui>, <Ui i18n="customTask.contextAllCards" en="Every card">모든 카드</Ui> | 매우 무거움 |

- 프로젝트가 제공할 수 없는 컨텍스트(캐릭터 없음, 요약 없음)는 빠집니다.
- 이름이나 지시가 없는 작업은 어떤 메뉴에도 나타나지 않으며, 작업 카드에 삼각형이 표시됩니다.

## 관련 페이지 {#related}

<PageCards pages="translation/translate-with-llm translation/pending-changes ai/llm-providers writing/key-summary voice/voices" />
