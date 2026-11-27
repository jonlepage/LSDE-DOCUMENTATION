---
title: "문맥"
description: "키를 수, 성별 또는 다른 게임 데이터에 따라 엔진의 접미사로 나누어 씁니다."
outline: [2, 3]
verified: "2.9.1"
---

# 문맥

변형은 마지막 세그먼트가 접사로 끝나는 키입니다: `menu.save_one`, `menu.save_female`. LSDE는 게임의 i18n 엔진과 같은 방식으로 이 접사를 읽습니다.

새 프로젝트에는 성별, 불리언, 복수형의 세 그룹이 들어 있습니다. <Ui i18n="panel.projectSettings.title" en="Project settings">프로젝트 설정</Ui> → <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">문맥</Ui>에서 설정합니다.

## 그룹 {#groups}

<DocShot id="contexts/settings" alt="문맥 섹션: 변형된 키의 미리 보기와 세 그룹" />

<ShotLegend for="contexts/settings">

1. 각 그룹으로 조합한 키의 미리 보기와, 프로젝트에서 문맥을 가진 키의 수.
2. <Ui i18n="contextSettings.add" en="Add a group">그룹 추가</Ui>: 빈 그룹 또는 템플릿(복수형, 서수, 성별…)입니다.
3. <Ui i18n="contextSettings.enabled" en="Read this affix in keys">키에서 이 접사 읽기</Ui>: 체크를 해제하면 이 키들을 일반 키로 읽습니다.
4. 배지에 표시되는 짧은 이름과 그룹 이름.
5. 그룹의 색상으로, 그룹의 배지에도 쓰입니다.
6. 위로, 아래로, 복제, 삭제. 그룹을 삭제해도 키는 삭제되지 않습니다.
7. 값: 인식되는 접사입니다.
8. 그룹의 접사를 가진 키의 수.
9. <Ui i18n="contextSettings.llmDescription" en="Description for the LLM">LLM용 설명</Ui>: 이 프로젝트에서 그룹이 뜻하는 내용입니다. 이 설명은 절대 게임에 들어가지 않습니다.
10. <Ui i18n="common.advanced" en="Advanced">고급</Ui>: 값의 출처, 구분자, 접사 없는 변형.

</ShotLegend>

그룹의 순서가 키 안 접사의 순서입니다. i18next는 복수형이 마지막에 오기를 기대합니다: `key_male_one`.

### 고급 {#advanced}

<DocShot id="contexts/advanced" alt="고급 설정이 펼쳐진 복수형 그룹" />

<ShotLegend for="contexts/advanced">

1. 프로젝트 언어에서 도출한 CLDR 그룹의 값.
2. <Ui i18n="common.values" en="Values">값</Ui>: <Ui i18n="contextSettings.sourceList" en="List written here">여기에 적은 목록</Ui>, <Ui i18n="contextSettings.sourceCldrCardinal" en="Language plurals (CLDR)">언어의 복수형 (CLDR)</Ui>, <Ui i18n="contextSettings.sourceCldrOrdinal" en="Language ordinals (CLDR)">언어의 서수 (CLDR)</Ui>.
3. <Ui i18n="common.separator" en="Separator">구분자</Ui>: 접사 앞에 오는 문자로, i18next에서는 `_`입니다. 점은 거부됩니다.
4. <Ui i18n="contextSettings.allowsAbsentValue" en="The variant without this affix is legitimate">이 접사가 없는 변형도 정당함</Ui>: 접사 없는 키를 엔진의 대체 값으로 씁니다.

</ShotLegend>

## 키 나누기 {#decline}

키를 마우스 오른쪽 버튼으로 클릭 → <Ui i18n="keyMenu.createVariants" en="Create contexts…">문맥 만들기…</Ui>.

<DocShot id="contexts/modal" alt="문맥 만들기 창: 그룹마다 열 하나와 키 미리 보기" />

<ShotLegend for="contexts/modal">

1. 그룹의 체크박스는 그 그룹의 값을 모두 체크하거나 해제합니다.
2. <Ui i18n="contextVariants.absentValue" en="(none)">(없음)</Ui>: 이 접사가 없는 키도 만듭니다.
3. 만들어질 키, 기존 키, 삭제될 키의 미리 보기.
4. 버튼은 실제로 만들고 삭제할 수를 셉니다.

</ShotLegend>

체크하면 변형을 만들고, 체크를 해제하면 삭제합니다. 텍스트가 있는 변형은 삭제하기 전에 알려 줍니다.

## 트리와 편집기 {#display}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="contexts/tree" alt="키 트리: 기본 키와 펼쳐진 복수형 변형" />
</template>

<ShotLegend for="contexts/tree">

1. 기본 키의 배지: 그룹의 글자와 변형의 수입니다. 클릭하면 변형을 펼칩니다.
2. 기본 키 아래에 정리된 변형.
3. 변형이 접힌 다른 기본 키.

</ShotLegend>

배지를 마우스 오른쪽 버튼으로 클릭하면 모든 키를 펼치거나 접습니다.

</SideBySide>

<DocShot id="contexts/editor" alt="대화 편집기: 한 블록에 쌓인 키와 그 복수형 변형" />

<ShotLegend for="contexts/editor">

1. 변형을 블록에 표시할 그룹.
2. 키의 변형과 그룹.
3. 행마다의 접사.

</ShotLegend>

## 읽기 규칙 {#good-to-know}

- 마지막 세그먼트만 따집니다. `menu.one.save`에서 `one`은 복수형이 아닙니다.
- `menu.other`는 엔진이 읽는 방식대로 복수형으로 읽힙니다.
- CLDR 그룹은 프로젝트 언어의 범주만 제시합니다. 영어와 프랑스어에서는 `one`, `many`, `other`입니다.

## 관련 페이지 {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-naming translation/localization settings/project-settings" />
