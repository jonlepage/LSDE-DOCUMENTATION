---
title: "语言间不一致"
description: "与主语言相比，翻译中丢失或多出的令牌：设置、标记方式、筛选器。"
outline: [2, 3]
verified: "2.9.1"
---

# 语言间不一致

LSDE 将每条翻译与主语言进行比较，并提示丢失或多出的令牌。只比较那些指向键或卡片的装饰器的令牌。

## 设置 {#setting}

<Ui i18n="panel.appSettings.title" en="App settings">应用设置</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">常规</Ui> → <Ui i18n="appSettings.divergenceWatch" en="Cross-language inconsistencies">语言间不一致</Ui>。监视默认处于关闭状态。

<DocShot id="cross-language-checks/setting" alt="应用设置中的“语言间不一致”组" />

<ShotLegend for="cross-language-checks/setting">

1. <Ui i18n="appSettings.divergenceWatchTokens" en="Flag tokens lost in translation">标记翻译中丢失的令牌</Ui>：开启监视。
2. <Ui i18n="appSettings.divergenceLetterCase" en="Distinguish letter case">区分大小写</Ui>：`(lia)` 和 `(Lia)` 成为两个不同的令牌。

</ShotLegend>

## 编辑器 {#editor}

<DocShot id="cross-language-checks/editor" alt="以红色标出的块：法语翻译丢失了英语中存在的一个令牌" />

<ShotLegend for="cross-language-checks/editor">

1. 块的标题变为红色。
2. 有问题的行。其工具提示会指出差异：<Ui i18n="panel.divergence.missing" en="fr — amount is missing">fr：缺少 amount</Ui>。
3. 相关的令牌，在主语言中高亮显示。

</ShotLegend>

## 键树 {#tree}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="cross-language-checks/tree" alt="键树：有问题的键上显示一个三角形" />
</template>

<ShotLegend for="cross-language-checks/tree">

1. 有问题的键上的三角形。其工具提示会指出各处差异。

</ShotLegend>

<Ui i18n="panel.keysTree.filterDivergent" en="Language mismatch">语言不一致</Ui>筛选器只显示这些键。

</SideBySide>

## 细节 {#good-to-know}

- 空的翻译永远不会被提示：它属于缺少的翻译。
- 已停用的装饰器不在监视范围内。
- 如果所有语言都被标记，说明是主语言丢失了该令牌。

## 相关页面 {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/translation-status settings/app-settings settings/project-settings" />
