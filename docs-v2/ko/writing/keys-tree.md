---
title: "키 트리"
description: "프로젝트의 키를 만들고, 이름을 바꾸고, 옮기고, 필터링합니다."
outline: [2, 3]
verified: "2.9.1"
---

# 키 트리

트리는 프로젝트의 텍스트를 폴더로 정리합니다.

- **키**는 텍스트 하나이며, 점으로 구분한 경로로 가리킵니다: `menu.options.audio`.
- 마지막 세그먼트 앞의 세그먼트는 **폴더**입니다. 최상위 폴더는 **네임스페이스**입니다.

<DocShot id="keys-tree/in-window" dim alt="LSDE 창, 왼쪽의 키 트리" />

## 패널 {#anatomy}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/overview" alt="키 트리 패널과 번호가 붙은 열한 개 영역" />
</template>

<ShotLegend for="keys-tree/overview">

1. <Ui i18n="panel.keysTree.filters" icon="FILTER" en="Filters">필터</Ui>
2. <Ui i18n="panel.keysTree.flatPaths" icon="FLAT_LIST" en="Show full paths, without folders">폴더 없이 전체 경로 표시</Ui>
3. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">새 키…</Ui>
4. <Ui i18n="panel.keysTree.newFolder" icon="FOLDER_COMPACT" en="New folder…">새 폴더…</Ui>
5. <Ui i18n="panel.keysTree.collapseAll" icon="COLLAPSE_ALL" en="Collapse around the selection">선택 항목 주변 접기</Ui>. 마우스 오른쪽 클릭은 트리 전체를 접습니다.
6. 검색 필드.
7. <Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES" en="Search inside key texts, not their names">키 이름이 아니라 키 텍스트에서 검색</Ui>
8. <Ui i18n="common.matchCase" icon="MATCH_CASE" en="Match case">대소문자 구분</Ui>과 <Ui i18n="common.regularExpression" icon="USE_REGEX" en="Regular expression">정규식</Ui>
9. 별은 네임스페이스를 표시합니다.
10. 초록색 체크 표시: 모든 언어에서 번역이 승인되었습니다. [승인](/ko/translation/translation-status)을 참고하세요.
11. 선택한 키.

</ShotLegend>
</SideBySide>

도구 모음은 패널에 마우스를 올렸을 때만 나타납니다.

## 키 또는 폴더 만들기 {#create}

<DocShot id="keys-tree/create-key" alt="새 키 창" />

<Steps>

1. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">새 키…</Ui>를 클릭하거나 행을 마우스 오른쪽 버튼으로 클릭하세요. 창은 선택한 행을 기준으로 열립니다.
2. <Ui i18n="common.key" en="Key">키</Ui> 또는 <Ui i18n="common.folder" en="Folder">폴더</Ui> <Zone for="keys-tree/create-key" n="1" />.
3. <Ui i18n="modal.newKey.domain" en="Domain">도메인</Ui> <Zone for="keys-tree/create-key" n="2" />: 키를 받을 네임스페이스입니다.
4. <Ui i18n="modal.newKey.path" en="Structure path">구조 경로</Ui> <Zone for="keys-tree/create-key" n="3" />. 없는 폴더는 새로 만들어집니다.
5. <Ui i18n="common.create" en="Create">만들기</Ui> <Zone for="keys-tree/create-key" n="5" /> 또는 <kbd>Enter</kbd>.

</Steps>

<Ui i18n="modal.newKey.keepOpen" en="Keep going">계속 만들기</Ui> <Zone for="keys-tree/create-key" n="4" />는 창을 열어 두어 키 여러 개를 이어서 만들게 합니다. 경로의 규칙은 [키 이름 규칙](/ko/writing/key-naming)에 있습니다.

### 템플릿 {#templates}

경로에 `${name}` 변수 <Zone for="keys-tree/create-template" n="1" />를 넣고, 그 값을 쉼표로 구분해 적을 수 있습니다 <Zone for="keys-tree/create-template" n="2" />. 조합마다 키가 하나씩 만들어집니다 <Zone for="keys-tree/create-template" n="3" />.

<DocShot id="keys-tree/create-template" alt="변수 두 개가 있는 템플릿과 만들 키 네 개" />

```text
ui.${screen}.${action}     screen = title,pause     action = open,close

→ ui.title.open   ui.title.close   ui.pause.open   ui.pause.close
```

## 검색 {#search}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/search" alt="키 트리에서 이름으로 검색" />
</template>

트리는 찾은 행 <Zone for="keys-tree/search" n="1" />과 그 상위 폴더를 남깁니다. 찾은 폴더는 내용도 보여 줍니다.

<Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">키 이름이 아니라 키 텍스트에서 검색</Ui>은 프로젝트의 모든 언어에서 찾습니다.

