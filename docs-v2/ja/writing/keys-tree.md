---
title: "キーツリー"
description: "プロジェクトのキーの作成、名前の変更、移動、絞り込み。"
outline: [2, 3]
verified: "2.9.1"
---

# キーツリー

キーツリーは、プロジェクトのテキストをフォルダーに分けて整理します。

- **キー**は 1 つのテキストで、ドット区切りのパスで指定します：`menu.options.audio`。
- 最後の要素より前の要素は**フォルダー**です。最上位のフォルダーが**名前空間**です。

<DocShot id="keys-tree/in-window" dim alt="LSDE のウィンドウ、左側にキーツリー" />

## パネル {#anatomy}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/overview" alt="キーツリーパネルと、番号付きの 11 か所" />
</template>

<ShotLegend for="keys-tree/overview">

1. <Ui i18n="panel.keysTree.filters" icon="FILTER" en="Filters">フィルター</Ui>
2. <Ui i18n="panel.keysTree.flatPaths" icon="FLAT_LIST" en="Show full paths, without folders">フォルダーを使わず完全なパスを表示</Ui>
3. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">新しいキー…</Ui>
4. <Ui i18n="panel.keysTree.newFolder" icon="FOLDER_COMPACT" en="New folder…">新しいフォルダー…</Ui>
5. <Ui i18n="panel.keysTree.collapseAll" icon="COLLAPSE_ALL" en="Collapse around the selection">選択範囲の周りを折りたたむ</Ui>。右クリックするとツリー全体を折りたたみます。
6. 検索フィールド。
7. <Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES" en="Search inside key texts, not their names">キーの名前ではなく、テキストの中を検索</Ui>
8. <Ui i18n="common.matchCase" icon="MATCH_CASE" en="Match case">大文字小文字を区別</Ui>と<Ui i18n="common.regularExpression" icon="USE_REGEX" en="Regular expression">正規表現</Ui>
9. 星は名前空間を示します。
10. 緑のチェックマーク：すべての言語で翻訳が承認済みです。[承認](/ja/translation/translation-status)を参照してください。
11. 選択中のキー。

</ShotLegend>
</SideBySide>

ツールバーは、パネルにマウスを重ねたときだけ表示されます。

## キーまたはフォルダーの作成 {#create}

<DocShot id="keys-tree/create-key" alt="「新しいキー」ウィンドウ" />

<Steps>

1. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">新しいキー…</Ui>をクリックするか、行を右クリックします。ウィンドウは選択中の行を起点に開きます。
2. <Ui i18n="common.key" en="Key">キー</Ui>または<Ui i18n="common.folder" en="Folder">フォルダー</Ui> <Zone for="keys-tree/create-key" n="1" />。
3. <Ui i18n="modal.newKey.domain" en="Domain">ドメイン</Ui> <Zone for="keys-tree/create-key" n="2" />：キーを入れる名前空間です。
4. <Ui i18n="modal.newKey.path" en="Structure path">構造パス</Ui> <Zone for="keys-tree/create-key" n="3" />。足りないフォルダーは作成されます。
5. <Ui i18n="common.create" en="Create">作成</Ui> <Zone for="keys-tree/create-key" n="5" /> または <kbd>Enter</kbd>。

</Steps>

<Ui i18n="modal.newKey.keepOpen" en="Keep going">続けて作成</Ui> <Zone for="keys-tree/create-key" n="4" /> をオンにすると、ウィンドウが開いたままになり、複数のキーを続けて作成できます。パスの規則は[キーの命名](/ja/writing/key-naming)にあります。

### テンプレート {#templates}

パスには変数 `${name}` <Zone for="keys-tree/create-template" n="1" /> を含められます。値はカンマで区切ります <Zone for="keys-tree/create-template" n="2" />。組み合わせごとにキーが 1 つ作成されます <Zone for="keys-tree/create-template" n="3" />。

<DocShot id="keys-tree/create-template" alt="2 つの変数を持つテンプレートと、作成される 4 つのキー" />

```text
ui.${screen}.${action}     screen = title,pause     action = open,close

→ ui.title.open   ui.title.close   ui.pause.open   ui.pause.close
```

## 検索 {#search}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/search" alt="キーツリーでの名前による検索" />
</template>

ツリーには、見つかった行 <Zone for="keys-tree/search" n="1" /> とその親フォルダーが残ります。見つかったフォルダーは、中身も表示します。

<Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">キーの名前ではなく、テキストの中を検索</Ui>は、プロジェクトのすべての言語を検索します。

</SideBySide>

## フィルター {#filters}

<SideBySide media="right" width="330px">
<template #media>
<DocShot id="keys-tree/filters" alt="キーツリーのフィルター一覧" />
</template>

オンにしたフィルターは組み合わされます。漏斗のアイコン <Zone for="keys-tree/filters" n="1" /> を右クリックするとすべてオフになり、もう一度右クリックすると元に戻ります。

</SideBySide>

| フィルター | 残るキー |
|---|---|
| <Ui i18n="panel.keysTree.filterMissing" icon="GLOBE">未翻訳</Ui> | 空の言語があります。空の言語のコードが行の末尾に表示されます。 |
| <Ui i18n="panel.keysTree.filterTasks" icon="RUNNING">処理中のタスク</Ui> | LLM のタスクの対象です。待機中、実行中、結果が届いたもののいずれかです。 |
| <Ui i18n="panel.keysTree.filterDeadKeys" icon="KEY_UNUSED">デッドキー</Ui> | 最後の[スキャン](/ja/translation/code-scan)によると、ゲームのコードから呼ばれていません。 |
| <Ui i18n="panel.keysTree.filterOutdated" icon="HISTORY">古い翻訳</Ui> | 翻訳したあとに、参照テキストが変更されました。 |
| <Ui i18n="panel.keysTree.filterDivergent" icon="WARNING">言語の不一致</Ui> | 言語によってトークンが一致しません。 |
| <Ui i18n="panel.keysTree.filterDuplicateNames" icon="BLUEPRINT_NAMING">重複する名前</Ui> | 最後の要素が、ツリーの別の場所にもあります。 |

## キーボード {#keyboard}

| キー操作 | 動作 |
|---|---|
| <kbd>→</kbd> | フォルダーを展開し、次に中へ移動します |
| <kbd>←</kbd> | フォルダーを折りたたむか、親へ移動します |
| <kbd>F2</kbd> | 行の名前を変更します |
| <kbd>Del</kbd> | 確認のあと、選択した項目を削除します |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | キーのパスをコピーします |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> | 表示中のキーを選択します（フォルダーは除きます） |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> · <kbd>Ctrl</kbd> + <kbd>Y</kbd> | ツリーでの操作を元に戻す、またはやり直します |
| <kbd>Shift</kbd> + クリック | 行を範囲で選択します |

## 移動 {#move}

| ドロップ先 | キーの移動先 |
|---|---|
| フォルダーの中央 | そのフォルダーの末尾 |
| 行の上端または下端 | 同じフォルダー内の、その位置 |
| キーの中央 | そのキーのすぐ後ろ |
| ツリーの下の空白 | ルート |

移動先に同じ名前がある場合は、移動したキーの名前が変更されます。

## コンテキストメニュー {#context-menu}

<SideBySide media="left" width="380px">
<template #media>
<DocShot id="keys-tree/context-menu" alt="キーのコンテキストメニュー" />
</template>

<ShotLegend for="keys-tree/context-menu">

1. <Ui i18n="common.rename" en="Rename">名前を変更</Ui>。フォルダーの場合は、中身すべてのパスが変わります。
2. <Ui i18n="keyMenu.createVariants" en="Create contexts…">コンテキストを作成…</Ui>。[コンテキスト](/ja/writing/contexts)を参照してください。
3. <Ui i18n="common.copyKey" en="Copy key">キーをコピー</Ui>：完全なパスをコピーします。
4. <Ui i18n="keyMenu.batchTasks" en="Batch tasks">一括タスク</Ui>：選択範囲を翻訳、校正、または要約します。[LLM タスク](/ja/ai/llm-tasks)を参照してください。
5. <Ui i18n="common.delete" en="Delete">削除</Ui>：確認のあと削除します。<kbd>Ctrl</kbd> + <kbd>Z</kbd> で元に戻せます。

</ShotLegend>
</SideBySide>

::: warning 名前を変更してもゲームのコードは変わりません
コードには古いパスが残ります。[コードスキャナー](/ja/translation/code-scan)で、キーが呼ばれている場所を確認できます。
:::

## 関連ページ {#related}

<PageCards pages="writing/key-naming writing/dialog-editor writing/contexts translation/translation-status translation/code-scan ai/llm-tasks" />
