---
title: "프로젝트 설정"
description: ".lsde에 저장되는 설정을 섹션별로 정리하고, 구성 이전을 설명합니다."
outline: [2, 3]
verified: "2.9.1"
---

# 프로젝트 설정

프로젝트를 따라가는 설정이며, `.lsde`에 저장됩니다. 개인 설정은 [앱 설정](/ko/settings/app-settings)에 있습니다.

<DocShot id="project-settings/screen" alt="프로젝트 설정 화면: 검색과 섹션 목록" />

<ShotLegend for="project-settings/screen">

1. 검색은 모든 섹션에서 이름으로 설정을 찾습니다.
2. 섹션. 각 섹션은 해당 시스템의 페이지에서 설명합니다.

</ShotLegend>

## 섹션 {#sections}

| 섹션 | 내용 | 페이지 |
|---|---|---|
| <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">변수</Ui> | 카드 카테고리, 필드 | [카드](/ko/writing/variables) |
| <Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">데코레이터</Ui> | 텍스트 패턴, 색상, 인용하는 카드 | [대화 편집기](/ko/writing/dialog-editor) |
| <Ui i18n="feature.properties" en="Properties">속성</Ui> | 키의 필드 | [속성](/ko/writing/properties) |
| <Ui i18n="feature.blueprints" en="Blueprints">블루프린트</Ui> | 엔진의 어휘, 블록 속성, 함수 | [블루프린트](/ko/scenes/blueprints) |
| <Ui i18n="feature.voices" en="Voices">음성</Ui> | 캐릭터 음성, 입 모양 | [더빙](/ko/voice/voices), [립싱크](/ko/voice/lipsync) |
| <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">문맥</Ui> | 복수형, 성별, 서수 | [문맥](/ko/writing/contexts) |
| <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">제안</Ui> | 트리거 | [입력 제안](/ko/writing/suggestions) |
| <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">사용자 지정 작업</Ui> | 프로젝트의 LLM 작업 | [LLM 작업](/ko/ai/llm-tasks#custom) |
| <Ui i18n="feature.codeScan" en="Code scanner">코드 스캐너</Ui> | 소스 폴더, 정규식 | [코드 스캐너](/ko/translation/code-scan) |
| <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">익스포터</Ui> | 내보내기 대상 | [장면 내보내기](/ko/scenes/graph-export) |
| <Ui i18n="common.dictionary" en="Dictionary">사전</Ui> | 텍스트에 강제하는 어휘 | |
| <Ui i18n="common.images" en="Images">이미지</Ui> | 스크린샷의 품질과 용량 | [속성](/ko/writing/properties) |
| <Ui i18n="panel.projectSettings.sectionHistory" en="History">기록</Ui> | 텍스트마다 보관하는 버전 | [텍스트 기록](/ko/writing/text-history) |

## 이전 {#transfer}

<Ui i18n="panel.appSettings.title" en="App settings">앱 설정</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">백업</Ui> → <Ui i18n="appSettings.projectConfigurationTransfer" en="Project configuration">프로젝트 구성</Ui>은 프로젝트의 내용은 빼고 설정만 저장해, 다른 프로젝트에 적용할 수 있게 합니다.

- 항목마다 체크박스가 있습니다. 체크한 항목만 내보내고 가져옵니다.
- 키, 텍스트, 장면, 테이크, 이미지는 절대 포함되지 않습니다.

## 관련 페이지 {#related}

<PageCards pages="settings/app-settings getting-started/project-file writing/variables scenes/graph-export translation/localization" />