</SideBySide>

## 필터 {#filters}

<SideBySide media="right" width="330px">
<template #media>
<DocShot id="keys-tree/filters" alt="키 트리의 필터 목록" />
</template>

선택한 필터는 함께 적용됩니다. 깔때기 <Zone for="keys-tree/filters" n="1" />를 마우스 오른쪽 버튼으로 클릭하면 모두 꺼지고, 한 번 더 클릭하면 다시 켜집니다.

</SideBySide>

| 필터 | 남는 키 |
|---|---|
| <Ui i18n="panel.keysTree.filterMissing" icon="GLOBE">번역 누락</Ui> | 비어 있는 언어가 있습니다. 비어 있는 언어의 코드가 행 끝에 표시됩니다. |
| <Ui i18n="panel.keysTree.filterTasks" icon="RUNNING">진행 중인 작업</Ui> | LLM 작업이 이 키를 대상으로 합니다. 대기 중, 진행 중 또는 결과가 돌아온 상태입니다. |
| <Ui i18n="panel.keysTree.filterDeadKeys" icon="KEY_UNUSED">죽은 키</Ui> | 마지막 [스캔](/ko/translation/code-scan) 결과, 게임 코드가 이 키를 호출하지 않습니다. |
| <Ui i18n="panel.keysTree.filterOutdated" icon="HISTORY">오래된 번역</Ui> | 번역한 뒤 기준 텍스트가 바뀌었습니다. |
| <Ui i18n="panel.keysTree.filterDivergent" icon="WARNING">언어 불일치</Ui> | 언어마다 토큰이 같지 않습니다. |
| <Ui i18n="panel.keysTree.filterDuplicateNames" icon="BLUEPRINT_NAMING">중복 이름</Ui> | 마지막 세그먼트가 트리의 다른 곳에도 있습니다. |

## 키보드 {#keyboard}

| 키 | 동작 |
|---|---|
| <kbd>→</kbd> | 폴더를 펼친 다음, 그 안으로 내려갑니다 |
| <kbd>←</kbd> | 폴더를 접거나, 부모로 올라갑니다 |
| <kbd>F2</kbd> | 행의 이름을 바꿉니다 |
| <kbd>Del</kbd> | 확인 후 선택 항목을 삭제합니다 |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | 키의 경로를 복사합니다 |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> | 폴더를 제외하고 표시된 키를 선택합니다 |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> · <kbd>Ctrl</kbd> + <kbd>Y</kbd> | 트리에서 한 작업을 실행 취소하거나 다시 실행합니다 |
| <kbd>Shift</kbd> + 클릭 | 여러 행을 범위로 선택합니다 |

## 옮기기 {#move}

| 놓는 위치 | 키가 가는 곳 |
|---|---|
| 폴더의 가운데 | 그 폴더 안의 끝 |
| 행의 위쪽 또는 아래쪽 가장자리 | 같은 폴더 안의 그 위치 |
| 키의 가운데 | 그 키 바로 뒤 |
| 트리 아래의 빈 곳 | 루트 |

도착한 곳에 같은 이름이 이미 있으면 옮긴 키의 이름이 바뀝니다.

## 컨텍스트 메뉴 {#context-menu}

<SideBySide media="left" width="380px">
<template #media>
<DocShot id="keys-tree/context-menu" alt="키의 컨텍스트 메뉴" />
</template>

<ShotLegend for="keys-tree/context-menu">

1. <Ui i18n="common.rename" en="Rename">이름 바꾸기</Ui>. 폴더에서는 그 안의 모든 내용의 경로 이름을 바꿉니다.
2. <Ui i18n="keyMenu.createVariants" en="Create contexts…">문맥 만들기…</Ui> [문맥](/ko/writing/contexts)을 참고하세요.
3. <Ui i18n="common.copyKey" en="Copy key">키 복사</Ui>: 전체 경로를 복사합니다.
4. <Ui i18n="keyMenu.batchTasks" en="Batch tasks">일괄 작업</Ui>: 선택 항목을 번역, 교정 또는 요약합니다. [LLM 작업](/ko/ai/llm-tasks)을 참고하세요.
5. <Ui i18n="common.delete" en="Delete">삭제</Ui>: 확인 후 삭제합니다. <kbd>Ctrl</kbd> + <kbd>Z</kbd>로 되돌립니다.

</ShotLegend>
</SideBySide>

::: warning 이름을 바꿔도 게임 코드는 바뀌지 않습니다
코드에는 이전 경로가 남습니다. [코드 스캐너](/ko/translation/code-scan)는 키가 호출되는 위치를 보여 줍니다.
:::

## 관련 페이지 {#related}

<PageCards pages="writing/key-naming writing/dialog-editor writing/contexts translation/translation-status translation/code-scan ai/llm-tasks" />
