---
title: "현지화"
description: "게임의 번역 파일: 기술, 스마트 가져오기, 네임스페이스와 언어별 경로, 형식, 내보내기."
outline: [2, 3]
verified: "2.9.1"
---

# 현지화

<Ui i18n="panel.localization.title" en="Localization">현지화</Ui> 패널은 가져올 때 게임의 번역 파일을 읽고, 내보낼 때 다시 씁니다. 네임스페이스마다 언어별 파일이 하나씩 있습니다.

## 기술과 가져오기 {#import}

<DocShot id="localization/hero" alt="현지화 패널 위쪽: 기술, 형식, 문서, 스마트 가져오기" />

<ShotLegend for="localization/hero">

1. 게임의 기술: i18next, Unity, Godot, Unreal Engine, RPG Maker, GameMaker, Roblox, SugarCube 2…
2. 기술에 형식이 여러 개 있을 때 고르는 형식(CSV, XLIFF, JSON…).
3. 선택한 기술의 문서.
4. <Ui i18n="panel.localization.smartImport" en="Smart import">스마트 가져오기</Ui>: 번역 파일이 있는 폴더를 고릅니다.
5. <Ui i18n="panel.localization.advanced" en="Advanced options">고급 옵션</Ui>: 경로 패턴과 파일 형식.

</ShotLegend>

가져오기는 무엇이든 쓰기 전에 찾은 키, 언어, 네임스페이스를 표시합니다.

::: warning 가져오기는 대체합니다
<Ui i18n="panel.localization.importReplace" en="Replace and import">대체하고 가져오기</Ui>는 프로젝트의 모든 키를 대체합니다. 화면은 먼저 사라질 키와 속성을 잃을 키를 나열합니다.
:::

## 경로와 내보내기 {#export}

<DocShot id="first-project/export" alt="네임스페이스 하나, 언어별 파일 경로, 파일 내보내기 버튼" />

<ShotLegend for="first-project/export">

1. 할당된 파일 수가 표시된 네임스페이스.
2. 언어별 경로. <Ui i18n="panel.localization.pathPlaceholder" en="No file">파일 없음</Ui>: 이 언어는 쓰지 않습니다. 마우스 오른쪽 클릭은 경로를 지웁니다.
3. <Ui i18n="panel.localization.export" en="Export files">파일 내보내기</Ui>는 각 파일을 해당 경로에 씁니다.

</ShotLegend>

| 작업 | 동작 |
|---|---|
| <Ui i18n="panel.localization.fillAll" en="Fill every namespace path from one folder">폴더 하나로 모든 네임스페이스의 경로를 채웁니다</Ui> | 아무것도 쓰지 않고, 패턴에 따라 모든 경로를 채웁니다. |
| <Ui i18n="common.exportAs" en="Export as…">다른 이름으로 내보내기…</Ui> | 경로는 바꾸지 않고 같은 파일을 다른 폴더에 씁니다. |

두 파일이 같은 위치에 쓰게 되면 내보내기가 차단됩니다.

## 형식 {#format}

<Ui i18n="panel.localization.advanced" en="Advanced options">고급 옵션</Ui>에서 이 프로젝트의 형식을 설정합니다.

| 설정 | 값 |
|---|---|
| 경로 패턴 | `{locale}`과 `{namespace}` 토큰 사용 |
| <Ui i18n="panel.localization.flag.keyNesting" en="Key structure">키 구조</Ui> | 중첩 객체 또는 점으로 구분한 키 |
| 파일 | <Ui i18n="panel.localization.flag.jsonIndentation" en="Indentation">들여쓰기</Ui>, <Ui i18n="panel.localization.flag.lineEnding" en="EOL">EOL</Ui>, <Ui i18n="panel.localization.flag.finalNewline" en="Final newline">마지막 줄바꿈</Ui>, <Ui i18n="panel.localization.flag.byteOrderMark" en="BOM (UTF-8)">BOM (UTF-8)</Ui> |
| 내용 | <Ui i18n="panel.localization.flag.writeKeysWithoutTranslation" en="Write untranslated keys">번역 없는 키도 기록</Ui>, <Ui i18n="panel.localization.flag.sortKeysAlphabetically" en="Sort keys">키 정렬</Ui> |

미리 보기는 프로젝트의 파일이나 붙여 넣은 파일을 대상으로 <Ui i18n="panel.localization.previewWrites" en="What LSDE will write">LSDE가 기록할 내용</Ui>과 <Ui i18n="panel.localization.previewReads" en="What it understands from it">LSDE가 읽어 낸 내용</Ui>을 나란히 보여 줍니다.

## 세부 사항 {#good-to-know}

- 장면의 텍스트는 `__blueprints__` 네임스페이스 아래로 내보냅니다.
- 대상이 여러 곳이거나 승인된 번역만 내보내려면 익스포터를 사용하세요: [장면 내보내기](/ko/scenes/graph-export).

## 관련 페이지 {#related}

<PageCards pages="getting-started/first-project writing/key-naming scenes/graph-export translation/translation-status integration/unity" />
