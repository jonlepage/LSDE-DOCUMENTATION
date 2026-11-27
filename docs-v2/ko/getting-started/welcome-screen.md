---
title: "시작 화면"
description: "프로젝트 만들기와 열기, 최근 프로젝트, 인터페이스 언어, 데모 프로젝트."
outline: [2, 3]
verified: "2.9.1"
---

# 시작 화면

열린 프로젝트가 없을 때 표시되는 화면입니다.

<DocShot id="welcome-screen/welcome" alt="LSDE 시작 화면" />

<ShotLegend for="welcome-screen/welcome">

1. 두 작업 언어. 1번이 인터페이스 언어이며, <kbd>F1</kbd> 키로 두 언어를 맞바꿉니다.
2. <Ui i18n="welcome.card.loadProject.title" en="Load a project">프로젝트 불러오기</Ui>: `.lsde` 파일을 엽니다.
3. <Ui i18n="welcome.card.newProject.title" en="New project">새 프로젝트</Ui>. [첫 프로젝트](/ko/getting-started/first-project)를 참고하세요.
4. <Ui i18n="welcome.card.demoProject.title" en="Demo project">데모 프로젝트</Ui>
5. <Ui i18n="welcome.recent.title" en="Recent projects">최근 프로젝트</Ui>
6. <Ui i18n="welcome.whatsNew" en="What's new">새로운 기능</Ui>, <Ui i18n="feature.documentation" en="Documentation">문서</Ui>, <Ui i18n="welcome.support" en="Support">지원</Ui>.

</ShotLegend>

## 최근 프로젝트 {#recent}

| 작업 | 동작 |
|---|---|
| <Ui i18n="welcome.recent.pin" en="Pin">고정</Ui> | 항목을 <Ui i18n="welcome.recent.clear" en="Clear history (keeps pinned)">기록 비우기</Ui>에서 보호합니다. |
| <Ui i18n="welcome.recent.reveal" en="Show in folder">폴더에서 보기</Ui> | 탐색기에서 파일을 보여 줍니다. |
| <Ui i18n="welcome.recent.forget" en="Remove from list">목록에서 제거</Ui> | 항목을 지웁니다. |

목록에는 개수 제한이 없습니다. 파일이 사라진 항목은 클릭하면 목록에서 빠집니다. 버전 열은 파일을 쓴 LSDE의 버전을 나타냅니다.

## 데모 {#demo-projects}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="welcome-screen/demo-projects" alt="데모 프로젝트 창" />
</template>

1. 이름과 설명에서 찾는 검색 <Zone for="welcome-screen/demo-projects" n="1" />.
2. 함께 적용할 수 있는 기술별 필터 <Zone for="welcome-screen/demo-projects" n="2" />.
3. 프로젝트 카드 <Zone for="welcome-screen/demo-projects" n="3" />: 기술, 내용, 언어, 버전.

제공된 프로젝트는 절대 수정되지 않습니다. 처음 저장할 때 사본을 둘 위치를 묻습니다.

</SideBySide>

데모를 추가하려면 창 아래쪽에 표시된 폴더에 `.lsde` 파일을 넣으세요(<Ui i18n="common.revealFolder" en="Show folder">폴더 열기</Ui>).

## 관련 페이지 {#related}

<PageCards pages="getting-started/first-project getting-started/project-file getting-started/license settings/app-settings" />
