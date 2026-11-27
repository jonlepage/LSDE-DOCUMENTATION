---
title: "소개"
description: "LSDE: 게임의 번역 키, 대화, 장면, 더빙을 다루는 데스크톱 편집기입니다."
outline: [2, 3]
verified: "2.9.1"
---

# 소개

LSDE는 게임 텍스트를 다루는 데스크톱 편집기입니다. 번역 키, 대화, 분기 장면, 더빙을 다룹니다. 게임 엔진이 사용하는 파일을 읽고 씁니다.

- 프로젝트는 `.lsde` 파일 하나에 담기며, 버전 관리할 수 있습니다.
- LLM은 여러분의 API 키로 작동합니다.
- LSDE는 Windows에서 작동합니다.

<DocShot id="blueprints/scene" alt="캔버스 위의 장면: 대사 하나, 선택지가 두 개인 선택, 응답 두 개, 메모 하나" />

## 기능 {#scope}

| 기능 | 페이지 |
|---|---|
| 키와 대사 | [키 트리](/ko/writing/keys-tree), [대화 편집기](/ko/writing/dialog-editor) |
| 캐릭터, 아이템, 장소 | [카드](/ko/writing/variables) |
| 복수형, 성별, 변형 | [문맥](/ko/writing/contexts) |
| 분기 장면 | [블루프린트](/ko/scenes/blueprints), [장면 리더](/ko/scenes/blueprint-reader) |
| 게임 파일 | [현지화](/ko/translation/localization), [장면 내보내기](/ko/scenes/graph-export) |
| 번역과 승인 | [LLM 번역](/ko/translation/translate-with-llm), [승인](/ko/translation/translation-status) |
| 더빙 | [더빙](/ko/voice/voices), [립싱크](/ko/voice/lipsync) |
| 에이전트로 제어 | [MCP](/ko/ai/mcp) |

## 시작하기 {#next}

<PageCards pages="getting-started/installation getting-started/first-project getting-started/workspace writing/keys-tree" />
