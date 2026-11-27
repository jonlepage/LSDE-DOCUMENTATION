---
title: "프로젝트 파일"
description: ".lsde의 내용, 저장, 안전 백업, Git용 사본."
outline: [2, 3]
verified: "2.9.1"
---

# 프로젝트 파일

프로젝트는 `.lsde` 파일 하나에 담깁니다. 키, 모든 언어의 텍스트, 속성, 장면, 프로젝트 설정, 이미지, 음성 테이크가 들어 있습니다.

환경 설정(테마, 글꼴, 레이아웃, 언어), API 키, 현재 키, 열린 탭은 컴퓨터에 남습니다.

## 파일 메뉴 {#file-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="project-file/file-menu" alt="파일 메뉴" />
</template>

<ShotLegend for="project-file/file-menu">

1. <Ui i18n="menuItem.newProject" en="New project">새 프로젝트</Ui> <kbd>Ctrl</kbd> + <kbd>N</kbd>
2. <Ui i18n="menuItem.openProject" en="Open project…">프로젝트 열기…</Ui> <kbd>Ctrl</kbd> + <kbd>O</kbd>
3. <Ui i18n="common.save" en="Save">저장</Ui> <kbd>Ctrl</kbd> + <kbd>S</kbd>
4. <Ui i18n="menuItem.saveAs" en="Save as…">다른 이름으로 저장…</Ui> <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>
5. <Ui i18n="menuItem.revealProject" en="Open the project folder">프로젝트 위치 열기</Ui>
6. <Ui i18n="menuItem.closeProject" en="Close project">프로젝트 닫기</Ui>

</ShotLegend>
</SideBySide>

저장은 원자적으로 이루어집니다. 쓰는 도중에 중단되어도 이전 파일은 그대로 남습니다.

## 저장하지 않은 변경 {#unsaved}

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="project-file/unsaved-changes" alt="변경 사항을 잃기 전의 확인 질문" />
</template>

<ShotLegend for="project-file/unsaved-changes">

1. <Ui i18n="common.cancel" en="Cancel">취소</Ui>: 아무것도 바뀌지 않습니다. <kbd>Esc</kbd>와 닫기 버튼도 같습니다.
2. <Ui i18n="modal.confirm.discard" en="Don't save">저장 안 함</Ui>: 변경 사항을 잃습니다.
3. <Ui i18n="common.save" en="Save">저장</Ui>한 뒤 계속합니다. 저장에 실패하면 아무것도 닫히지 않습니다.

</ShotLegend>
</SideBySide>

## 안전 백업 {#backups}

<Ui i18n="panel.appSettings.title" en="App settings">앱 설정</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">백업</Ui>:

| 설정 | 동작 |
|---|---|
| <Ui i18n="appSettings.backupAutomatic">일정 간격으로</Ui> | 작업하는 동안, 변경이 있을 때만 프로젝트를 복사합니다. |
| <Ui i18n="appSettings.backupRoot">위치</Ui> | 사본을 두는 폴더입니다. 위치가 없으면 사본을 만들지 않습니다. |
| <Ui i18n="appSettings.backupInterval">간격</Ui> | 두 사본 사이의 시간입니다. |
| <Ui i18n="appSettings.backupKept">보관 개수</Ui> | 이 수를 넘으면 가장 오래된 사본을 삭제합니다. |
| <Ui i18n="appSettings.backupCaptureNow">지금 백업</Ui> | 즉시 사본을 만듭니다. |

::: warning
안전 백업은 프로젝트를 저장하지 않습니다. <kbd>Ctrl</kbd> + <kbd>S</kbd>는 여전히 필요합니다.
:::

## Git {#git}

<Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> → <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">압축 해제된 복사본</Ui>: 저장할 때마다 프로젝트를 Git이 읽을 수 있는 파일 폴더로도 씁니다. 프로젝트마다 하위 폴더 하나를 사용합니다.

::: warning LSDE가 관리하는 폴더
프로젝트에 속하지 않는 것은 모두 삭제됩니다. 이름이 점으로 시작하는 파일과 폴더는 예외입니다.
:::

## 두 번 클릭 {#double-click}

`.lsde` 파일을 두 번 클릭해 열려면 <Ui i18n="common.help" en="Help">도움말</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Windows 통합</Ui> → <Ui i18n="menuItem.registerProjectFileAssociation" en="Associate project files">프로젝트 파일 연결</Ui>을 사용하세요.

## 관련 페이지 {#related}

<PageCards pages="getting-started/welcome-screen getting-started/v1-projects settings/app-settings translation/localization" />
