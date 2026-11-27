---
title: "LLM 翻訳"
description: "キー、フォルダー、テキストの一部を LLM で翻訳し、各提案を確認します。"
outline: [2, 3]
verified: "2.9.1"
---

# LLM 翻訳

<Ui i18n="task.translate" en="Translate">翻訳</Ui>は、参照言語から各言語を書きます。<Ui i18n="common.accept" en="Accept">採用</Ui>をクリックするまで、プロジェクトには何も入りません。

## キー単位 {#key}

<SideBySide media="right" width="340px">
<template #media>
<DocShot id="translate-with-llm/menu" alt="エディターのブロックのヘッダーから開いたタスクメニュー" />
</template>

<ShotLegend for="translate-with-llm/menu">

1. ブロックのヘッダーにある火花のアイコン。マウスを重ねると表示されます。
2. <Ui i18n="task.translate" en="Translate">翻訳</Ui>。ほかのタスクは [LLM タスク](/ja/ai/llm-tasks)にあります。

</ShotLegend>

このメニューは、キー全体のすべての言語が対象です。

</SideBySide>

## 確認 {#confirm}

<DocShot id="translate-with-llm/confirm" alt="タスクの確認ウィンドウ：言語ごとに 4 行あり、1 行だけがオン" />

<ShotLegend for="translate-with-llm/confirm">

1. 除外された行：参照言語（矢印）と、すでに書かれた翻訳（チェックマーク）。
2. オンにした行は、1 回のリクエストで送られます。除外された行も、手でオンにできます。
3. <Ui i18n="modal.confirmTask.note" en="Instruction for this run (optional)">この一連の指示(任意)</Ui>：タスクの指示に追加されます。
4. <Ui i18n="modal.confirmTask.grouped" en="Grouped sending">まとめて送信</Ui>：1 回のリクエストで最大 20 個のキーを送ります。提案はキーごとに作られます。
5. <Ui i18n="modal.confirmTask.run" en="Run 1 task(s)">1件のタスクを実行</Ui>：ボタンには、送られるタスクの数が表示されます。

</ShotLegend>

## フォルダーまたはシーン単位 {#folder}

フォルダーを右クリック → <Ui i18n="keyMenu.batchTasks" en="Batch tasks">一括タスク</Ui>。シーンも、`__blueprints__` 内のフォルダーから同じように翻訳します。

<DocShot id="translate-with-llm/batch" alt="一括翻訳の確認。フィルターの規則を展開した状態" />

<ShotLegend for="translate-with-llm/batch">

1. 行を除外する規則。タスクに応じて、あらかじめオンになっています。
2. <Ui i18n="modal.confirmTask.maxDepth" en="Maximum nesting level">最大の入れ子階層</Ui>：`0` では、サブツリー全体が対象です。
3. <Ui i18n="modal.confirmTask.ignorePattern" en="Exclusion pattern">除外パターン</Ui>：一致するパスを除外します。`|` で複数のパターンを区切ります。`*` を付けると、パターンを正規表現として読み取ります。
4. 全体のうち、オンになっている行の数。

</ShotLegend>

| オプション | 動作 |
|---|---|
| <Ui i18n="modal.confirmTask.rule.skipKeysHiddenByTreeFilter" en="Skip keys hidden by the tree">ツリーで隠れているキーを除外</Ui> | ツリーに表示されているキーだけが送られます。<Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">古い翻訳</Ui>フィルターと組み合わせると、そのキーだけが翻訳し直されます。 |
| <Ui i18n="modal.confirmTask.applyToAllTasks" en="Apply these rules to every task">これらのルールをすべてのタスクに適用</Ui> | 現在の規則が、すべてのタスクに適用されます。 |
| <Ui i18n="modal.confirmTask.restoreDefaults" en="Factory settings">初期設定</Ui> | タスクの既定の規則に戻します。 |

## テキストの一部 {#range}

行の中で一部を選択し、右クリック → <Ui i18n="common.aiTasks" en="AI tasks">AIタスク</Ui>。送られるのは、その部分とその言語だけで、応答は元の位置に戻ります（<Ui i18n="modal.confirmTask.range" en="Range 9 to 34">9 から 34 までの範囲</Ui>）。

## キュー {#queue}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="translate-with-llm/running" alt="キーツリー：翻訳中のキーと、そのフォルダーに黄色の印" />
</template>

<ShotLegend for="translate-with-llm/running">

1. 処理中のキー。結果が出るまでロックされます。
2. そのフォルダーにも、同じ印が付きます。折りたたまれていても表示されます。

</ShotLegend>

</SideBySide>

タスクは 1 つずつ、順番に送られます。[保留中の変更](/ja/translation/pending-changes)を参照してください。

## 提案 {#compare}

<DocShot id="translate-with-llm/compare" alt="日本語の行：左に英語のソース、右に提案された翻訳" />

<ShotLegend for="translate-with-llm/compare">

1. ソース。山形の矢印で、以前の提案にさかのぼります。
2. 提案。追加・削除された単語が示されます。
3. 指示を入力して<Ui i18n="panel.dialogEditor.taskRetry" en="Retry">再実行</Ui>：その指示を加えて、同じタスクをやり直します。
4. リクエストの所要時間とトークン：入力、出力、キャッシュ、合計。
5. <Ui i18n="common.refuse" en="Refuse">拒否</Ui>、<Ui i18n="common.accept" en="Accept">採用</Ui>。

</ShotLegend>

変更をクリックするとその変更が除外され、残りを採用できます。

## 補足 {#good-to-know}

- プロバイダーは [LLM プロバイダー](/ja/ai/llm-providers)で選びます。API キーがない場合は、既定の LLM がウェブウィンドウで応答します。
- 届いた提案は、プロジェクトを閉じても残ります。
- 承認済みの翻訳は、<Ui i18n="modal.confirmTask.rule.skipApprovedOutput" en="Skip approved translations">承認済みの翻訳を除外</Ui>で除外されます。
- グローバル設定の<Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">AIを隠す</Ui>で、これらのメニューを非表示にします。

## 関連ページ {#related}

<PageCards pages="translation/pending-changes ai/llm-tasks ai/llm-providers translation/translation-status writing/keys-tree" />
