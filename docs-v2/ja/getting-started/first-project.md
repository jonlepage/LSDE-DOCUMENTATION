---
title: "最初のプロジェクト"
description: "プロジェクトを作成し、言語を確認し、キーを作成して、ゲームのファイルをエクスポートします。"
outline: [2, 3]
verified: "2.9.1"
---

# 最初のプロジェクト

ようこそ画面からゲームのファイルまでの手順です。エクスポートするまで、ゲームのフォルダーには何も書き込まれません。

## 1. プロジェクトの作成 {#create}

<DocShot id="first-project/new-project" alt="プロジェクトの作成ウィンドウ" />

ようこそ画面で<Ui i18n="welcome.card.newProject.title" en="New project">新規プロジェクト</Ui>をクリックし、続けて次の手順に進みます。

<Steps>

1. <Ui i18n="modal.newProject.nameLabel" en="Project name">プロジェクト名</Ui> <Zone for="first-project/new-project" n="1" />。
2. <Ui i18n="modal.newProject.popularLocales" en="Start with the most widely used languages">よく使われる言語から始める</Ui> <Zone for="first-project/new-project" n="2" />：任意です。
3. ゲームのテクノロジー <Zone for="first-project/new-project" n="3" />：ファイルの形式が決まります。
4. <Ui i18n="modal.newProject.genresTitle" en="Project template">プロジェクトのテンプレート</Ui> <Zone for="first-project/new-project" n="4" />：ゲームの種類に応じた初期設定です。
5. <Ui i18n="modal.newProject.variantTitle" en="Text format">テキストの形式</Ui> <Zone for="first-project/new-project" n="5" />：テクノロジーが複数の形式に対応している場合に選びます。
6. <Ui i18n="common.create" en="Create">作成</Ui> <Zone for="first-project/new-project" n="6" />。

</Steps>

プロジェクトには、ようこそ画面の 2 つの作業言語が設定されます。1 番目の言語が参照言語になります。

## 2. 言語の確認 {#languages}

<DocShot id="first-project/languages" alt="ローカライゼーションパネルに並ぶプロジェクトの言語" />

<Ui i18n="panel.localization.title" en="Localization">ローカライゼーション</Ui>パネル：

1. <Ui i18n="panel.localization.referenceLocale" en="Main language">主言語</Ui> <Zone for="first-project/languages" n="1" />：参照言語、つまり翻訳元の言語です。
2. <Ui i18n="panel.localization.addLocale" en="Install a language">言語を追加</Ui> <Zone for="first-project/languages" n="2" />。
3. プロジェクトの言語 <Zone for="first-project/languages" n="3" />：ドラッグして並べ替えます。この順序が、エディターの行の順序になります。

## 3. キーの作成 {#keys}

[キーツリー](/ja/writing/keys-tree) → <Ui i18n="common.newKey" en="New key…">新しいキー…</Ui>。`menu.options.audio` のようなパスを入力すると、足りないフォルダーも作成されます。

::: warning 作成する前に命名を決める
ゲームのコードは、キーをそのパスで呼び出します。[キーの命名](/ja/writing/key-naming)を参照してください。
:::

## 4. 執筆 {#write}

キーを選択すると、[ダイアログエディター](/ja/writing/dialog-editor)に言語ごとの行が表示されます。

## 5. エクスポート {#export}

<DocShot id="first-project/export" alt="名前空間、言語ごとのファイル、エクスポート" />

1. 名前空間 <Zone for="first-project/export" n="1" /> ごとに、各言語のファイルのパス <Zone for="first-project/export" n="2" /> を入力します。
2. <Ui i18n="panel.localization.export" en="Export files">ファイルをエクスポート</Ui> <Zone for="first-project/export" n="3" />。

ゲームにすでにファイルがある場合は、<Ui i18n="panel.localization.smartImport" en="Smart import">スマートインポート</Ui>で読み込めます。[ローカライゼーション](/ja/translation/localization)を参照してください。

## 6. 保存 {#save}

<kbd>Ctrl</kbd> + <kbd>S</kbd>。初回の保存時に、`.lsde` の保存場所を尋ねられます。[プロジェクトファイル](/ja/getting-started/project-file)を参照してください。

## 関連ページ {#related}

<PageCards pages="writing/keys-tree writing/key-naming writing/dialog-editor translation/localization" />
