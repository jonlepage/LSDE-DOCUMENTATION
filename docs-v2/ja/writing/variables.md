---
title: "カード"
description: "ゲームのキャラクター、アイテム、場所：カード、テキストで参照するタグ、カテゴリー、役割。"
outline: [2, 3]
verified: "2.10.0"
---

# カード

カードは、キャラクター、アイテム、場所を表します。テキストではタグで参照します。カードは<Ui i18n="panel.projectSettings.title" en="Project settings">プロジェクト設定</Ui> → <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">変数</Ui>で管理します。

## 一覧 {#list}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="variables/list" alt="カテゴリーとカードの一覧" />
</template>

<ShotLegend for="variables/list">

1. <Ui i18n="common.category" en="Category">カテゴリー</Ui>で、カテゴリーを作成します。
2. <Ui i18n="panel.projectSettings.addCard" en="Card">カード</Ui>で、選択中のカテゴリーにカードを作成します。
3. カテゴリー。役割のアイコンと、カードの数が表示されます。
4. カード。ダブルクリックで名前を変更し、<kbd>Del</kbd> で確認なしに削除します。

</ShotLegend>
</SideBySide>

| 右クリックの対象 | メニュー |
|---|---|
| カード | <Ui i18n="panel.references.findAll" en="Find all references">すべての参照を検索</Ui>、<Ui i18n="common.rename" en="Rename">名前を変更</Ui>、<Ui i18n="panel.projectSettings.deleteCard" en="Delete card">カードを削除</Ui> |
| カテゴリー | <Ui i18n="panel.projectSettings.addCardHere" en="New card here">ここに新しいカード</Ui>、<Ui i18n="common.rename" en="Rename">名前を変更</Ui>、<Ui i18n="panel.projectSettings.deleteCategory" en="Delete category">カテゴリーを削除</Ui> |

カテゴリーを削除しても、カードは残ります。カードは<Ui i18n="panel.projectSettings.unclassified" en="Unfiled">未分類</Ui>に移ります。

## カード {#card}

<DocShot id="variables/card" alt="カードの詳細：タグ、名前のキー、外観、エクスポート名" />

<ShotLegend for="variables/card">

1. <Ui i18n="common.enabled" en="Active">有効</Ui>。オフにすると、カードは認識されなくなります。トークンはそのまま表示され、カードはシーンと入力候補から外れます。
2. <Ui i18n="panel.projectSettings.tagsLabel" en="Tags">タグ</Ui>：テキストが参照するもの。タグは、大文字小文字を含めて一意です。名前より識別子（`a1`）をおすすめします。
3. <Ui i18n="panel.projectSettings.nameKeyLabel" en="Name key">名前のキー</Ui>：各言語でカードの名前を持つキー。
4. <Ui i18n="panel.projectSettings.inlineIcon" en="Icon in text">テキスト内のアイコン</Ui>：エディターでトークンの代わりに表示する絵文字または画像。画像が絵文字より優先されます。
5. <Ui i18n="panel.projectSettings.portraitIcon" en="Card portrait">カードの肖像</Ui>：マウスを重ねたときに表示されるカードの画像。空の場合は、テキスト内のアイコンを使います。
6. トークンの<Ui i18n="common.textColor" en="Text colour">テキストの色</Ui>と<Ui i18n="common.background" en="Background">背景</Ui>。
7. <Ui i18n="panel.projectSettings.extraLabel" en="Extra">追加情報</Ui>：自由なテキスト。カードの右上に表示されます。
8. <Ui i18n="panel.projectSettings.exportNameLabel" en="Export name">エクスポート名</Ui>：ゲームが受け取る名前。空の場合は、最初のタグです。

</ShotLegend>

<DocShot id="variables/card-texts" alt="カードのプロパティ、note、LLM への指示" />

<ShotLegend for="variables/card-texts">

1. <Ui i18n="common.properties" en="Properties">プロパティ</Ui>：カテゴリーで定義したフィールド。
2. <Ui i18n="common.configure" en="Configure">設定</Ui>で、カテゴリーを開いてプロパティを設定します。
3. <Ui i18n="common.note" en="Note">メモ</Ui>：チーム向けのテキスト。カードの下部と、[入力候補](/ja/writing/suggestions)の詳細に表示されます。
4. <Ui i18n="panel.projectSettings.llmDirectiveLabel" en="LLM directive">LLMへの指示</Ui>：キャラクターの口調など、LLM に向けた指示。カードには表示されません。

