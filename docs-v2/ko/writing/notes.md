---
title: "메모"
description: "대사에 남기는 질문이나 의견으로, 내보내는 텍스트에 포함되지 않으며 해결되면 정리합니다."
outline: [2, 3]
verified: "2.9.1"
---

# 메모

메모는 대사에 남기는 질문으로, 텍스트 옆에 놓입니다. 메모는 절대 게임에 들어가지 않습니다.

## 메모 남기기 {#add}

1. [대화 편집기](/ko/writing/dialog-editor)의 행에서 구절을 선택하세요.
2. 마우스 오른쪽 클릭 → <Ui i18n="panel.notes.addNote" en="Add a note">메모 추가</Ui>.
3. <Ui i18n="feature.notes" en="Notes">메모</Ui> 패널에 질문을 쓰세요.

메모는 그 행의 키와 언어를 대상으로 합니다. 승인된 번역에도 메모를 남길 수 있습니다.

## 편집기에서 {#editor}

<DocShot id="notes/editor" alt="속성의 메모와 헤더 아래 대기 중인 메모가 있는 편집기 블록" />

<ShotLegend for="notes/editor">

1. 아이콘은 키에 메모가 있음을 나타냅니다.
2. 키의 <Ui i18n="common.note" en="Note">메모</Ui> 속성: 오래 유지되는 문맥으로, [속성](/ko/writing/properties)에서 수정합니다.
3. 대기 중인 메모. 클릭하면 패널에서 열립니다.

</ShotLegend>

## 패널 {#panel}

<DocShot id="notes/panel" alt="대기 중인 메모가 하나 있는 메모 패널" />

<ShotLegend for="notes/panel">

1. 대기 중인 메모의 수.
2. <Ui i18n="panel.notes.showResolved" en="Show resolved">완료된 메모 보기</Ui>
3. 키의 경로. 클릭하면 키를 선택합니다.
4. 메모를 만든 뒤 지난 시간.
5. 인용: 메모를 남긴 시점의 구절 그대로입니다.
6. 메모 본문으로, 그 자리에서 수정할 수 있습니다.
7. <Ui i18n="panel.notes.resolved" en="Resolved">완료</Ui>: 메모가 목록과 편집기에서 사라집니다.
8. <Ui i18n="panel.notes.remove" en="Delete this note">이 메모 삭제</Ui>: 확인 없이 삭제합니다.

</ShotLegend>

- 키의 이름을 바꾸거나 키를 옮기면 메모도 따라갑니다.
- 블록 안의 표시는 설정에서 정합니다: <Ui i18n="appSettings.permanentNotesInBlocks" en="Permanent notes under block headers">블록 헤더 아래 고정 메모</Ui>, <Ui i18n="appSettings.transientNotesInBlocks" en="Working notes under block headers">블록 헤더 아래 작업 메모</Ui>.

## 관련 페이지 {#related}

<PageCards pages="writing/dialog-editor writing/properties writing/keys-tree settings/app-settings" />
