---
title: "속성"
description: "키나 폴더의 필드: 설명, 메모, 아이콘, 색상, 스크린샷, 프로젝트 필드."
outline: [2, 3]
verified: "2.10.0"
---

# 속성

패널은 선택한 키와 그 상위 폴더의 필드를 수준마다 카드 하나씩 표시합니다. 폴더에 설정한 값은 상속되지 않습니다.

## 계보 {#lineage}

<DocShot id="properties/lineage" alt="속성 패널: 키의 카드와 상위 폴더의 카드" />

<ShotLegend for="properties/lineage">

1. <Ui i18n="panel.properties.recursionLimit" en="Recursion limit">재귀 한도</Ui>: 표시할 부모의 수입니다. `0`이면 루트까지 올라갑니다.
2. 선택한 키의 카드.
3. <Ui i18n="panel.properties.edit" en="Edit">수정</Ui>은 카드를 편집 상태로 바꿉니다.
4. 상위 폴더의 카드. 경로를 클릭하면 그 폴더의 계보를 표시합니다.
5. <Ui i18n="panel.properties.noValues" en="No property set">설정된 속성 없음</Ui>: 이 수준에는 채워진 필드가 없습니다.

</ShotLegend>

편집 중이 아니면 카드는 채워진 필드만 표시합니다.

## 편집 {#edit}

<DocShot id="properties/edit-mode" alt="편집 중인 키의 카드, 모든 필드가 보임" />

<ShotLegend for="properties/edit-mode">

1. <Ui i18n="panel.properties.done" en="Done">완료</Ui>는 편집을 끝냅니다. 한 번에 카드 하나만 편집할 수 있습니다.
2. <Ui i18n="common.aiTasks" en="AI tasks">AI 작업</Ui>: 긴 필드를 교정, 재작성 또는 번역합니다. [LLM 작업](/ko/ai/llm-tasks)을 참고하세요.
3. 트리에 표시되는 키의 아이콘.
4. <Ui i18n="gallery.import" en="Import images">이미지 가져오기</Ui>. 이미지를 끌어다 놓거나 <kbd>Ctrl</kbd> + <kbd>V</kbd>로 붙여 넣어도 됩니다.
5. <Ui i18n="panel.properties.summaryRun" en="Summarise">활성 모델로 요약</Ui>: 활성 LLM이 텍스트의 요약을 씁니다. [요약](/ko/writing/key-summary)을 참고하세요.
6. <Ui i18n="panel.properties.newFieldPlaceholder" en="+ new field…">+ 새 필드…</Ui>: 이름을 입력하고 <kbd>Enter</kbd>를 누르면 프로젝트에 필드가 추가됩니다.

</ShotLegend>

## LSDE 필드 {#builtin}

| 필드 | 유형 | 동작 |
|---|---|---|
| <Ui i18n="common.description" en="Description">설명</Ui> | 긴 텍스트 | |
| Note | 긴 텍스트 | |
| <Ui i18n="metaField.index" en="Index">인덱스</Ui> | 숫자 | |
| <Ui i18n="common.icon" en="Icon">아이콘</Ui> | 픽토그램 16개 | 트리에서 행의 아이콘을 대체합니다 |
| <Ui i18n="common.color" en="Colour">색상</Ui> | 색상 | 행의 아이콘에 색을 입힙니다 |
| <Ui i18n="metaField.captures" en="Screenshots">스크린샷</Ui> | 이미지 | |
| <Ui i18n="metaField.sequence" en="Sequence">시퀀스</Ui> | 체크박스, 폴더 | 하위 항목이 `0`, `1`, `2`…로 빠짐없이 이어지면 폴더를 배열로 내보냅니다. 목록을 가져오면 체크됩니다. |
| <Ui i18n="metaField.summary" en="Summary">요약</Ui> | 긴 텍스트 | [요약](/ko/writing/key-summary)을 참고하세요 |
| <Ui i18n="metaField.voiceContext" en="Voice context">음성 컨텍스트</Ui> | 체크박스, 폴더 | 폴더 안 키의 테이크가 바로 앞에 말한 텍스트를 함께 보냅니다. [음성 컨텍스트](/ko/voice/voices#voice-context)를 참고하세요. |

## 프로젝트 필드 {#project-fields}

<Ui i18n="panel.projectSettings.title" en="Project settings">프로젝트 설정</Ui> → <Ui i18n="feature.properties" en="Properties">속성</Ui>.

| | LSDE 필드 | 추가한 필드 |
|---|---|---|
| 이름 바꾸기 | 예 | 예 |
| 숨기기 | 예 | 예 |
| 삭제 | 아니요 | 예 |
| 유형, 범위 | 고정 | 텍스트, 긴 텍스트, 숫자, 플래그, 아이콘, 색상. 키, 폴더 또는 둘 다 |

- 필드의 식별자는 만들 때 이름에서 정해지며, 그 뒤로 바뀌지 않습니다.
- 숨긴 필드도 값을 유지합니다.
- 체크를 해제한 플래그는 프로젝트에 값을 쓰지 않습니다.

## 관련 페이지 {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-summary settings/project-settings translation/localization" />
