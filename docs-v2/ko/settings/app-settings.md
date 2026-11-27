---
title: "앱 설정"
description: "모든 프로젝트에 공통인 이 컴퓨터의 설정을 섹션별로 정리하고, 구성 이전을 설명합니다."
outline: [2, 3]
verified: "2.9.1"
---

# 앱 설정

이 컴퓨터에서 사용자를 따라가는 설정이며, `.lsde`에는 절대 들어가지 않습니다. 이 설정은 프로젝트 데이터를 건드리지 않습니다.

<DocShot id="app-settings/screen" alt="앱 설정 화면: 섹션 목록" />

<ShotLegend for="app-settings/screen">

1. 섹션. 마지막으로 연 섹션을 다음 세션에서도 기억합니다.

</ShotLegend>

## 섹션 {#sections}

| 섹션 | 내용 | 페이지 |
|---|---|---|
| <Ui i18n="panel.appSettings.sectionGeneral" en="General">일반</Ui> | 압축 표시, 메시지 표시 시간, 상태 표시줄 카운터, MCP 브리지, LLM 숨기기 | [MCP](/ko/ai/mcp#settings) |
| <Ui i18n="common.appearance" en="Appearance">모양</Ui> | 테마, 색상, 밀도 | [작업 공간](/ko/getting-started/workspace) |
| <Ui i18n="panel.appSettings.sectionTypography" en="Typography">타이포그래피</Ui> | 글꼴, 크기, 굵기, 줄 간격 | |
| <Ui i18n="common.languages" en="Languages">언어</Ui> | 두 작업 언어. 1번이 인터페이스 언어이며, <kbd>F1</kbd> 키로 맞바꿉니다 | [첫 프로젝트](/ko/getting-started/first-project) |
| <Ui i18n="panel.appSettings.sectionExternalEditor" en="External editor">외부 편집기</Ui> | 스캐너에서 여는 소프트웨어 | [코드 스캐너](/ko/translation/code-scan) |
| <Ui i18n="feature.codeScan" en="Code scanner">코드 스캐너</Ui> | 스캔 한도 | [코드 스캐너](/ko/translation/code-scan) |
| <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">AI 공급자</Ui> | API 키, 모델, 기본 LLM | [LLM 공급자](/ko/ai/llm-providers) |
| <Ui i18n="common.aiTasks" en="AI tasks">AI 작업</Ui> | 지시, 시스템 메시지 | [LLM 작업](/ko/ai/llm-tasks) |
| <Ui i18n="panel.appSettings.sectionSpelling" en="Spelling">맞춤법</Ui> | 검사할 언어, 허용 단어 | |
| <Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> | 압축 해제된 복사본 | [프로젝트 파일](/ko/getting-started/project-file#git) |
| <Ui i18n="panel.appSettings.sectionBackup" en="Backup">백업</Ui> | 백업, 구성 이전 | [프로젝트 파일](/ko/getting-started/project-file) |

## 이전 {#transfer}

<Ui i18n="panel.appSettings.sectionBackup" en="Backup">백업</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">소프트웨어 구성</Ui>은 설정을 읽고 수정할 수 있는 JSON 파일로 씁니다.

- 항목마다 체크박스가 있습니다. 내보낼 때나 가져올 때나 체크하지 않은 항목은 건드리지 않습니다.
- API 키는 이 컴퓨터의 보관소에 남습니다.
- 가져오기는 V1이 내보낸 파일도 받습니다.

## 관련 페이지 {#related}

<PageCards pages="settings/project-settings ai/llm-providers getting-started/workspace getting-started/project-file settings/event-log" />
