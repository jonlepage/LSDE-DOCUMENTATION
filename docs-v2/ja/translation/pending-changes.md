---
title: "保留中の変更"
description: "LLM、置換、MCP エージェントの提案を、1 件ずつ、またはまとめて採用・拒否します。"
outline: [2, 3]
verified: "2.9.1"
---

# 保留中の変更

LLM の応答、置換、MCP エージェントによる書き込みは、直接は書き込まれません。その行の提案になり、結論が出るまでロックされます。

## 行 {#row}

<DocShot id="pending-changes/row" alt="日本語の行の提案：元のテキスト、提案されたテキスト、「拒否」と「採用」のボタン" />

<ShotLegend for="pending-changes/row">

1. <Ui i18n="common.refuse" en="Refuse">拒否</Ui>：行のテキストはそのままです。
2. <Ui i18n="common.accept" en="Accept">採用</Ui>：提案されたテキストが、プロジェクトに書き込まれます。

</ShotLegend>

左は元のテキストで、空の行ではソース言語のテキストです。右は提案で、単語単位で表示されます。変更をクリックするとその変更が除外され、残りを採用できます。

## フッター {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="pending-changes/footer" alt="フッターにある、保留中の変更のカウンター" />
</template>

<ShotLegend for="pending-changes/footer">

1. 保留中の変更を、そのまますべて採用します。
2. 確認のあと、保留中の変更をすべて拒否します。
3. 全体のうち、準備ができた変更の数。

</ShotLegend>

</SideBySide>

- まとめて採用すると、各提案が丸ごと書き込まれます。手で除外した変更も含まれます。
- ✕ は、まず未完了のタスクをキャンセルします：<Ui i18n="status.tasksCancelUnfinished" en="Cancel the 3 running or failed task(s)">実行中または失敗した3件のタスクをキャンセル</Ui>。
- もう一度 ✕ をクリックすると、届いた提案を拒否します。
- 元のテキストがその間に変更された提案は、まとめて採用しても書き込まれません。
- [シーン生成](/ja/scenes/sequence-generation)には、キャンバス内に専用の流れがあります。

## 関連ページ {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/translate-with-llm ai/llm-tasks ai/mcp" />
