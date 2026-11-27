---
title: "언어 간 불일치"
description: "기준 언어와 비교해 번역에서 빠지거나 남는 토큰: 설정, 표시, 필터."
outline: [2, 3]
verified: "2.9.1"
---

# 언어 간 불일치

LSDE는 각 번역을 기준 언어와 비교해 빠지거나 남는 토큰을 알립니다. 키나 카드를 가리키는 데코레이터의 토큰만 비교합니다.

## 설정 {#setting}

<Ui i18n="panel.appSettings.title" en="App settings">앱 설정</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">일반</Ui> → <Ui i18n="appSettings.divergenceWatch" en="Cross-language inconsistencies">언어 간 불일치</Ui>. 감시는 기본적으로 꺼져 있습니다.

<DocShot id="cross-language-checks/setting" alt="앱 설정의 언어 간 불일치 그룹" />

<ShotLegend for="cross-language-checks/setting">

1. <Ui i18n="appSettings.divergenceWatchTokens" en="Flag tokens lost in translation">번역에서 누락된 토큰 표시</Ui>는 감시를 켭니다.
2. <Ui i18n="appSettings.divergenceLetterCase" en="Distinguish letter case">대소문자 구분</Ui>: `(lia)`와 `(Lia)`가 서로 다른 토큰이 됩니다.

</ShotLegend>

## 편집기 {#editor}

<DocShot id="cross-language-checks/editor" alt="빨갛게 물든 블록: 프랑스어 번역에서 영어에 있는 토큰이 빠짐" />

<ShotLegend for="cross-language-checks/editor">

1. 블록 헤더가 빨간색으로 바뀝니다.
2. 문제가 있는 행. 도구 설명이 차이를 알려 줍니다: <Ui i18n="panel.divergence.missing" en="fr — amount is missing">fr — amount 누락</Ui>.
3. 기준 언어에서 강조 표시된 해당 토큰.

</ShotLegend>

## 키 트리 {#tree}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="cross-language-checks/tree" alt="키 트리: 문제가 있는 키의 삼각형" />
</template>

<ShotLegend for="cross-language-checks/tree">

1. 문제가 있는 키의 삼각형. 도구 설명이 차이를 알려 줍니다.

</ShotLegend>

<Ui i18n="panel.keysTree.filterDivergent" en="Language mismatch">언어 불일치</Ui> 필터는 이 키들만 표시합니다.

</SideBySide>

## 세부 사항 {#good-to-know}

- 빈 번역은 알리지 않습니다. 빈 번역은 누락된 번역입니다.
- 비활성화한 데코레이터는 감시에서 빠집니다.
- 모든 언어가 표시되면 토큰을 잃은 쪽은 기준 언어입니다.

## 관련 페이지 {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/translation-status settings/app-settings settings/project-settings" />
