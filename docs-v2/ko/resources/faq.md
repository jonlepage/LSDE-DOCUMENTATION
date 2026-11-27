---
title: "FAQ"
description: "짧은 답변: 프로젝트 파일, 게임 파일, LLM, 음성, 인터페이스, 라이선스."
outline: [2, 3]
verified: "2.9.1"
---

# FAQ

## 프로젝트 {#project}

### `.lsde` 파일에는 무엇이 들어 있나요? {#lsde-file}

프로젝트 전체가 들어 있습니다: 키, 텍스트, 속성, 장면, 프로젝트 설정, 이미지, 음성 테이크. 개인 환경 설정과 API 키는 절대 들어가지 않습니다. [프로젝트 파일](/ko/getting-started/project-file)을 참고하세요.

### 프로젝트를 Git으로 관리할 수 있나요? {#git}

예. <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">압축 해제된 복사본</Ui>은 저장할 때마다 프로젝트를 파일 폴더로도 씁니다. [프로젝트 파일](/ko/getting-started/project-file#git)을 참고하세요.

### V1 프로젝트가 열리나요? {#v1}

예. 열 때 변환되며, 원본 파일은 절대 수정되지 않습니다. [V1 프로젝트](/ko/getting-started/v1-projects)를 참고하세요.

### LSDE가 알리지 않고 게임 파일에 쓰나요? {#game-files}

아니요. 클릭, <kbd>Ctrl</kbd> + <kbd>E</kbd>, 또는 저장 시 실행되도록 설정한 익스포터로 내보낼 때만 씁니다. [현지화](/ko/translation/localization)를 참고하세요.

## LLM {#llm}

### 어떤 LLM 공급자를 지원하나요? {#providers}

OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek, Ollama입니다. API 키가 없으면 무료 채팅 서비스가 응답합니다. [LLM 공급자](/ko/ai/llm-providers)를 참고하세요.

### API 키는 어디에 저장되나요? {#api-keys}

여러분 컴퓨터의 Windows 보관소에 저장됩니다. `.lsde`에 담겨 옮겨지는 일은 절대 없습니다.

### LLM의 응답이 텍스트를 덮어쓸 수 있나요? {#llm-writes}

아니요. 응답은 제안이 되며, <Ui i18n="common.accept" en="Accept">수락</Ui>한 뒤에만 쓰입니다. [대기 중인 변경](/ko/translation/pending-changes)을 참고하세요.

### 검토한 번역은 어떻게 보호하나요? {#protect}

번역을 승인하세요. 행이 읽기 전용이 되고, LLM 작업이 그 행을 제외합니다. [승인](/ko/translation/translation-status)을 참고하세요.

## 음성 {#voices}

### 어떤 음성 공급자를 지원하나요? {#voice-providers}

ElevenLabs와, OpenAI 음성 합성 API와 호환되는 모든 서버입니다. [더빙](/ko/voice/voices)을 참고하세요.

### 여러 캐릭터가 같은 대사를 말할 수 있나요? {#cast}

예. 배정된 캐릭터마다 자기 테이크가 있으며, 누가 말할지는 게임이 고릅니다.

## 인터페이스 {#interface}

### 인터페이스 언어는 어떻게 바꾸나요? {#ui-language}

인터페이스는 1번 작업 언어를 따릅니다. <kbd>F1</kbd> 키로 두 작업 언어를 맞바꿉니다.

### 모든 단축키는 어디에서 보나요? {#shortcuts}

<Ui i18n="common.help" en="Help">도움말</Ui> → <Ui i18n="feature.shortcuts" en="Keyboard shortcuts">키보드 단축키</Ui> 또는 [단축키](/ko/resources/shortcuts) 페이지입니다.

## 라이선스 {#license}

### LSDE를 체험해 볼 수 있나요? {#trial}

예. 컴퓨터당 한 번, 20일 무료 체험이 있습니다. [라이선스](/ko/getting-started/license)를 참고하세요.

### 업데이트 기간이 끝나면 어떻게 되나요? {#updates-end}

기간 중에 게시된 버전은 평생 사용할 수 있습니다. 더 최신 버전은 갱신이 필요합니다.

### LSDE는 어떤 운영 체제에서 작동하나요? {#platforms}

Windows입니다.

## 관련 페이지 {#related}

<PageCards pages="getting-started/introduction getting-started/project-file getting-started/license resources/good-practices resources/shortcuts" />
