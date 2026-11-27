---
title: "V1 프로젝트"
description: "V1 프로젝트 열기: 변환, 넘어오지 않는 요소, 그대로 남는 원본 파일."
outline: [2, 3]
verified: "2.9.1"
---

# V1 프로젝트

V1의 `.lsde`는 일반 프로젝트처럼 열리고 변환됩니다. 원본 파일은 절대 수정되지 않습니다.

## 열기 {#open}

<Steps>

1. <Ui i18n="menuItem.openProject" en="Open project…">프로젝트 열기…</Ui> 또는 <Ui i18n="welcome.card.loadProject.title" en="Load a project">프로젝트 불러오기</Ui>.
2. 메시지가 변환을 확인하고 넘어오지 않은 항목을 나열합니다.
3. <kbd>Ctrl</kbd> + <kbd>S</kbd>를 누르면 새 V2 파일을 저장할 위치를 묻습니다.

</Steps>

::: warning 최소 버전: 1.2
그보다 오래된 파일은 거부됩니다. 먼저 V1에서 열어 다시 저장하세요.
:::

## 변환 {#converted}

| V1 | LSDE 2 |
|---|---|
| 키, 텍스트, 트리 순서 | 동일 |
| 메타데이터 | [속성](/ko/writing/properties) |
| 텍스트 패턴 | 데코레이터 |
| 변수 | [카드](/ko/writing/variables). 변수의 유형은 카테고리가 됩니다 |
| 문맥 그룹 | [문맥](/ko/writing/contexts) |
| 언어 | [현지화](/ko/translation/localization) |
| 승인, 날짜 | [승인](/ko/translation/translation-status) |
| 텍스트 기록 | [텍스트 기록](/ko/writing/text-history). V1은 날짜를 보관하지 않았으므로 날짜는 없습니다 |
| 맞춤법 검사기 사전 | 프로젝트 사전 |
| 코드 스캐너 | [코드 스캐너](/ko/translation/code-scan) |
| 블루프린트, 시그니처 | [블루프린트](/ko/scenes/blueprints). 시그니처는 함수가 됩니다 |

## 넘어오지 않는 요소 {#not-converted}

- 음성과 그 오디오 파일.
- 블록 템플릿과 생성 프리셋.
- 블록에 첨부된 스크린샷.
- JavaScript로 작성한 가져오기 및 내보내기 스크립트. 프로젝트는 “사용자 지정 형식” 기술로 열립니다.

## V1 구성 {#configuration}

타이포그래피, 맞춤법 검사기, LLM 계정은 따로 가져옵니다. <Ui i18n="panel.appSettings.title" en="App settings">앱 설정</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">소프트웨어 구성</Ui> → <Ui i18n="appSettings.configurationImport" en="Import…">가져오기…</Ui>: V1이 내보낸 파일을 고르세요.

## 관련 페이지 {#related}

<PageCards pages="getting-started/project-file getting-started/welcome-screen settings/app-settings" />
