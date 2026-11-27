---
title: "RPG Maker"
description: "RPG Maker MZ와 MV: 게임 데이터의 텍스트, 또는 LEPASOFT i18n 플러그인의 번역 파일."
outline: [2, 3]
verified: "2.9.1"
---

# RPG Maker

LSDE는 RPG Maker MZ와 MV 게임을 번역합니다. VX Ace와 그 이전 버전은 지원하지 않습니다. 데이터가 JSON이 아니기 때문입니다.

| 변형 | 쓰는 대상 |
|---|---|
| `MZ [I18N-LEPASOFT]` | `data/i18n/<language>/` 안의 파일. 게임 데이터는 그대로 남습니다 |
| <Ui i18n="project.variant.rpgMakerMzGameData" en="MZ [GAME DATA]">MZ [게임 데이터]</Ui>, <Ui i18n="project.variant.rpgMakerMvGameData" en="MV [GAME DATA]">MV [게임 데이터]</Ui> | `data/` 안에 직접 쓰는 텍스트 |

## 읽는 항목 {#read}

가져오기는 RPG Maker 프로젝트 폴더를 가리키며, 다음을 추출합니다.

- 맵(`Map001.json`…), 적 그룹, 커먼 이벤트.
- 데이터베이스: 액터, 직업, 스킬, 아이템, 무기, 방어구, 적 캐릭터, 스테이트.
- `System.json`의 용어.
- MZ에서는 대화창 위에 표시되는 이름.

## 플러그인 사용 {#plugin}

`MZ [I18N-LEPASOFT]`는 언어마다 폴더 하나를 쓰며, 이 폴더는 데이터의 폴더 구조를 텍스트만 남겨 따릅니다. 기준 언어는 다시 쓰지 않습니다. 플러그인 [LSDE_i18n.js](https://raw.githubusercontent.com/jonlepage/LSDE-RMMZ-I18N/refs/heads/main/dist/LSDE_i18n.js)는 게임 안에 언어 선택을 추가합니다.

다시 가져오면 게임 데이터와 번역을 함께 다시 읽습니다.

## 플러그인 없이 {#game-data}

텍스트는 레이아웃을 유지한 채 `data/` 안의 원래 자리에 다시 쓰입니다. 이때 게임은 한 번에 한 언어만 담습니다. 게임을 건드리지 않고 시험하려면 <Ui i18n="common.exportAs" en="Export as…">다른 이름으로 내보내기…</Ui>를 사용하세요.

## 관련 페이지 {#related}

<PageCards pages="translation/localization getting-started/first-project translation/translate-with-llm translation/code-scan" />