</ShotLegend>

## カテゴリー {#category}

<DocShot id="variables/category" alt="カテゴリーの詳細：役割、カードのプロパティ、エクスポート名" />

<ShotLegend for="variables/category">

1. <Ui i18n="panel.projectSettings.categoryRole" en="Role in the software">ソフトウェア内での役割</Ui>：カードが使われる場所を決めます（下の表）。
2. チェックボックスをオンにすると、プロパティがカードに表示されます。オフにしても値は残ります。
3. プロパティの型：<Ui i18n="common.text" en="Text">テキスト</Ui>、<Ui i18n="common.longText" en="Long text">長いテキスト</Ui>、<Ui i18n="common.number" en="Number">数値</Ui>、<Ui i18n="panel.projectSettings.fieldTypeBoolean" en="Boolean">ブール値</Ui>、<Ui i18n="common.color" en="Colour">色</Ui>。
4. そのプロパティを入力したカードの数。
5. 上へ、下へ、削除。同じ名前で作り直したプロパティは、値が戻ります。
6. <Ui i18n="panel.projectSettings.addFieldButton" en="Property">プロパティ</Ui>で、カテゴリー内のすべてのカードにプロパティを追加します。
7. カードの<Ui i18n="panel.projectSettings.exportNamesLabel" en="Export names">エクスポート名</Ui>。カテゴリーに役割がある場合に使われます。

</ShotLegend>

| 役割 | 用途 |
|---|---|
| <Ui i18n="common.none" en="None">なし</Ui> | 整理のみ |
| <Ui i18n="panel.projectSettings.roleCharacters" en="Characters">キャラクター(キャスト)</Ui> | シーンのブロックとボイスのキャスト |
| <Ui i18n="panel.projectSettings.roleEmotions" en="Emotions">感情</Ui> | シーンのブロックの語彙 |
| <Ui i18n="panel.projectSettings.rolePlaces" en="Places">場所</Ui> | [シーン生成](/ja/scenes/sequence-generation)で提案される舞台 |

役割の下にある<Ui i18n="panel.projectSettings.categoryUnspoken" en="Not spoken">発音しない</Ui>は、`{{eye10:800}}` のようなエンジン向けの目印に使います。そのトークンはセリフを区切らず、ボイスに送るテキストから除かれます。ゲームのテキストには残ります。

オンにすると、これらのトークンを含んでいたテイクは古くなります。[ボイス](/ja/voice/voices#takes)を参照してください。

## テキスト内 {#in-text}

<DocShot id="variables/hover" alt="エディターでトークンにマウスを重ねて開いたカード" />

<ShotLegend for="variables/hover">

1. カードのアイコンと一緒に表示されたトークン。
2. カードのタグ。
3. 入力済みのプロパティ。
4. カードの note。
5. <Ui i18n="variableCard.usageCount" en="references in the project">プロジェクト内での参照数</Ui>：クリックすると参照パネルが開きます。

</ShotLegend>

トークンにマウスを重ねるとカードが開き、離すと閉じます。キャレットがトークン内にあると、カードは開いたままになり、クリックできます。

新規プロジェクトでは、3 つのデコレーターでカードを参照します：`{{@a1}}`、`{{a1}}`、`{:a1}`。<Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">デコレーター</Ui>を参照してください。

## 参照 {#references}

<Ui i18n="panel.references.title" en="References">参照</Ui>パネルは、カードが参照されている場所を一覧にします。参照ごとに 1 行で、キー、言語、テキストの該当部分を示します。行をクリックすると、そのキーがエディターに表示されます。

カードを右クリック → <Ui i18n="panel.references.findAll" en="Find all references">すべての参照を検索</Ui>、またはカード下部の参照数から開きます。リストは入力中も更新され、行の数はカードに表示される参照数と一致します。

読み取るのはキーのテキストだけです。メモ、プロパティ、シーンのブロックのフィールドは含まれません。

## 関連ページ {#related}

<PageCards pages="writing/dialog-editor writing/suggestions scenes/blueprints scenes/sequence-generation voice/voices settings/project-settings" />
