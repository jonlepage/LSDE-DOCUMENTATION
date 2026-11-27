---
title: "대화 편집기"
description: "대사를 모든 언어로 쓰고 번역합니다: 블록, 토큰, 데코레이터, 도구."
outline: [2, 3]
verified: "2.9.1"
---

# 대화 편집기

편집기는 선택한 키마다 블록 하나, 언어마다 한 줄을 표시합니다. 폴더를 선택하면 그 안의 모든 키가 열립니다.

## 패널 {#panel}

<DocShot id="dialog-editor/panel" alt="블록 두 개가 있는 대화 편집기" />

<ShotLegend for="dialog-editor/panel">

1. 렌더링 수준: <Ui i18n="panel.dialogEditor.renderDecorated" en="Full rendering">전체 렌더링</Ui>, <Ui i18n="panel.dialogEditor.renderTokens" en="Readable tokens, coloured decorators">읽기 쉬운 토큰, 색상 데코레이터</Ui>, <Ui i18n="panel.dialogEditor.renderPlain" en="Plain text, no decoration">장식 없는 원본 텍스트</Ui>.
2. 문맥 필터. 한 그룹의 변형만 표시합니다. [문맥](/ko/writing/contexts)을 참고하세요.
3. 표시할 언어. 클릭하면 언어를 보이거나 숨기고, 마우스 오른쪽 클릭은 그 언어만 표시합니다.
4. 블록: 키 하나와 그 언어들입니다.

</ShotLegend>

## 블록 {#block}

<DocShot id="dialog-editor/block" alt="키의 블록과 그 도구" />

<ShotLegend for="dialog-editor/block">

1. <Ui i18n="panel.dialogEditor.selectKey" en="Work on this key">이 키에서 작업</Ui>: 트리에서 이 키를 선택합니다.
2. 텍스트의 [기록](/ko/writing/text-history).
3. <Ui i18n="panel.dialogEditor.openMirror" en="Open this block in the block mirror">이 블록을 미러 블록에서 열기</Ui>. 블록 하나만 자체 창에 표시합니다.
4. <Ui i18n="panel.dialogEditor.padlock" en="Keep this block on screen">이 블록을 화면에 고정</Ui>: 선택이 바뀌어도 블록이 계속 표시됩니다.
5. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">이 텍스트를 요약하여 키 속성에 저장</Ui>. [요약](/ko/writing/key-summary)을 참고하세요.
6. <Ui i18n="panel.dialogEditor.tasks" en="AI tasks on this key">이 키에 대한 AI 작업</Ui>. [LLM 작업](/ko/ai/llm-tasks)을 참고하세요.
7. 키에 남긴 [메모](/ko/writing/notes).
8. 언어 코드. 도구 설명에 마지막 수정 날짜가 나옵니다.
9. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">이 번역을 승인됨으로 표시</Ui>: 그 줄이 읽기 전용이 됩니다. [승인](/ko/translation/translation-status)을 참고하세요.

</ShotLegend>

## 토큰과 데코레이터 {#tokens}

| 요소 | 역할 |
|---|---|
| 토큰 | `{{count}}`처럼 대사에서 바뀌는 부분입니다. 문장을 고쳐도 깨지지 않습니다. |
| 데코레이터 | 엔진 태그처럼 프로젝트 고유의 패턴으로, [프로젝트 설정](/ko/settings/project-settings)에서 정의합니다. |

<Ui i18n="panel.dialogEditor.renderPlain">장식 없는 원본 텍스트</Ui>는 게임이 받을 텍스트를 그대로 보여 줍니다.

## 텍스트에서 마우스 오른쪽 클릭 {#text-menu}

<SideBySide media="right" width="320px">
<template #media>
<DocShot id="dialog-editor/text-menu" alt="텍스트의 마우스 오른쪽 클릭 메뉴" />
</template>

<ShotLegend for="dialog-editor/text-menu">

1. 선택한 구절을 인용으로 넣어 키에 <Ui i18n="panel.notes.addNote" en="Add a note">메모 추가</Ui>.
2. <Ui i18n="common.aiTasks" en="AI tasks">AI 작업</Ui>: 텍스트를 번역, 교정 또는 다시 씁니다. [LLM 작업](/ko/ai/llm-tasks)을 참고하세요.

</ShotLegend>
</SideBySide>

## 변경 전과 후 {#diff}

제안(LLM 작업, MCP 에이전트, 바꾸기)은 해당 줄에 단어 단위로 표시됩니다. 구절 하나 또는 줄 전체를 수락하거나 거부합니다. [대기 중인 변경](/ko/translation/pending-changes)을 참고하세요.

## 관련 페이지 {#related}

<PageCards pages="writing/keys-tree writing/properties writing/notes translation/translation-status translation/pending-changes ai/llm-tasks" />
