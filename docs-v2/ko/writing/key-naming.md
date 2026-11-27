---
title: "키 이름 규칙"
description: "키 경로의 규칙: 만들 때의 거부, 가져올 때의 허용, 내보낼 때의 차단."
outline: [2, 3]
verified: "2.9.1"
---

# 키 이름 규칙

키의 경로는 키의 식별자입니다. 게임 코드는 이 경로로 키를 호출합니다.

```text
menu.options.audio
│    │       └─ 키
│    └───────── 폴더
└────────────── 네임스페이스
```

- 루트에 놓인 키에는 네임스페이스가 없습니다. 내보내기가 이를 알립니다.
- `__blueprints__` 폴더는 장면 전용입니다.

## 만들 때 거부되는 경로 {#refused}

<DocShot id="key-naming/refused-path" alt="새 키 창에서 거부된 경로" />

경로 <Zone for="key-naming/refused-path" n="1" />를 입력하는 동안, 거부 이유가 그 아래 <Zone for="key-naming/refused-path" n="2" />에 표시됩니다.

| 거부 | 예 |
|---|---|
| 연속된 두 점 | `menu..audio` |
| 시작이나 끝의 점 | `.menu`, `menu.` |
| 가장자리나 점 주위의 공백 | `menu. audio` |
| 보이지 않는 문자 | 스프레드시트에서 붙여 넣은 줄바꿈 없는 공백 |
| 512자 초과 | |
| 이미 키인 부모 | `menu.audio`에 텍스트가 있을 때 `menu.audio.volume` |
| 대소문자까지 같은 기존 경로 | `Menu.Audio`와 `menu.audio` |
| 네임스페이스 안의 `< > : " / \ \| ? *` | `ui:menu` |
| Windows 예약 이름 | `con`, `aux`, `nul`, `com1`, `lpt1` |

::: warning 막아 주는 손실
- 이미 키인 부모: 중첩 객체로 내보내면 부모의 텍스트가 사라집니다.
- 대소문자: Windows와 macOS에서 `main.json`과 `Main.json`은 같은 파일입니다.
:::

## 가져오기와 내보내기 {#import-export}

| 시점 | 잘못된 경로 |
|---|---|
| 만들기 | 이유와 함께 거부됩니다. |
| 가져오기 | 텍스트를 잃지 않도록 받아들이고 알립니다. 빈 세그먼트만 제외됩니다. |
| 내보내기 | 한 파일이 다른 파일을 덮어쓰게 되면 차단됩니다. |

## 규칙 {#conventions}

- 텍스트가 아니라 위치를 이름으로 정하세요. `menu.pause.resume`은 텍스트가 바뀌어도 여전히 맞습니다.
- 대소문자 표기를 하나로 유지하세요. 일부 엔진은 `Start`와 `start`를 구별하지 못합니다.

키 이름을 바꿔도 게임 코드는 수정되지 않습니다. [코드 스캐너](/ko/translation/code-scan)를 참고하세요.

## 관련 페이지 {#related}

<PageCards pages="writing/keys-tree translation/localization translation/code-scan resources/good-practices" />
