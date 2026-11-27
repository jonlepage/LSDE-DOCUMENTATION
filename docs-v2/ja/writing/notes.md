---
title: "メモ"
description: "セリフに付ける質問やコメント。エクスポートするテキストには含まれず、解決したら処理済みにします。"
outline: [2, 3]
verified: "2.9.1"
---

# メモ

メモは、セリフについての質問を、テキストの横に残すものです。ゲームには含まれません。

## メモの追加 {#add}

1. [ダイアログエディター](/ja/writing/dialog-editor)の行で、該当部分を選択します。
2. 右クリック → <Ui i18n="panel.notes.addNote" en="Add a note">メモを追加</Ui>。
3. <Ui i18n="feature.notes" en="Notes">メモ</Ui>パネルに質問を書きます。

メモは、その行のキーと言語に付きます。承認済みの翻訳にも付けられます。

## エディター内 {#editor}

<DocShot id="notes/editor" alt="エディターのブロック。ヘッダーの下に、プロパティの note と未処理のメモが表示されている" />

<ShotLegend for="notes/editor">

1. アイコンは、キーにメモがあることを示します。
2. キーの<Ui i18n="common.note" en="Note">メモ</Ui>プロパティ：長く残すコンテキストです。[プロパティ](/ja/writing/properties)で編集できます。
3. 未処理のメモ。クリックすると、パネルで開きます。

</ShotLegend>

## パネル {#panel}

<DocShot id="notes/panel" alt="未処理のメモが 1 件ある「メモ」パネル" />

<ShotLegend for="notes/panel">

1. 未処理のメモの数。
2. <Ui i18n="panel.notes.showResolved" en="Show resolved">処理済みを表示</Ui>
3. キーのパス。クリックすると、そのキーを選択します。
4. メモを作成してからの経過時間。
5. 引用：メモを付けた時点での該当部分。
6. メモの本文。その場で編集できます。
7. <Ui i18n="panel.notes.resolved" en="Resolved">処理済み</Ui>：メモがリストとエディターから消えます。
8. <Ui i18n="panel.notes.remove" en="Delete this note">このメモを削除</Ui>：確認なしに削除します。

</ShotLegend>

- キーの名前を変更したり、キーを移動したりしても、メモはキーについていきます。
- ブロック内での表示は、設定で切り替えます：<Ui i18n="appSettings.permanentNotesInBlocks" en="Permanent notes under block headers">ブロックヘッダー下の常設メモ</Ui>と<Ui i18n="appSettings.transientNotesInBlocks" en="Working notes under block headers">ブロックヘッダー下の作業メモ</Ui>。

## 関連ページ {#related}

<PageCards pages="writing/dialog-editor writing/properties writing/keys-tree settings/app-settings" />
