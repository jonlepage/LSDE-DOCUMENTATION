---
title: "작업 공간"
description: "패널, 탭, 분리된 창, 저장된 레이아웃, 보기 메뉴."
outline: [2, 3]
verified: "2.9.1"
---

# 작업 공간

작업 공간은 셀에 배치된 패널로 이루어지며, 패널마다 탭이 있습니다.

<DocShot id="workspace/window" alt="LSDE 창, 집필 레이아웃" />

<ShotLegend for="workspace/window">

1. 애플리케이션 메뉴.
2. 점은 저장하지 않은 변경이 있음을 나타냅니다.
3. 저장된 레이아웃.
4. 패널 바로 가기: 클릭하면 패널을 열거나 닫습니다.
5. 셀의 탭.
6. 상태 표시줄: 카운터, 대기 중인 변경, LLM 공급자.

</ShotLegend>

## 패널 {#panels}

- 탭을 다른 탭 막대로 드래그하면 그곳에 쌓입니다.
- 구분선으로 셀 크기를 조절합니다.
- 패널을 닫아도 잃는 것은 없습니다. 내용은 프로젝트에 있습니다.
- 전체 패널 목록은 보기 → <Ui i18n="viewMenu.panels" en="Panels">패널</Ui>에 있습니다.

<SideBySide media="right" width="220px">
<template #media>
<DocShot id="workspace/tab-bar" alt="탭 막대 끝의 버튼" />
</template>

마우스를 올리면 탭 막대 끝에 버튼 세 개가 나타납니다.

<ShotLegend for="workspace/tab-bar">

1. <Ui i18n="dock.detachView" en="Detach view into a window">보기를 별도 창으로 분리</Ui>
2. <Ui i18n="dock.maximize" en="Maximize panel">패널 최대화</Ui>
3. <Ui i18n="common.advancedActions" en="Advanced actions">고급 작업</Ui>

</ShotLegend>
</SideBySide>

## 분리된 창 {#detach}

선택 항목은 기본 창과 계속 공유됩니다.

| 버튼 | 동작 |
|---|---|
| <Ui i18n="dock.reattachView">보기를 레이아웃으로 되돌리기</Ui> | 패널이 원래 자리로 돌아갑니다. |
| <Ui i18n="dock.detachedWindow.pinOnTop">다른 창보다 앞에 유지</Ui> | 창이 맨 앞에 유지됩니다. |
| 닫기 버튼 | 패널을 닫습니다. 다시 열면 분리된 창으로 돌아옵니다. |

연결이 끊긴 화면에 남은 창은 시작할 때 보이는 화면으로 돌아옵니다.

## 패널 메뉴 {#system-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/system-menu" alt="패널의 고급 작업 메뉴" />
</template>

<Ui i18n="common.advancedActions">고급 작업</Ui>은 패널의 작업을 나열한 다음, 아래 항목을 보여 줍니다.

<ShotLegend for="workspace/system-menu">

1. 이 패널에 대한 질문. [어시스턴트](/ko/ai/assistant)에 준비되며, 전송되지는 않습니다.
2. <Ui i18n="feature.documentation" en="Documentation">문서</Ui>
3. <Ui i18n="viewMenu.panels" en="Panels">패널</Ui>

</ShotLegend>

<Ui i18n="common.restoreDefaults" en="Restore defaults">기본값 복원</Ui>은 실행하기 전에 되돌릴 항목을 나열합니다.

</SideBySide>

## 레이아웃 {#layouts}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="workspace/layouts-menu" alt="저장된 레이아웃 메뉴" />
</template>

배지마다 레이아웃 하나를 불러옵니다. 집필, 블루프린트, 음성, 설정의 네 가지가 기본으로 제공됩니다. 레이아웃에는 분리된 창도 포함됩니다.

<ShotLegend for="workspace/layouts-menu">

1. <Ui i18n="layouts.new" en="New layout">새 레이아웃</Ui>: 현재 배치를 이름을 붙여 저장합니다.
2. <Ui i18n="layouts.load" en="Load a layout">레이아웃 불러오기</Ui>, 수정, 삭제.
3. <Ui i18n="layouts.compact" en="Compact display">간결한 표시</Ui>: 헤더에 이 메뉴만 남습니다.
4. <Ui i18n="layouts.lockOrder" en="Lock the order">순서 잠금</Ui>: 마우스로 배지를 옮길 수 없습니다.
5. <Ui i18n="viewMenu.restoreLayout" en="Restore the original layout">기본 레이아웃 복원</Ui>: 확인 후 패널과 기본 제공 레이아웃 네 개를 되돌립니다.

</ShotLegend>
</SideBySide>

## 보기 메뉴 {#view-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/view-menu" alt="보기 메뉴" />
</template>

<ShotLegend for="workspace/view-menu">

1. <Ui i18n="viewMenu.panels" en="Panels">패널</Ui>
2. <Ui i18n="feature.zenMode" en="Focus mode">집중 모드</Ui>: <Ui i18n="viewMenu.zenOff">모두 표시</Ui>, <Ui i18n="viewMenu.zenPanels">패널 헤더 숨기기</Ui>, <Ui i18n="viewMenu.zenFull">주변 요소 모두 숨기기</Ui>. <kbd>F11</kbd> 키로 하나씩 전환합니다.
3. <Ui i18n="common.theme" en="Theme">테마</Ui>
4. <Ui i18n="viewMenu.layouts" en="Layouts">레이아웃</Ui>

</ShotLegend>
</SideBySide>

LSDE는 닫을 때 레이아웃, 분리된 창, 프로젝트 안의 현재 위치를 기억합니다.

## 관련 페이지 {#related}

<PageCards pages="getting-started/project-file settings/app-settings ai/assistant resources/shortcuts" />
