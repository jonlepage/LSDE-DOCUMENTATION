---
title: "입력 제안"
description: "트리거 키를 누르면 캐럿에 열리는 선택 목록: 키, 카드, 오디오 태그, 앞뒤로 삽입되는 텍스트."
outline: [2, 3]
verified: "2.9.1"
---

# 입력 제안

트리거 키를 누르면 캐럿 위치에 선택 목록이 열립니다. 고른 항목이 입력한 문자를 대체합니다. 목록은 대화 편집기, 음성, 장면의 블록에서 열립니다.

## 목록 {#list}

<DocShot id="suggestions/list" alt="대사 끝에서 $ 키로 연 목록과 상세 정보 블록" />

<ShotLegend for="suggestions/list">

1. <Ui i18n="suggest.search" en="Filter…">필터…</Ui>: 부분 순서 검색으로, `mnt`가 `menu.title`를 찾습니다.
2. 삽입되는 값: 키의 경로 또는 카드의 첫 번째 태그입니다.
3. 항목의 상세 정보: 기준 언어로 된 키의 텍스트 또는 카드의 메모입니다. <kbd>Ctrl</kbd> + <kbd>Space</kbd>로 보이거나 숨깁니다.

</ShotLegend>

| 키 | 동작 |
|---|---|
| <kbd>Enter</kbd> | 항목을 삽입합니다. |
| <kbd>Esc</kbd> | 목록을 닫습니다. 입력한 문자는 남습니다. |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | 삽입한 뒤에 누르면 항목을 지우고 입력한 문자를 되돌립니다. |

## 트리거 {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">프로젝트 설정</Ui> → <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">제안</Ui>.

<DocShot id="suggestions/settings" alt="프로젝트 설정의 제안 섹션, 첫 번째 트리거가 펼쳐짐" />

<ShotLegend for="suggestions/settings">

1. <Ui i18n="panel.projectSettings.suggestEnabledHint" en="Active">활성</Ui>: 체크를 해제하면 키를 눌러도 아무것도 열리지 않습니다.
2. 트리거의 이름.
3. <Ui i18n="panel.projectSettings.suggestRowKeystroke" en="Keystroke">키 입력</Ui>: 문자와 필요한 보조 키입니다.
4. <Ui i18n="panel.projectSettings.suggestRowInsert" en="Insertion">삽입</Ui>: 항목 앞뒤에 쓰는 텍스트입니다.
5. <Ui i18n="panel.projectSettings.suggestRowSources" en="Sources">소스</Ui>: <Ui i18n="suggest.groupProjectKeys" en="Project keys">프로젝트 키</Ui>, <Ui i18n="suggest.audioTagsToken" en="Audio tags">오디오 태그</Ui> 또는 카드 카테고리입니다. 배지 순서가 목록 안 그룹의 순서입니다.
6. 키가 목록을 여는 <Ui i18n="panel.projectSettings.suggestRowLocales" en="Languages">언어</Ui>. 마우스 오른쪽 클릭은 그 언어만 남깁니다.
7. 순서를 바꾸는 손잡이와 삭제.
8. <Ui i18n="common.trigger" en="Trigger">트리거</Ui>: 빈 트리거를 추가합니다.

</ShotLegend>

## 입력 규칙 {#matching}

- 체크한 보조 키는 반드시 눌러야 합니다.
- 체크를 해제해도 <kbd>Shift</kbd> 키와 <kbd>AltGr</kbd> 키는 허용됩니다. 키보드에 따라 `$`와 `{`를 이 키로 입력하기 때문입니다.
- <kbd>Ctrl</kbd>이나 <kbd>Alt</kbd>만으로는 목록이 열리지 않습니다. <kbd>Ctrl</kbd> + <kbd>V</kbd>는 계속 붙여넣기입니다.
- 여러 트리거가 일치하면 조건이 가장 많은 트리거가, 그다음에는 목록의 첫 번째 트리거가 우선합니다.

## 새 프로젝트 {#defaults}

| 키 | 소스 | 삽입 |
|---|---|---|
| `$` | <Ui i18n="suggest.groupProjectKeys" en="Project keys">프로젝트 키</Ui> | `$t(…)` |
| `<` | 없음 | `<…/>` |
| `#` | 없음 | 항목만 |

“…” 메뉴의 <Ui i18n="common.restoreDefaults" en="Restore defaults">기본값 복원</Ui>은 이 세 트리거를 되돌립니다.

## 세부 사항 {#good-to-know}

- 태그가 없거나 비활성화된 카드는 목록에 나타나지 않습니다.
- 모든 언어가 체크되어 있으면 나중에 추가한 언어도 체크됩니다.
- 트리거는 프로젝트에 저장됩니다. 상세 정보 표시는 개인 설정입니다: 앱 설정의 <Ui i18n="appSettings.suggestionDetails" en="Details during a suggestion">제안 중 상세 정보</Ui>.

## 관련 페이지 {#related}

<PageCards pages="writing/dialog-editor writing/variables writing/keys-tree voice/voices settings/project-settings settings/app-settings" />
