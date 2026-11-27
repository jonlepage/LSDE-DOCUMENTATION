---
title: "첫 프로젝트"
description: "프로젝트를 만들고, 언어를 확인하고, 키를 만들고, 게임 파일을 내보냅니다."
outline: [2, 3]
verified: "2.9.1"
---

# 첫 프로젝트

시작 화면부터 게임 파일까지의 단계입니다. 내보내기 전에는 게임 폴더에 아무것도 쓰지 않습니다.

## 1. 프로젝트 만들기 {#create}

<DocShot id="first-project/new-project" alt="프로젝트 만들기 창" />

시작 화면에서 <Ui i18n="welcome.card.newProject.title" en="New project">새 프로젝트</Ui>를 클릭한 다음:

<Steps>

1. <Ui i18n="modal.newProject.nameLabel" en="Project name">프로젝트 이름</Ui> <Zone for="first-project/new-project" n="1" />.
2. <Ui i18n="modal.newProject.popularLocales" en="Start with the most widely used languages">가장 널리 쓰이는 언어로 시작</Ui> <Zone for="first-project/new-project" n="2" />: 선택 사항입니다.
3. 게임 기술 <Zone for="first-project/new-project" n="3" />: 파일 형식을 정합니다.
4. <Ui i18n="modal.newProject.genresTitle" en="Project template">프로젝트 템플릿</Ui> <Zone for="first-project/new-project" n="4" />: 게임 유형에 맞는 초기 설정입니다.
5. 기술이 여러 형식을 제공하면 <Ui i18n="modal.newProject.variantTitle" en="Text format">텍스트 형식</Ui> <Zone for="first-project/new-project" n="5" />.
6. <Ui i18n="common.create" en="Create">만들기</Ui> <Zone for="first-project/new-project" n="6" />.

</Steps>

프로젝트는 시작 화면의 두 작업 언어를 받습니다. 1번 언어가 기준 언어가 됩니다.

## 2. 언어 확인 {#languages}

<DocShot id="first-project/languages" alt="현지화 패널의 프로젝트 언어" />

<Ui i18n="panel.localization.title" en="Localization">현지화</Ui> 패널:

1. <Ui i18n="panel.localization.referenceLocale" en="Main language">기준 언어</Ui> <Zone for="first-project/languages" n="1" />: 번역의 출발점이 되는 언어입니다.
2. <Ui i18n="panel.localization.addLocale" en="Install a language">언어 추가</Ui> <Zone for="first-project/languages" n="2" />.
3. 프로젝트 언어 <Zone for="first-project/languages" n="3" />: 드래그하여 순서를 바꿉니다. 이 순서가 편집기의 줄 순서입니다.

## 3. 키 만들기 {#keys}

[키 트리](/ko/writing/keys-tree) → <Ui i18n="common.newKey" en="New key…">새 키…</Ui>. `menu.options.audio` 같은 경로는 없는 폴더를 함께 만듭니다.

::: warning 만들기 전에 이름 정하기
게임 코드는 경로로 키를 호출합니다. [키 이름 규칙](/ko/writing/key-naming)을 참고하세요.
:::

## 4. 쓰기 {#write}

키를 선택하세요. [대화 편집기](/ko/writing/dialog-editor)가 언어마다 한 줄씩 표시합니다.

## 5. 내보내기 {#export}

<DocShot id="first-project/export" alt="네임스페이스, 언어별 파일, 내보내기" />

1. 네임스페이스 <Zone for="first-project/export" n="1" />마다 각 언어의 파일 경로 <Zone for="first-project/export" n="2" />를 입력하세요.
2. <Ui i18n="panel.localization.export" en="Export files">파일 내보내기</Ui> <Zone for="first-project/export" n="3" />.

게임에 이미 파일이 있다면 <Ui i18n="panel.localization.smartImport" en="Smart import">스마트 가져오기</Ui>가 그 파일을 읽습니다. [현지화](/ko/translation/localization)를 참고하세요.

## 6. 저장 {#save}

<kbd>Ctrl</kbd> + <kbd>S</kbd>. 처음 저장할 때 `.lsde` 파일을 둘 위치를 묻습니다. [프로젝트 파일](/ko/getting-started/project-file)을 참고하세요.

## 관련 페이지 {#related}

<PageCards pages="writing/keys-tree writing/key-naming writing/dialog-editor translation/localization" />
