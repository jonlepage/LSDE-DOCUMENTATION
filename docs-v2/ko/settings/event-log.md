---
title: "이벤트 로그"
description: "세션의 오류, 경고, 정보: 카운터, 필터, 코드, 메시지 설명."
outline: [2, 3]
verified: "2.9.1"
---

# 이벤트 로그

로그는 오른쪽 아래에 표시된 메시지를 코드와 세부 내용과 함께 모두 보관합니다. 로그는 세션 동안만 유지되며, 마지막 500줄을 보관합니다.

## 카운터 {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="event-log/footer" alt="상태 표시줄의 경고와 오류 카운터" />
</template>

<ShotLegend for="event-log/footer">

1. 경고: 요청한 작업이 이루어졌지만 단서가 붙었습니다.
2. 오류: 요청한 작업이 이루어지지 않았습니다.

</ShotLegend>

클릭하면 그 종류로 로그가 열립니다. 로그를 비우거나 프로젝트를 바꾸면 카운터가 0으로 돌아갑니다.

</SideBySide>

## 로그 {#log}

<DocShot id="event-log/log" alt="로그 창: 종류별 필터, 검색, 코드가 붙은 줄" />

<ShotLegend for="event-log/log">

1. 필터: <Ui i18n="common.errors" en="Errors">오류</Ui>, <Ui i18n="common.warnings" en="Warnings">경고</Ui>, <Ui i18n="common.information" en="Information">정보</Ui>.
2. <Ui i18n="eventLog.search" en="Search an event or a code">이벤트 또는 코드 검색</Ui>.
3. <Ui i18n="eventLog.copyAll" en="Copy everything shown">표시된 내용 모두 복사</Ui>, <Ui i18n="eventLog.clear" en="Clear the log">로그 비우기</Ui>.
4. 메시지의 코드. 클릭하면 복사됩니다. 지원팀에 전달하는 것이 이 코드입니다.

</ShotLegend>

줄을 펼치면 세부 내용이 나옵니다. 예를 들어 공급자의 응답 원문입니다. 반복된 메시지는 한 줄에 합산됩니다.

| 줄의 버튼 | 동작 |
|---|---|
| <Ui i18n="eventLog.explain" en="Ask the assistant what this message means">이 메시지의 의미를 어시스턴트에게 묻기</Ui> | [어시스턴트](/ko/ai/assistant#explain)에 이 메시지에 관한 질문을 준비합니다 |
| <Ui i18n="eventLog.copyEntry" en="Copy this line">이 줄 복사</Ui> | 메시지와 그 코드를 복사합니다 |
| <Ui i18n="eventLog.reveal" en="Show in the file explorer">탐색기에서 보기</Ui> | 내보내기 후처럼 메시지가 가리키는 폴더를 엽니다 |

메시지가 화면에 표시되는 시간은 앱 설정의 <Ui i18n="appSettings.messages" en="On-screen messages">화면 메시지</Ui>에서 설정합니다.

## 관련 페이지 {#related}

<PageCards pages="ai/assistant settings/app-settings ai/mcp translation/localization resources/faq" />
