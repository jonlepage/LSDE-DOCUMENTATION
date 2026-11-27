---
title: "어시스턴트"
description: "내장 문서를 읽는 LLM에게 LSDE에 관해 묻습니다: 챕터, 프로젝트 컨텍스트, 모델."
outline: [2, 3]
verified: "2.9.1"
---

# 어시스턴트

어시스턴트는 내장 문서를 바탕으로 소프트웨어에 관한 질문에 답합니다. 어시스턴트는 프로젝트를 절대 수정하지 않습니다. <Ui i18n="common.help" en="Help">도움말</Ui> → <Ui i18n="panel.assistant.title" en="Assistant">어시스턴트</Ui>로 엽니다.

## 첫 화면 {#home}

<DocShot id="assistant/home" alt="어시스턴트 창: 추천 질문, 이전 대화, 질문 입력란" />

<ShotLegend for="assistant/home">

1. <Ui i18n="assistant.suggestionsTitle" en="Start here">시작하기 좋은 질문</Ui>: 바로 보낼 수 있는 질문입니다.
2. <Ui i18n="assistant.addChapterLabel" en="Chapters">챕터</Ui>는 대화 전체에 챕터를 고정하고, <Ui i18n="assistant.addProjectContextLabel" en="Project">프로젝트</Ui>는 프로젝트 컨텍스트를 첨부합니다.
3. 답하는 모델. 클릭하면 바꿉니다.
4. 보낼 토큰의 추정치.

</ShotLegend>

<kbd>Enter</kbd>는 질문을 보내고, <kbd>Shift</kbd> + <kbd>Enter</kbd>는 줄을 바꿉니다.

## 대화 {#conversation}

<DocShot id="assistant/conversation" alt="질문과 그 답변, 질문 위에 첨부된 챕터" />

<ShotLegend for="assistant/conversation">

1. 질문의 단어를 보고 고른 첨부 챕터.
2. 답변.
3. 주고받은 토큰.

</ShotLegend>

질문마다 문서의 목차, 최대 세 개의 챕터, 고정한 챕터가 함께 전송됩니다.

## 프로젝트 컨텍스트 {#project}

<Ui i18n="assistant.addProjectContextLabel" en="Project">프로젝트</Ui>를 클릭하지 않으면 프로젝트의 어떤 내용도 전송되지 않습니다.

| 컨텍스트 | 내용 |
|---|---|
| 이름 | 제목, 언어, 키 트리, 카드, 사전, 장면 |
| 설명 | 키의 기준 텍스트, 키의 필드, 메모, 카드의 지시문 |

이 컨텍스트는 대화의 질문마다 다시 전송됩니다.

## 모델 {#responder}

| 선택 | 동작 |
|---|---|
| <Ui i18n="assistant.responderAuto" en="Same as tasks">작업과 동일</Ui> | 텍스트용으로 고른 공급자를 따릅니다. 기본값입니다. |
| <Ui i18n="assistant.responderFreeOnly" en="Always the free service">항상 무료 서비스</Ui> | 키가 설정되어 있어도 요금이 부과되는 호출을 하지 않습니다. |
| 특정 공급자 | 질문은 이 모델로, 작업은 다른 모델로 갑니다. |

무료 서비스를 쓰면 토큰을 세지 않습니다. [LLM 공급자](/ko/ai/llm-providers#fallback)를 참고하세요.

## 메시지 설명 {#explain}

[이벤트 로그](/ko/settings/event-log)에서 <Ui i18n="eventLog.explain" en="Ask the assistant what this message means">이 메시지의 의미를 어시스턴트에게 묻기</Ui>는 어시스턴트에 그 메시지에 관한 질문을 준비합니다. 사용자가 보내기 전에는 아무것도 전송되지 않습니다.

## 관련 페이지 {#related}

<PageCards pages="settings/event-log ai/llm-providers ai/mcp resources/faq getting-started/workspace" />
