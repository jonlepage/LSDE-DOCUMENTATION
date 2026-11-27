---
title: "장면 생성"
description: "LLM이나 MCP 에이전트가 쓰는 시퀀스 요청으로, 수락하기 전에 차이 모드에서 검토합니다."
outline: [2, 3]
verified: "2.9.1"
---

# 장면 생성

LLM이나 MCP 에이전트가 블록을 제안하면 장면이 차이 모드로 바뀝니다. <Ui i18n="common.accept" en="Accept">수락</Ui>을 클릭하지 않으면 아무것도 남지 않습니다.

캔버스 작업 열의 <Ui i18n="panel.blueprints.actionAi" en="Generate with AI">AI로 생성</Ui>이 요청 창을 엽니다. 사용하는 모델은 텍스트용 기본 LLM이며, LLM이 없으면 요청은 MCP 에이전트를 기다립니다. 세션 동안 장면은 잠겨 있습니다.

## 요청 {#window}

<DocShot id="sequence-generation/window" alt="시퀀스 생성 창: 범위, 지시문, 결말, 가드레일, 설정" />

<ShotLegend for="sequence-generation/window">

1. 범위: <Ui i18n="sequence.window.scopeExtendTitle" en="Extend">연장</Ui>, <Ui i18n="sequence.window.scopeRewriteTitle" en="Rewrite the texts">텍스트 다시 쓰기</Ui>, <Ui i18n="sequence.window.scopeReplaceTitle" en="Replace everything">전체 교체</Ui>. 전체 교체는 모든 블록의 삭제를 제안합니다.
2. <Ui i18n="sequence.window.directive" en="Directive">지시문</Ui>: 시퀀스가 들려줄 내용입니다. <kbd>↑</kbd>로 이전 지시문을 불러옵니다.
3. <Ui i18n="sequence.window.issues" en="Outcomes">결말</Ui>과 <Ui i18n="sequence.window.guardrails" en="Guardrails">가드레일</Ui>: 장면이 도달해야 할 지점과, 텍스트가 절대 드러내면 안 되는 내용입니다.
4. <Ui i18n="sequence.window.sectionPath" en="Path">경로</Ui>: <Ui i18n="sequence.window.anchor" en="Starting block">시작 블록</Ui>, <Ui i18n="sequence.window.blocksRange" en="Blocks">블록</Ui>, <Ui i18n="sequence.window.wordsRange" en="Words per line">대사당 단어 수</Ui>. `0`인 한계는 제한이 없습니다.
5. 톤. 클릭하면 톤을 추가한 뒤 세 단계로 강도를 올리고, 마우스 오른쪽 클릭은 톤을 뺍니다.
6. 제안에 쓰일 <Ui i18n="sequence.window.kinds" en="Allowed blocks">허용 블록</Ui>.
7. <Ui i18n="sequence.window.shuffle" en="Random">무작위</Ui>는 설정을 무작위로 고르고, <Ui i18n="common.clear" en="Clear">지우기</Ui>는 되돌리며, <Ui i18n="sequence.window.generate" en="Generate">생성</Ui>은 세션을 엽니다.

</ShotLegend>

<Ui i18n="sequence.window.sectionContext" en="Context">컨텍스트</Ui> 섹션에서는 <Ui i18n="sequence.window.cast" en="Cast">배역</Ui>, <Ui i18n="sequence.window.cited" en="Mentioned only">언급만</Ui> 하는 캐릭터, <Ui i18n="sequence.window.variables" en="Game data">게임 데이터</Ui>를 설정합니다.

## 차이 모드 {#diff}

<DocShot id="sequence-generation/diff" alt="차이 모드의 장면: 초록색 테두리의 추가된 블록, 흐리게 표시된 나머지 블록, 생성 HUD" />

<ShotLegend for="sequence-generation/diff">

1. HUD: 경과 시간, 패스 수, 추가·수정·삭제된 블록 수입니다.
2. <Ui i18n="sequence.hud.retry" en="Retry">다시 시도</Ui>: 의견을 남기면 현재 장면에서 제안을 다시 시작합니다.
3. <Ui i18n="common.refuse" en="Refuse">거부</Ui>: 장면이 이전 상태로 정확히 돌아갑니다.
4. <Ui i18n="common.accept" en="Accept">수락</Ui>: 제안이 장면이 되며, 실행 취소 한 단계로 묶입니다.

</ShotLegend>

| 테두리 | 상태 |
|---|---|
| 초록색 | 추가된 블록 |
| 노란색 | 수정된 블록: 텍스트, 캐스팅, 속성, 선택지 또는 경우 |
| 빨간색, 반투명 | 삭제된 블록 |
| 흐리게 표시 | 그대로인 블록 |

제안된 블록은 옮길 수 있지만 편집할 수는 없습니다. 다시 시작하기 전에 두 번 클릭으로 다시 다룰 블록을 표시합니다.

## 실패 {#failed}

HUD에 이유가 표시되고, <Ui i18n="sequence.hud.resume" en="Resume">재개</Ui>, <Ui i18n="sequence.hud.acceptPartial" en="Accept what is there">현재 상태 승인</Ui>, <Ui i18n="common.refuse" en="Refuse">거부</Ui>가 나타납니다. <Ui i18n="sequence.hud.transcript" en="See what was sent to the model">모델에 전송된 내용 보기</Ui>는 보낸 요청을 그대로 보여 줍니다.

## MCP 에이전트 {#agent}

MCP 에이전트가 LLM의 역할을 맡아, 요청을 읽고 블록을 여러 패스로 보낼 수 있습니다. 기다리는 동안 HUD에 <Ui i18n="sequence.hud.waitingForAgent" en="Waiting for your agent">에이전트 응답 대기 중</Ui>이 표시됩니다. 에이전트가 직접 세션을 열 수도 있습니다([MCP](/ko/ai/mcp)).

## 관련 페이지 {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader ai/llm-providers ai/mcp writing/variables" />
