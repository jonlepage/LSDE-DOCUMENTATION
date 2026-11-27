---
title: "대기 중인 변경"
description: "LLM, 바꾸기, MCP 에이전트의 제안을 하나씩 또는 한꺼번에 수락하거나 거부합니다."
outline: [2, 3]
verified: "2.9.1"
---

# 대기 중인 변경

LLM의 응답, 바꾸기, MCP 에이전트의 쓰기는 바로 쓰이지 않습니다. 해당 행의 제안이 되며, 결정할 때까지 그 행은 잠깁니다.

## 행에서 {#row}

<DocShot id="pending-changes/row" alt="일본어 행의 제안: 원래 텍스트, 제안된 텍스트, 거부와 수락 버튼" />

<ShotLegend for="pending-changes/row">

1. <Ui i18n="common.refuse" en="Refuse">거부</Ui>: 행이 원래 텍스트를 유지합니다.
2. <Ui i18n="common.accept" en="Accept">수락</Ui>: 제안된 텍스트가 프로젝트에 쓰입니다.

</ShotLegend>

왼쪽은 원래 텍스트이며, 빈 행에서는 원본 언어의 텍스트입니다. 오른쪽은 단어 단위로 표시된 제안입니다. 변경을 클릭하면 그 변경을 제외하고 나머지를 수락할 수 있습니다.

## 상태 표시줄 {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="pending-changes/footer" alt="상태 표시줄의 대기 중인 변경 카운터" />
</template>

<ShotLegend for="pending-changes/footer">

1. 대기 중인 변경을 모두 그대로 수락합니다.
2. 확인 후 대기 중인 변경을 모두 거부합니다.
3. 전체 중 준비된 변경의 수.

</ShotLegend>

</SideBySide>

- 한꺼번에 수락하면 각 제안이 통째로 쓰입니다. 직접 제외한 변경도 포함됩니다.
- ✕는 먼저 끝나지 않은 작업을 취소합니다: <Ui i18n="status.tasksCancelUnfinished" en="Cancel the 3 running or failed task(s)">진행 중이거나 실패한 작업 3개 취소</Ui>.
- ✕를 한 번 더 클릭하면 돌아온 결과를 거부합니다.
- 그사이 원래 텍스트가 바뀐 제안은 한꺼번에 수락해도 쓰이지 않습니다.
- [장면 생성](/ko/scenes/sequence-generation)은 캔버스 안에서 따로 처리됩니다.

## 관련 페이지 {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/translate-with-llm ai/llm-tasks ai/mcp" />
