---
title: "모범 사례"
description: "키 이름 짓기, 번역하기 좋은 텍스트, 번역가와 LLM을 위한 문맥, 게임 저장소와 함께 관리하는 프로젝트."
outline: [2, 3]
verified: "2.9.1"
---

# 모범 사례

## 키 {#keys}

- 코드 없이도 읽히는 경로를 쓰세요: `ui.menus.new_game.label`. <Ui i18n="task.fill" en="Fill in">채우기</Ui> 작업은 이 경로로 텍스트를 씁니다.
- 첫 번째 세그먼트는 네임스페이스이며, 언어 파일이 됩니다. [키 이름 규칙](/ko/writing/key-naming)을 참고하세요.
- 코드에는 키를 완전한 형태로 쓰세요. `` t(`items.${id}.name`) ``는 [스캐너](/ko/translation/code-scan)에 잡히지 않습니다. 값마다 전체 키를 연결한 테이블을 두면 연결이 유지됩니다.
- `i18nKey`처럼 고유한 이름의 데이터 필드는 정규식으로 찾을 수 있습니다. `key`는 무엇이든 가리킬 수 있습니다.

| 피할 것 | 문제 |
|---|---|
| `game.events.001` | 너무 모호합니다. 이 이벤트는 어디에 쓰이나요? |
| `scenes.scenes_harbor.intro` | 경로가 반복됩니다 |
| `ui.menus.new_game_label` | 마지막 세그먼트에 두 정보가 붙어 있습니다 |

## 텍스트 {#writing}

- 키마다 완전한 문장 하나를 쓰세요. 두 키를 이어 붙이거나 `split()`으로 나눈 텍스트는 피하세요. 어순은 언어마다 다릅니다.
- 화면 밖에서도 이해되는 텍스트를 쓰세요. “여기를 클릭하세요”보다 “결제 계속하기”가 낫습니다.
- 이름이 있는 마커를 쓰세요. `{0}`보다 `{{count}}`가 낫습니다. 태그에는 스타일이 아니라 식별자를 붙이세요: `<img id=1/>`.
- 범용 텍스트에는 관용구나 말장난을 넣지 마세요.
- 복수형과 성별은 코드가 아니라 변형(`_one`, `_female`)으로 처리하세요. 언어마다 모든 형태를 씁니다. [문맥](/ko/writing/contexts)을 참고하세요.

## 문맥 {#context}

| 수단 | 내용 |
|---|---|
| [메모](/ko/writing/notes) | 무슨 일이 일어나는지와 대사의 말투 |
| [속성](/ko/writing/properties) | 표시 제약, 화면 스크린샷 |
| [카드](/ko/writing/variables) | 캐릭터와 그 말투 |
| [사용자 지정 작업](/ko/ai/llm-tasks#custom) | LLM 요청에 함께 보내는 컨텍스트 |

## 프로젝트와 저장소 {#project}

- `.lsde`를 게임 저장소에 두고, <Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">압축 해제된 복사본</Ui>을 체크해 Git에서 차이를 읽으세요.
- 익스포터를 저장 시 실행되도록 설정하세요. 게임 파일이 프로젝트를 따라갑니다. [장면 내보내기](/ko/scenes/graph-export)를 참고하세요.
- [언어 간 불일치](/ko/translation/cross-language-checks) 감시를 켜세요. 잃어버린 토큰이 게임에 들어가기 전에 보입니다.
- 검토한 번역은 승인하세요. 실수로 바뀌지 않습니다. [승인](/ko/translation/translation-status)을 참고하세요.
- 스캐너가 누락되었다고 알리는 키를 만들기 전에 게임 파일을 다시 가져오세요.

## 관련 페이지 {#related}

<PageCards pages="writing/key-naming writing/contexts writing/notes translation/code-scan translation/cross-language-checks" />
