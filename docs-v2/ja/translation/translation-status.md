---
title: "承認"
description: "翻訳を承認して固定し、意図した空欄を示し、古い翻訳を見つけます。"
outline: [2, 3]
verified: "2.9.1"
---

# 承認

各行には、翻訳が承認済みかどうかと、主言語のテキストにまだ対応しているかどうかが示されます。

## エディター内 {#row}

<DocShot id="translation-status/row" alt="エディターのブロック：承認済みのフランス語の行と、古いと示された 3 つの翻訳" />

<ShotLegend for="translation-status/row">

1. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">この翻訳を承認済みにする</Ui>：行が読み取り専用になります。もう一度クリックすると、編集できる状態に戻ります。
2. <Ui i18n="panel.dialogEditor.translationOutdated" en="The source text changed after this translation">この翻訳のあとに原文が変更されました</Ui>：古い翻訳に表示される、琥珀色の時計。
3. 言語コード。ツールチップに、最終更新日が表示されます。

</ShotLegend>

## 承認の解除 {#reset}

- テキストが変わると、承認は解除されます：入力、採用したタスク、置換、インポート、MCP エージェント。
- まったく同じテキストを書き直しても、承認は解除されません。
- 承認済みの行でも、<Ui i18n="panel.notes.addNote" en="Add a note">メモを追加</Ui>は使えます。
- エクスポーターで、承認済みの翻訳だけを書き出せます。[シーンのエクスポート](/ja/scenes/graph-export)を参照してください。

## 意図した空欄 {#empty}

空の行のチェックマークは、<Ui i18n="panel.dialogEditor.approveEmpty" en="Nothing to translate in this language">この言語では翻訳不要</Ui>を意味します。その欄は、翻訳の欠落として数えられなくなります。

## 古い翻訳 {#outdated}

琥珀色の時計は、翻訳したあとに主言語のテキストが変更されたことを示します。

- 元のテキストに戻すと、時計は消えます。
- 大文字小文字、句読点、空白の修正では、翻訳は古くなりません。
- キーツリーで、これらのキーを絞り込めます：<Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">古い翻訳</Ui>。
- プロジェクトを初めて開いたときは、すべての翻訳が最新とみなされます。

## 関連ページ {#related}

<PageCards pages="writing/dialog-editor translation/cross-language-checks translation/pending-changes writing/keys-tree scenes/graph-export" />
