---
title: "요약"
description: "활성 LLM이 쓰는 텍스트나 장면의 짧은 버전으로, 텍스트가 바뀌면 오래된 것으로 표시됩니다."
outline: [2, 3]
verified: "2.9.1"
---

# 요약

요약은 긴 텍스트의 짧은 버전으로, <Ui i18n="metaField.summary" en="Summary">요약</Ui> 속성에 저장됩니다. 활성 LLM이 클릭 한 번으로 쓰며, 대기 중인 변경을 거치지 않습니다. 직접 고칠 수도 있습니다.

## 편집기에서 {#editor}

<DocShot id="key-summary/editor" alt="헤더 아래에 요약이 있는 편집기 블록" />

<ShotLegend for="key-summary/editor">

1. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">이 텍스트를 요약하여 키 속성에 저장</Ui>, 이후에는 <Ui i18n="panel.dialogEditor.summaryRedo" en="Redo the summary">요약 다시 만들기</Ui>.
2. 블록 헤더 아래의 요약.

</ShotLegend>

텍스트가 30자 미만이거나 사용할 수 있는 LLM이 없으면 버튼이 나타나지 않습니다.

| 버튼 | 상태 |
|---|---|
| 움직이는 막대 | 요약하는 중입니다. |
| 흐리게 표시 | 요약이 현재 텍스트와 일치합니다. |
| 호박색, 삼각형 | 요약 이후 텍스트가 바뀌었습니다. 클릭하면 다시 만듭니다. |
| 빨간색 | 마지막 요청이 실패했으며, 아무것도 쓰지 않았습니다. |

## 폴더 {#folder}

<DocShot id="key-summary/folder" alt="속성 패널에서 편집 중인 폴더의 요약 필드" />

<ShotLegend for="key-summary/folder">

1. <Ui i18n="panel.properties.summaryRun" en="Summarise">활성 모델로 요약</Ui>: 활성 LLM이 키나 폴더를 요약합니다.
2. <Ui i18n="panel.properties.summaryClear" en="Clear the summary">요약 지우기</Ui>.

</ShotLegend>

폴더에서는 LLM이 모든 하위 항목의 텍스트를 트리 순서대로 받습니다. 이렇게 장면의 요약을 얻습니다.

## 규칙 {#source}

- 기준 언어의 텍스트만 LLM에 보냅니다.
- 요약은 텍스트 단어 수의 30%를 넘지 않으며, 최소 8단어입니다.
- 비어 있거나 텍스트와 같은 응답은 거부됩니다.
- 요약은 텍스트의 의미가 바뀔 때만 오래된 것이 됩니다. 대소문자, 구두점, 공백은 따지지 않습니다.
- 직접 쓰거나 MCP 에이전트가 쓴 요약은 최신으로 간주합니다.
- [사용자 지정 작업](/ko/ai/llm-tasks)은 요약을 컨텍스트로 받을 수 있습니다.
- 앱 설정에서 이 띠를 숨깁니다: <Ui i18n="appSettings.summariesInBlocks" en="Summaries under block headers">블록 헤더 아래 요약</Ui>.

## 관련 페이지 {#related}

<PageCards pages="writing/properties writing/dialog-editor ai/llm-providers ai/llm-tasks settings/app-settings" />
