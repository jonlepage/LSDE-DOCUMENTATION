---
title: "MCP"
description: "Claude Code, Cursor 같은 MCP 에이전트를 열린 프로젝트에 연결합니다: 설치, 쓰기, 보안."
outline: [2, 3]
verified: "2.9.1"
---

# MCP

Claude Code나 Cursor 같은 MCP 에이전트는 열린 프로젝트에서 작업합니다. 읽고, 만들고, 설정하고, 번역합니다.

## 설치 {#setup}

게임 프로젝트 루트의 `.mcp.json` 파일에 서버를 추가하세요.

```json
{
  "mcpServers": {
    "lsde": {
      "command": "npx",
      "args": ["-y", "@lsde/mcp-server@2"]
    }
  }
}
```

LSDE를 연 상태에서 에이전트를 다시 시작하세요. `@2`는 LSDE 2용이고, `@1`은 계속 LSDE 1용입니다.

| 도구 | 역할 |
|---|---|
| `lsde_describe_capabilities` | 도구를 나열합니다. 목록은 패키지가 아니라 열린 LSDE에서 옵니다 |
| `lsde_connection_status` | 도구가 나타나지 않는 이유를 알려 줍니다: LSDE가 닫힘, 브리지가 꺼짐, 라이선스 |

## 쓰기 {#writes}

| 에이전트의 작업 | 결과 |
|---|---|
| 읽기 | 아무것도 바뀌지 않습니다 |
| 구조: 키, 카드, 장면, 설정 | 열린 프로젝트에 씁니다. 디스크는 저장할 때 바뀝니다 |
| 게임 텍스트 | 수락할 제안이 됩니다. [대기 중인 변경](/ko/translation/pending-changes)을 참고하세요 |
| 내보내기, 음성 생성 | 디스크에 쓰거나, 요금이 부과되는 호출을 사용합니다 |

호출마다 오른쪽 아래에 메시지가 나타납니다: <Ui i18n="toast.mcpReads" en="Assistant — read">어시스턴트 — 읽기</Ui>, <Ui i18n="toast.mcpWritesProject" en="Assistant — project changed">어시스턴트 — 프로젝트 변경됨</Ui>, <Ui i18n="toast.mcpProposes" en="Assistant — changes to review">어시스턴트 — 검토할 변경 사항</Ui>, <Ui i18n="toast.mcpSpends" en="Assistant — paid generation">어시스턴트 — 유료 생성</Ui>.

저장하지 않고 프로젝트를 닫으면 마지막 저장 이후 에이전트가 쓴 모든 내용이 취소됩니다.

장면 전체는 [장면 생성](/ko/scenes/sequence-generation)을 참고하세요.

## 브리지 설정 {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">앱 설정</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">일반</Ui>:

| 설정 | 기본값 | 동작 |
|---|---|---|
| <Ui i18n="appSettings.mcpBridgeOpen" en="Open the bridge port">브리지 포트 열기</Ui> | 체크됨 | 체크를 해제하면 어떤 에이전트도 프로젝트에 닿지 못합니다 |
| <Ui i18n="appSettings.mcpBridgePort" en="Port">포트</Ui> | 9225 | 에이전트가 자동으로 찾습니다 |
| <Ui i18n="appSettings.mcpBridgeFollow" en="Follow the agent">에이전트 따라가기</Ui> | | 수정할 때마다 해당 화면을 엽니다. 입력 중에는 예외입니다 |

## 보안 {#security}

- 브리지는 이 컴퓨터 자체의 요청만 받습니다.
- 시작할 때마다 새로 만드는 32바이트 토큰이 `~/.lsde/mcp-bridge.json`에 쓰입니다.
- 브라우저에서 온 요청은 거부됩니다.
- 브리지는 Professional, Enterprise, Education 플랜과 체험에 포함됩니다. [라이선스](/ko/getting-started/license)를 참고하세요.

## 관련 페이지 {#related}

<PageCards pages="translation/pending-changes scenes/sequence-generation integration/deep-links ai/llm-providers getting-started/license" />
