---
title: "LLM 공급자"
description: "API 키, 모델, 텍스트와 음성에 쓸 공급자, 키가 없을 때의 기본 LLM."
outline: [2, 3]
verified: "2.9.1"
---

# LLM 공급자

API 키는 모든 프로젝트에 적용됩니다. <Ui i18n="panel.appSettings.title" en="App settings">앱 설정</Ui> → <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">AI 공급자</Ui>에서 설정합니다.

| 용도 | 공급자 |
|---|---|
| 텍스트 | OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek, Ollama |
| 음성 | ElevenLabs, 모든 OpenAI 호환 서버 |

키는 프로젝트 밖, Windows 보관소에 암호화되어 저장되며, 저장한 뒤에는 다시 표시되지 않습니다.

## 공급자 {#providers}

<DocShot id="llm-providers/providers" alt="AI 공급자 화면: 텍스트와 음성 공급자 목록, 용도별로 고른 공급자" />

<ShotLegend for="llm-providers/providers">

1. 텍스트 공급자. <Ui i18n="common.byDefault" en="Default">기본값</Ui>은 응답하는 공급자를 표시합니다.
2. 음성 공급자.
3. 텍스트용 <Ui i18n="panel.appSettings.activeTitle" en="Active provider">사용 중인 공급자</Ui>: 작업과 어시스턴트에 응답합니다. 아래 줄에 부족한 항목이 나옵니다.
4. 음성용으로 고른 공급자.

</ShotLegend>

## 카드 {#card}

<DocShot id="llm-providers/card" alt="펼친 OpenAI 카드: API 키, 키 순환, 모델, 사용량" />

<ShotLegend for="llm-providers/card">

1. <Ui i18n="panel.appSettings.keysTitle" en="API keys">API 키</Ui>: 키를 붙여 넣고 <kbd>Enter</kbd>를 누르세요. 카드 하나에 키를 여러 개 둘 수 있습니다.
2. <Ui i18n="panel.appSettings.rotationEnable" en="Switch to the next key on error">오류가 나면 다음 키로 전환</Ui>, <Ui i18n="panel.appSettings.rotationCycles" en="Maximum passes">최대 반복 횟수</Ui>, <Ui i18n="panel.appSettings.rotationDelay" en="Wait between passes">반복 사이 대기 시간</Ui>.
3. <Ui i18n="panel.appSettings.model" en="Model">모델</Ui>: 키를 확인하면 공급자에게서 목록을 받습니다. 하트로 모델을 즐겨찾기에 추가합니다.
4. <Ui i18n="panel.appSettings.checkUsage" en="Check my usage">사용량 확인</Ui>은 공급자의 사용량 페이지를 엽니다.

</ShotLegend>

- Ollama와 호환 음성 서버에는 주소가 필요하며, 키는 선택 사항입니다.
- LSDE는 비용을 합산하지 않습니다. 사용량은 공급자 쪽에서 확인합니다.

## 상태 표시줄 {#footer}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="llm-providers/footer" alt="상태 표시줄의 공급자 배지" />
</template>

<ShotLegend for="llm-providers/footer">

1. 텍스트 공급자의 배지.
2. 음성 공급자의 배지.

</ShotLegend>

</SideBySide>

| 조작 | 동작 |
|---|---|
| 클릭 | 공급자를 선택하거나 해제합니다. 키가 없으면 설정을 엽니다. |
| 마우스 오른쪽 클릭 | 즐겨찾기 모델을 나열합니다. |

제목 표시줄의 <Ui i18n="menu.llm" en="LLM">LLM</Ui> 메뉴도 같은 일을 합니다.

## 기본 LLM {#fallback}

텍스트용 활성 키가 없으면 LSDE는 소프트웨어 안의 창에서 채팅 서비스의 무료 버전에 요청을 맡깁니다.

<DocShot id="llm-providers/fallback" alt="기본 LLM 블록: 서비스, 창, 열기와 대체 서비스 테스트 버튼" />

<ShotLegend for="llm-providers/fallback">

1. <Ui i18n="panel.appSettings.fallbackService" en="Service">서비스</Ui>: ChatGPT, Google Gemini, Mistral Le Chat, DeepSeek.
2. <Ui i18n="panel.appSettings.fallbackVisibleHint" en="Show the window while it works">작업하는 동안 창을 표시합니다</Ui>, <Ui i18n="panel.appSettings.fallbackFreshHint" en="Start each request in a fresh conversation">요청마다 새 대화에서 시작</Ui>.
3. 창을 <Ui i18n="panel.appSettings.fallbackOpen" en="Open">열기</Ui>로 열어 로그인합니다. <Ui i18n="common.reset" en="Reset">초기화</Ui>는 그 세션을 지웁니다.
4. <Ui i18n="panel.appSettings.fallbackTest" en="Test the fallback">대체 서비스 테스트</Ui>: 서비스와 요청과 응답을 한 번 완전히 주고받습니다.

</ShotLegend>

무료 버전에는 시간당 할당량을 비롯한 공급자의 제한이 그대로 적용됩니다.

<Ui i18n="panel.appSettings.sectionGeneral" en="General">일반</Ui> 섹션의 <Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">AI 숨기기</Ui>는 LLM으로 이어지는 모든 요소를 없앱니다.

## 관련 페이지 {#related}

<PageCards pages="translation/translate-with-llm ai/llm-tasks ai/assistant voice/voices ai/mcp" />
