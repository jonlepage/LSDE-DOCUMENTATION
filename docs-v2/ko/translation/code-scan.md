---
title: "코드 스캐너"
description: "게임 코드 스캔: 키 호출, 누락된 키, 사용되지 않는 키, 하드코딩된 텍스트."
outline: [2, 3]
verified: "2.9.1"
---

# 코드 스캐너

스캐너는 정규식으로 게임의 소스 코드를 읽고 프로젝트의 키와 비교합니다. 코드는 절대 수정하지 않습니다. Professional, Enterprise, Education 플랜에 포함됩니다.

## 설정 {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">프로젝트 설정</Ui> → <Ui i18n="feature.codeScan" en="Code scanner">코드 스캐너</Ui> → <Ui i18n="codeScanSettings.sourceTitle" en="Source folder">소스 폴더</Ui>:

| 설정 | 값 |
|---|---|
| <Ui i18n="codeScanSettings.root" en="Folder path">폴더 경로</Ui> | 게임 코드의 루트 |
| <Ui i18n="codeScanSettings.exclude" en="Excluded folders">제외할 폴더</Ui> | 기본값은 `node_modules`, `.git`, `dist` 등입니다 |
| <Ui i18n="codeScanSettings.extensions" en="Scanned extensions">검사할 확장자</Ui> | 게임에서 쓰는 언어로 줄이세요 |

설정을 바꿀 때마다 1초 뒤에 스캔이 시작됩니다. 코드를 수정한 뒤에는 <Ui i18n="codeScan.rescan" en="Rescan now">지금 다시 검사</Ui>가 디스크를 다시 읽습니다.

<DocShot id="code-scan/patterns" alt="스캐너 정규식 편집기: 왼쪽은 목록, 오른쪽은 i18next 정규식" />

<ShotLegend for="code-scan/patterns">

1. 프로젝트의 정규식. `I18N` 배지는 키를, `RAW` 배지는 하드코딩된 텍스트를 찾습니다. 회색으로 표시된 정규식은 비활성 상태입니다.
2. 그룹별로 색이 칠해진 <Ui i18n="common.regularExpression" en="Regular expression">정규식</Ui>.
3. <Ui i18n="codeScanSettings.reject" en="Reject when the line">제외할 줄의 조건</Ui>: 줄의 내용에 따라 일치 항목을 제외합니다. 기본값은 주석입니다.
4. <Ui i18n="codeScanSettings.groupsTitle" en="Group assignment">그룹 지정</Ui>: 어떤 그룹이 키, 기본 텍스트, 네임스페이스를 담는지 정합니다. `?<key>`, `?<value>`, `?<namespace>`라는 이름의 그룹은 자동으로 지정됩니다.
5. <Ui i18n="codeScanSettings.testTitle" en="Test">시험</Ui>: 코드를 붙여 넣어 정규식을 시험합니다.

</ShotLegend>

`+`는 빈 정규식이나 템플릿을 추가합니다: i18next, Godot, C#, Lua, Roblox, JSX.

## 참조 {#references}

<DocShot id="code-scan/references" alt="참조 모드의 스캐너 패널: 파일 하나에 있는 키 네 개의 호출" />

<ShotLegend for="code-scan/references">

1. 네 가지 모드: <Ui i18n="codeScan.modeReferences" en="References in code">코드에서 참조하는 키</Ui>, <Ui i18n="codeScan.modeMissing" en="Keys missing from the project">프로젝트에 없는 키</Ui>, <Ui i18n="codeScan.modeOrphans" en="Keys no code calls">코드가 부르지 않는 키</Ui>, <Ui i18n="common.hardcodedText" en="Hardcoded text">하드코딩된 텍스트</Ui>.
2. 범위: <Ui i18n="codeScan.scopeCurrentKey" en="Current key and its descendants">현재 키와 그 하위 키</Ui>, <Ui i18n="codeScan.scopeWholeProject" en="Whole project">프로젝트 전체</Ui>.
3. 마지막 스캔의 결과와 <Ui i18n="codeScan.rescan" en="Rescan now">지금 다시 검사</Ui>.
4. 코드의 줄과 찾은 키. 클릭하면 트리에서 키를 선택합니다.
5. <Ui i18n="codeScan.ignore" en="Stop showing this">더 이상 표시하지 않기</Ui>: 오탐을 제외합니다.
6. Windows 탐색기에서 <Ui i18n="codeScan.revealFile" en="Reveal file">파일 위치 열기</Ui>.

</ShotLegend>

- 네임스페이스가 없는 호출 `t('menu.main.start')`도 `ui.menu.main.start` 키를 찾아냅니다.
- 코드 줄을 클릭하면 앱 설정에서 지정한 외부 편집기로 파일을 엽니다.

## 누락된 키 {#missing}

<DocShot id="code-scan/missing" alt="누락된 키 모드: 코드가 호출하는 키 두 개를 ui 네임스페이스 아래에 만들 준비가 됨" />

<ShotLegend for="code-scan/missing">

1. <Ui i18n="codeScan.selectAll" en="Select all">모두 선택</Ui>. 키마다 체크박스도 있습니다.
2. <Ui i18n="codeScan.createUnder" en="Create under">만들 위치</Ui>: 코드에서 찾은 경로 앞에 붙일 네임스페이스입니다.
3. <Ui i18n="codeScan.createSelected" en="Create 2 key(s)">키 2개 만들기</Ui>는 선택한 키를 만듭니다.
4. 만들어질 경로.

</ShotLegend>

호출에 있는 기본 텍스트 `t('menu.main.credits', 'Credits')`는 기준 언어에 쓰입니다.

::: warning 게임 파일이 아니라 프로젝트와 비교합니다
프로젝트가 게임의 번역 파일보다 뒤처져 있으면 먼저 다시 가져오세요([현지화](/ko/translation/localization)). 그러지 않으면 키가 빈 채로 만들어집니다.
:::

실행 중에 만들어지는 키 `` t(`${id}.description`) ``는 제안되지 않습니다. 그 정규식은 <Ui i18n="codeScanSettings.dynamicKeyTemplate" en="Keys built at runtime">실행 중에 만들어지는 키</Ui>에서 설정합니다.

## 사용되지 않는 키 {#orphans}

스캔이 어디에서도 찾지 못한 키입니다. 트리의 <Ui i18n="panel.keysTree.filterDeadKeys" en="Dead keys">죽은 키</Ui> 필터가 같은 목록을 보여 줍니다.

- 장면의 대사, 카드의 이름, 호출되는 키의 변형은 이 목록에 나타나지 않습니다.
- 실행 중에 만들어지는 방식으로만 호출되는 키도 목록에 나타납니다. 삭제하기 전에 확인하세요.

## 하드코딩된 텍스트 {#hardcoded}

`title` 속성처럼 키를 거치지 않고 표시되는 텍스트입니다. 이 모드에는 활성 상태의 `RAW` 정규식이 필요합니다. <Ui i18n="codeScanSettings.skipHardcodedText" en="Hardcoded text to skip">제외할 하드코딩된 텍스트</Ui>는 번역하지 않을 텍스트를 뺍니다.

## 세부 사항 {#good-to-know}

- 스캔 한도(파일 수, 크기, 제한 시간)는 앱 설정에서 정합니다.
- 결과에 잡음이 많으면 먼저 확장자와 정규식을 줄이세요.

## 관련 페이지 {#related}

<PageCards pages="translation/localization writing/keys-tree writing/key-naming settings/project-settings ai/mcp" />
