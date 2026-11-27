---
title: "검색"
description: "대화 편집기에서 찾기: 대소문자, 단어 단위, 정규식, 제안되는 바꾸기."
outline: [2, 3]
verified: "2.9.1"
---

# 검색

검색은 편집기에 표시된 내용, 즉 선택한 폴더와 보이는 언어를 대상으로 합니다. 프로젝트 전체를 찾으려면 [키 트리](/ko/writing/keys-tree)의 검색을 사용하세요.

<kbd>Ctrl</kbd> + <kbd>F</kbd>는 검색을 엽니다. <kbd>Alt</kbd> + <kbd>F</kbd>는 바꾸기가 펼쳐진 상태로 엽니다.

## 검색 상자 {#hud}

<DocShot id="search-replace/hud" alt="편집기 위에 열린 검색 상자, 텍스트에 강조된 일치 항목" />

<ShotLegend for="search-replace/hud">

1. <Ui i18n="common.search" en="Search…">검색…</Ui>: 일치 항목이 대사에 강조 표시됩니다.
2. 전체 중 현재 일치 항목의 위치.
3. <Ui i18n="common.matchCase" en="Match case">대소문자 구분</Ui>, <Ui i18n="panel.search.wholeWord" en="Whole word">단어 단위</Ui>, <Ui i18n="common.regularExpression" en="Regular expression">정규식</Ui>.
4. <Ui i18n="panel.search.previous" en="Previous match">이전 항목</Ui>, <Ui i18n="panel.search.next" en="Next match">다음 항목</Ui>, <Ui i18n="panel.search.close" en="Close search">검색 닫기</Ui>.
5. <Ui i18n="panel.search.toggleReplace" en="Show replace">바꾸기 표시</Ui>는 바꾸기 줄을 펼칩니다.
6. <Ui i18n="panel.search.replacePlaceholder" en="Replace with…">바꿀 내용…</Ui>: 바꿀 텍스트입니다.
7. <Ui i18n="panel.search.replace" en="Propose replacing this match">이 항목의 바꾸기 제안</Ui>, <Ui i18n="panel.search.replaceAll" en="Propose replacing every match">모든 항목의 바꾸기 제안</Ui>.

</ShotLegend>

| 키 | 동작 |
|---|---|
| <kbd>Enter</kbd> | 다음 일치 항목 |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | 이전 일치 항목 |
| <kbd>Esc</kbd> | 검색을 닫습니다 |

## 바꾸기 {#proposal}

바꾸기는 바로 쓰이지 않습니다. 영향을 받는 텍스트마다 언어별로 제안이 만들어집니다.

<DocShot id="search-replace/proposal" alt="바꾸기 제안: 현재 텍스트, 제안된 바꾸기, 거부와 수락 버튼" />

<ShotLegend for="search-replace/proposal">

1. <Ui i18n="panel.dialogEditor.taskSource" en="Current text">현재 텍스트</Ui>: 프로젝트에 있는 그대로의 텍스트입니다.
2. <Ui i18n="panel.dialogEditor.replaceProposal" en="Proposed replacement">제안된 바꾸기</Ui>: 빨간색은 빠지는 부분, 초록색은 들어오는 부분입니다.
3. <Ui i18n="common.refuse" en="Refuse">거부</Ui>: 텍스트가 바뀌지 않습니다.
4. <Ui i18n="common.accept" en="Accept">수락</Ui>: 바꾸기가 프로젝트에 쓰입니다.

</ShotLegend>

[대기 중인 변경](/ko/translation/pending-changes)을 참고하세요.

## 제한 {#good-to-know}

- 정규식에서도 바꿀 내용은 글자 그대로 쓰입니다. `$1`은 `$1` 그대로 쓰입니다.
- LLM 작업이 사용 중인 키는 건너뛰며, 따로 집계합니다.
- 일치 항목이 2,000개를 넘으면 개수에 `+`가 붙지만, 모두 바뀝니다.

## 관련 페이지 {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/pending-changes writing/text-history" />
