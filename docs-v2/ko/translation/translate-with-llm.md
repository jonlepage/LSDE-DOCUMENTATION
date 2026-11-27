---
title: "LLM 번역"
description: "키, 폴더 또는 텍스트 일부를 LLM으로 번역한 뒤, 각 제안을 검토합니다."
outline: [2, 3]
verified: "2.9.1"
---

# LLM 번역

<Ui i18n="task.translate" en="Translate">번역</Ui>은 기준 언어를 바탕으로 각 언어를 씁니다. <Ui i18n="common.accept" en="Accept">수락</Ui>을 클릭하기 전에는 아무것도 프로젝트에 들어가지 않습니다.

## 키에서 {#key}

<SideBySide media="right" width="340px">
<template #media>
<DocShot id="translate-with-llm/menu" alt="편집기 블록 헤더에서 연 작업 메뉴" />
</template>

<ShotLegend for="translate-with-llm/menu">

1. 블록 헤더의 반짝임 아이콘으로, 마우스를 올리면 보입니다.
2. <Ui i18n="task.translate" en="Translate">번역</Ui>. 다른 작업은 [LLM 작업](/ko/ai/llm-tasks)에 있습니다.

</ShotLegend>

메뉴는 키 전체를 모든 언어에 걸쳐 대상으로 합니다.

</SideBySide>

## 확인 {#confirm}

<DocShot id="translate-with-llm/confirm" alt="작업 확인 창: 언어마다 한 줄씩 네 줄, 그중 하나만 체크됨" />

<ShotLegend for="translate-with-llm/confirm">

1. 제외된 줄: 기준 언어(화살표)와 이미 쓴 번역(체크 표시)입니다.
2. 체크한 줄은 요청 하나로 보냅니다. 제외된 줄은 직접 체크할 수 있습니다.
3. <Ui i18n="modal.confirmTask.note" en="Instruction for this run (optional)">이번 실행에 대한 지시문 (선택 사항)</Ui>: 작업의 지시에 덧붙습니다.
4. <Ui i18n="modal.confirmTask.grouped" en="Grouped sending">묶어서 보내기</Ui>: 요청 하나에 키를 최대 20개까지 담으며, 키마다 따로 제안을 받습니다.
5. <Ui i18n="modal.confirmTask.run" en="Run 1 task(s)">작업 1개 실행</Ui>: 버튼은 보낼 작업의 수를 셉니다.

</ShotLegend>

## 폴더나 장면에서 {#folder}

폴더를 마우스 오른쪽 버튼으로 클릭 → <Ui i18n="keyMenu.batchTasks" en="Batch tasks">일괄 작업</Ui>. 장면도 `__blueprints__` 아래의 폴더로 같은 방법으로 번역합니다.

<DocShot id="translate-with-llm/batch" alt="필터 규칙이 펼쳐진 일괄 번역 확인 창" />

<ShotLegend for="translate-with-llm/batch">

1. 줄을 제외하는 규칙으로, 작업에 따라 미리 체크되어 있습니다.
2. <Ui i18n="modal.confirmTask.maxDepth" en="Maximum nesting level">최대 중첩 깊이</Ui>: `0`이면 하위 트리 전체로 내려갑니다.
3. <Ui i18n="modal.confirmTask.ignorePattern" en="Exclusion pattern">제외 패턴</Ui>: 일치하는 경로를 제외합니다. `|`는 여러 패턴을 구분하고, `*`는 패턴을 정규식으로 읽게 합니다.
4. 전체 중 체크한 줄의 수.

</ShotLegend>

| 옵션 | 동작 |
|---|---|
| <Ui i18n="modal.confirmTask.rule.skipKeysHiddenByTreeFilter" en="Skip keys hidden by the tree">트리에서 숨겨진 키 제외</Ui> | 트리에 표시된 키만 보냅니다. <Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">오래된 번역</Ui> 필터와 함께 쓰면 그 키만 다시 번역합니다. |
| <Ui i18n="modal.confirmTask.applyToAllTasks" en="Apply these rules to every task">이 규칙을 모든 작업에 적용</Ui> | 현재 규칙을 모든 작업에 적용합니다. |
| <Ui i18n="modal.confirmTask.restoreDefaults" en="Factory settings">초기 설정</Ui> | 작업의 기본 규칙으로 되돌립니다. |

## 텍스트 일부에서 {#range}

행에서 구절을 선택한 다음 마우스 오른쪽 클릭 → <Ui i18n="common.aiTasks" en="AI tasks">AI 작업</Ui>. 그 언어의 그 구절만 보내며, 응답은 같은 자리로 돌아옵니다(<Ui i18n="modal.confirmTask.range" en="Range 9 to 34">9부터 34까지 범위</Ui>).

## 대기열 {#queue}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="translate-with-llm/running" alt="키 트리: 노란색으로 표시된 번역 중인 키와 그 폴더" />
</template>

<ShotLegend for="translate-with-llm/running">

1. 처리 중인 키로, 결정할 때까지 잠깁니다.
2. 그 폴더들도 접혀 있어도 같은 표시가 붙습니다.

</ShotLegend>

</SideBySide>

작업은 순서대로 하나씩 보냅니다. [대기 중인 변경](/ko/translation/pending-changes)을 참고하세요.

## 제안 {#compare}

<DocShot id="translate-with-llm/compare" alt="일본어 행: 왼쪽은 영어 원문, 오른쪽은 제안된 번역" />

<ShotLegend for="translate-with-llm/compare">

1. 원문. 화살표로 이전 제안으로 거슬러 올라갑니다.
2. 추가되고 제거된 단어가 표시된 제안.
3. 지시를 입력한 뒤 <Ui i18n="panel.dialogEditor.taskRetry" en="Retry">다시 실행</Ui>: 같은 작업이 그 지시를 더해 다시 실행됩니다.
4. 요청의 소요 시간과 토큰: 입력, 출력, 캐시, 합계.
5. <Ui i18n="common.refuse" en="Refuse">거부</Ui>, <Ui i18n="common.accept" en="Accept">수락</Ui>.

</ShotLegend>

변경을 클릭하면 그 변경을 제외하고 나머지를 수락할 수 있습니다.

## 세부 사항 {#good-to-know}

- 공급자는 [LLM 공급자](/ko/ai/llm-providers)에서 고릅니다. API 키가 없으면 기본 LLM이 웹 창에서 응답합니다.
- 돌아온 제안은 프로젝트를 닫은 뒤에도 남습니다.
- 승인된 번역은 <Ui i18n="modal.confirmTask.rule.skipApprovedOutput" en="Skip approved translations">승인된 번역 건너뛰기</Ui>로 제외됩니다.
- 앱 설정의 <Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">AI 숨기기</Ui>는 이 메뉴들을 없앱니다.

## 관련 페이지 {#related}

<PageCards pages="translation/pending-changes ai/llm-tasks ai/llm-providers translation/translation-status writing/keys-tree" />
