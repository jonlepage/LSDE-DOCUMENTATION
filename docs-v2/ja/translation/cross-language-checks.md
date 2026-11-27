---
title: "言語間の不整合"
description: "主言語と比べて、翻訳で失われたトークンや余分なトークン：設定、表示、フィルター。"
outline: [2, 3]
verified: "2.9.1"
---

# 言語間の不整合

LSDE は各翻訳を主言語と比べ、失われたトークンや余分なトークンを警告します。比較するのは、キーまたはカードを指すデコレーターのトークンだけです。

## 設定 {#setting}

<Ui i18n="panel.appSettings.title" en="App settings">グローバル設定</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">一般</Ui> → <Ui i18n="appSettings.divergenceWatch" en="Cross-language inconsistencies">言語間の不整合</Ui>。監視は、既定でオフです。

<DocShot id="cross-language-checks/setting" alt="グローバル設定の「言語間の不整合」グループ" />

<ShotLegend for="cross-language-checks/setting">

1. <Ui i18n="appSettings.divergenceWatchTokens" en="Flag tokens lost in translation">翻訳で失われたトークンを通知</Ui>で、監視をオンにします。
2. <Ui i18n="appSettings.divergenceLetterCase" en="Distinguish letter case">大文字小文字を区別</Ui>：`(lia)` と `(Lia)` が、別のトークンになります。

</ShotLegend>

## エディター {#editor}

<DocShot id="cross-language-checks/editor" alt="赤く色付けされたブロック：英語にあるトークンが、フランス語の翻訳で失われている" />

<ShotLegend for="cross-language-checks/editor">

1. ブロックのヘッダーが赤くなります。
2. 問題のある行。ツールチップに差異が示されます：<Ui i18n="panel.divergence.missing" en="fr — amount is missing">fr — amountが不足しています</Ui>。
3. 原因のトークン。主言語の行で強調表示されます。

</ShotLegend>

## キーツリー {#tree}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="cross-language-checks/tree" alt="キーツリー：問題のあるキーに三角形" />
</template>

<ShotLegend for="cross-language-checks/tree">

1. 問題のあるキーの三角形。ツールチップに差異が示されます。

</ShotLegend>

<Ui i18n="panel.keysTree.filterDivergent" en="Language mismatch">言語の不一致</Ui>フィルターは、これらのキーだけを表示します。

</SideBySide>

## 補足 {#good-to-know}

- 空の翻訳は警告されません。翻訳の欠落として扱われます。
- 無効にしたデコレーターは、監視の対象外になります。
- すべての言語に印が付いている場合は、主言語がトークンを失っています。

## 関連ページ {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/translation-status settings/app-settings settings/project-settings" />
