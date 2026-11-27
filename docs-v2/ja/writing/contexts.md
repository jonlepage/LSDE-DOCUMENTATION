---
title: "コンテキスト"
description: "数、性別、その他のゲームのデータに応じて、エンジンの接尾辞でキーのバリアントを作ります。"
outline: [2, 3]
verified: "2.9.1"
---

# コンテキスト

バリアントとは、最後の要素が接辞で終わるキーです：`menu.save_one`、`menu.save_female`。LSDE は、ゲームの i18n エンジンと同じようにこれらの接辞を読み取ります。

新規プロジェクトには、性別、ブール値、複数形の 3 つのグループがあります。<Ui i18n="panel.projectSettings.title" en="Project settings">プロジェクト設定</Ui> → <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">コンテキスト</Ui>で設定します。

## グループ {#groups}

<DocShot id="contexts/settings" alt="「コンテキスト」セクション：バリアントを持つキーのプレビューと 3 つのグループ" />

<ShotLegend for="contexts/settings">

1. 各グループで組み立てたキーのプレビューと、プロジェクト内のコンテキスト付きキーの数。
2. <Ui i18n="contextSettings.add" en="Add a group">グループを追加</Ui>：空のグループ、またはテンプレート（複数形、序数、性別など）。
3. <Ui i18n="contextSettings.enabled" en="Read this affix in keys">この接辞をキー内で読み取る</Ui>：オフにすると、これらのキーは通常のキーとして読み取られます。
4. バッジに表示される短い名前と、グループの名前。
5. グループの色。バッジにも使われます。
6. 上へ、下へ、複製、削除。グループを削除しても、キーは削除されません。
7. 値：認識される接辞。
8. グループの接辞を持つキーの数。
9. <Ui i18n="contextSettings.llmDescription" en="Description for the LLM">LLM向けの説明</Ui>：このプロジェクトでのグループの意味。ゲームには含まれません。
10. <Ui i18n="common.advanced" en="Advanced">詳細</Ui>：値のソース、セパレーター、接辞なしのバリアント。

</ShotLegend>

グループの順序が、キー内の接辞の順序になります。i18next では複数形が最後に来ます：`key_male_one`。

### 詳細 {#advanced}

<DocShot id="contexts/advanced" alt="詳細設定を展開した「複数形」グループ" />

<ShotLegend for="contexts/advanced">

1. CLDR グループの値。プロジェクトの言語から決まります。
2. <Ui i18n="common.values" en="Values">値</Ui>：<Ui i18n="contextSettings.sourceList" en="List written here">ここに書いたリスト</Ui>、<Ui i18n="contextSettings.sourceCldrCardinal" en="Language plurals (CLDR)">言語の複数形(CLDR)</Ui>、<Ui i18n="contextSettings.sourceCldrOrdinal" en="Language ordinals (CLDR)">言語の序数(CLDR)</Ui>。
3. <Ui i18n="common.separator" en="Separator">セパレーター</Ui>：接辞の前に置く文字。i18next では `_` です。ドットは使えません。
4. <Ui i18n="contextSettings.allowsAbsentValue" en="The variant without this affix is legitimate">この接辞なしのバリアントも正当</Ui>：接辞のないキーが、エンジンのフォールバックになります。

</ShotLegend>

## バリアントの作成 {#decline}

キーを右クリック → <Ui i18n="keyMenu.createVariants" en="Create contexts…">コンテキストを作成…</Ui>。

<DocShot id="contexts/modal" alt="「コンテキストを作成」ウィンドウ：グループごとの列と、キーのプレビュー" />

<ShotLegend for="contexts/modal">

1. グループのチェックボックスで、そのすべての値をオン・オフします。
2. <Ui i18n="contextVariants.absentValue" en="(none)">(なし)</Ui>：この接辞のないキーも作成します。
3. 作成されるキー、既存のキー、削除されるキーのプレビュー。
4. ボタンには、実際に作成・削除される数が表示されます。

</ShotLegend>

オンにするとバリアントが作成され、オフにすると削除されます。テキストを含むバリアントは、削除の前に警告されます。

## ツリーとエディター {#display}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="contexts/tree" alt="キーツリー：基本キーと、展開した複数形のバリアント" />
</template>

<ShotLegend for="contexts/tree">

1. 基本キーのバッジ：グループの文字と、バリアントの数。クリックで展開します。
2. 基本キーの下に並ぶバリアント。
3. 別の基本キー。バリアントは折りたたまれています。

</ShotLegend>

バッジを右クリックすると、すべてのキーを展開または折りたたみます。

</SideBySide>

<DocShot id="contexts/editor" alt="ダイアログエディター：1 つのブロックにまとめて表示されたキーと、複数形のバリアント" />

<ShotLegend for="contexts/editor">

1. ブロックにバリアントを表示するグループ。
2. キーのバリアントとグループ。
3. 各行の接辞。

</ShotLegend>

## 読み取りの規則 {#good-to-know}

- 対象は最後の要素だけです：`menu.one.save` の `one` は複数形ではありません。
- `menu.other` は複数形として読み取られます。エンジンも同じように読み取ります。
- CLDR グループが提案するのは、プロジェクトの言語のカテゴリーだけです：英語とフランス語では `one`、`many`、`other`。

## 関連ページ {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-naming translation/localization settings/project-settings" />
