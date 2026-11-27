---
title: "Godot"
description: "Godot 번역 CSV, 장면과 GDScript 인터페이스, Godot 에디터에서 여는 링크."
outline: [2, 3]
verified: "2.9.1"
---

# Godot

`Godot [CSV]` 변형은 네임스페이스마다 `<namespace>.csv` 파일 하나를 쓰며, 키마다 행 하나, 언어마다 열 하나입니다. Godot는 `TranslationServer`로 이 파일을 불러오고, 게임은 `tr()`로 키를 읽습니다. [Godot 형식](https://docs.godotengine.org/en/stable/tutorials/i18n/internationalizing_games.html).

## 언어 파일 {#localization}

- 가져올 때 `?pluralrule` 행은 무시됩니다.
- `?context`와 `?plural` 열은 쓰지 않습니다. 복수형은 별도의 키(`apples_one`, `apples_other`)로 각각 한 행씩 나갑니다. [문맥](/ko/writing/contexts)을 참고하세요.
- 가져오기와 내보내기는 [현지화](/ko/translation/localization)에서 설정합니다.

## 장면 {#scenes}

장면은 `lsde-blueprints` JSON으로 내보내며, 장면마다 상수 하나를 담은 GDScript 인터페이스가 함께 나갑니다. GDScript용 LSDEDE 런타임이 게임 안에서 장면을 재생합니다. [장면 내보내기](/ko/scenes/graph-export), [LSDEDE 런타임](/ko/integration/runtime)을 참고하세요.

## 링크 {#deep-links}

```gdscript
OS.shell_open("lsde://scene/" + scene_id)
```

다른 동작은 [lsde:// 링크](/ko/integration/deep-links)에 있습니다.

## 관련 페이지 {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
