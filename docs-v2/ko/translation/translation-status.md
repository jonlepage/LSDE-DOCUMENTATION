---
title: "승인"
description: "번역을 승인해 고정하고, 의도한 빈칸을 표시하고, 오래된 번역을 찾아냅니다."
outline: [2, 3]
verified: "2.9.1"
---

# 승인

각 행은 번역이 승인되었는지, 그리고 기준 언어의 텍스트와 아직 일치하는지 보여 줍니다.

## 편집기에서 {#row}

<DocShot id="translation-status/row" alt="편집기 블록: 승인된 프랑스어 행, 오래된 것으로 표시된 번역 세 개" />

<ShotLegend for="translation-status/row">

1. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">이 번역을 승인됨으로 표시</Ui>: 행이 읽기 전용이 됩니다. 한 번 더 클릭하면 다시 편집할 수 있습니다.
2. <Ui i18n="panel.dialogEditor.translationOutdated" en="The source text changed after this translation">이 번역 이후에 원문이 변경되었습니다</Ui>: 오래된 번역에 붙는 호박색 시계입니다.
3. 언어 코드. 도구 설명에 마지막 수정 날짜가 나옵니다.

</ShotLegend>

## 승인 {#reset}

- 텍스트가 바뀌면 승인이 해제됩니다. 입력, 수락한 작업, 바꾸기, 가져오기, MCP 에이전트 모두 해당합니다.
- 똑같은 텍스트를 다시 쓰면 승인이 해제되지 않습니다.
- 승인된 행에서도 <Ui i18n="panel.notes.addNote" en="Add a note">메모 추가</Ui>는 사용할 수 있습니다.
- 익스포터는 승인된 번역만 쓰게 할 수 있습니다. [장면 내보내기](/ko/scenes/graph-export)를 참고하세요.

## 의도한 빈칸 {#empty}

빈 행의 체크 표시는 <Ui i18n="panel.dialogEditor.approveEmpty" en="Nothing to translate in this language">이 언어는 번역할 것이 없음</Ui>을 뜻합니다. 그 칸은 더 이상 누락된 번역으로 세지 않습니다.

## 오래된 번역 {#outdated}

호박색 시계는 번역한 뒤 기준 언어의 텍스트가 바뀐 번역을 알립니다.

- 원래 텍스트로 되돌리면 시계가 꺼집니다.
- 대소문자, 구두점, 공백만 고치면 아무것도 오래된 것이 되지 않습니다.
- 키 트리에서 이 키들을 필터링할 수 있습니다: <Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">오래된 번역</Ui>.
- 프로젝트를 처음 열 때는 모든 번역을 최신으로 간주합니다.

## 관련 페이지 {#related}

<PageCards pages="writing/dialog-editor translation/cross-language-checks translation/pending-changes writing/keys-tree scenes/graph-export" />
