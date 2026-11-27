---
title: "検索"
description: "ダイアログエディター内の検索：大文字小文字、単語単位、正規表現、置換の提案。"
outline: [2, 3]
verified: "2.9.1"
---

# 検索

検索の対象は、エディターに表示されている内容です。選択中のフォルダーと、表示中の言語が対象になります。プロジェクト全体を検索するには、[キーツリー](/ja/writing/keys-tree)の検索を使います。

<kbd>Ctrl</kbd> + <kbd>F</kbd> で検索を開きます。<kbd>Alt</kbd> + <kbd>F</kbd> では、置換を表示した状態で開きます。

## 検索ボックス {#hud}

<DocShot id="search-replace/hud" alt="エディター上に開いた検索ボックス。テキスト内の一致箇所が強調表示されている" />

<ShotLegend for="search-replace/hud">

1. <Ui i18n="common.search" en="Search…">検索…</Ui>：一致箇所が、セリフ内で強調表示されます。
2. 現在の一致箇所の位置と、総数。
3. <Ui i18n="common.matchCase" en="Match case">大文字小文字を区別</Ui>、<Ui i18n="panel.search.wholeWord" en="Whole word">単語単位</Ui>、<Ui i18n="common.regularExpression" en="Regular expression">正規表現</Ui>。
4. <Ui i18n="panel.search.previous" en="Previous match">前の一致</Ui>、<Ui i18n="panel.search.next" en="Next match">次の一致</Ui>、<Ui i18n="panel.search.close" en="Close search">検索を閉じる</Ui>。
5. <Ui i18n="panel.search.toggleReplace" en="Show replace">置換を表示</Ui>で、置換の行を展開します。
6. <Ui i18n="panel.search.replacePlaceholder" en="Replace with…">置換後のテキスト…</Ui>：置換に使うテキスト。
7. <Ui i18n="panel.search.replace" en="Propose replacing this match">この一致の置換を提案</Ui>、<Ui i18n="panel.search.replaceAll" en="Propose replacing every match">すべての一致の置換を提案</Ui>。

</ShotLegend>

| キー操作 | 動作 |
|---|---|
| <kbd>Enter</kbd> | 次の一致箇所 |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | 前の一致箇所 |
| <kbd>Esc</kbd> | 検索を閉じます |

## 置換 {#proposal}

置換は直接書き込まれません。対象のテキストごとに、言語単位で提案が作られます。

<DocShot id="search-replace/proposal" alt="置換の提案：現在のテキスト、置換の提案、「拒否」と「採用」のボタン" />

<ShotLegend for="search-replace/proposal">

1. <Ui i18n="panel.dialogEditor.taskSource" en="Current text">現在のテキスト</Ui>：プロジェクト内にある、今のテキスト。
2. <Ui i18n="panel.dialogEditor.replaceProposal" en="Proposed replacement">置換の提案</Ui>：赤は削除される部分、緑は追加される部分です。
3. <Ui i18n="common.refuse" en="Refuse">拒否</Ui>：テキストは変わりません。
4. <Ui i18n="common.accept" en="Accept">採用</Ui>：置換がプロジェクトに書き込まれます。

</ShotLegend>

[保留中の変更](/ja/translation/pending-changes)を参照してください。

## 制限 {#good-to-know}

- 置換テキストは、正規表現でも文字どおりに扱われます：`$1` は `$1` のまま書き込まれます。
- LLM のタスクが処理中のキーはスキップされ、別に数えられます。
- 一致が 2,000 件を超えると、件数に `+` が付きます。ただし、すべて置換されます。

## 関連ページ {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/pending-changes writing/text-history" />
