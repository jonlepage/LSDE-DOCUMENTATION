---
title: "プロパティ"
description: "キーやフォルダーのフィールド：説明、note、アイコン、色、スクリーンショット、プロジェクトのフィールド。"
outline: [2, 3]
verified: "2.10.0"
---

# プロパティ

パネルには、選択したキーとその親フォルダーのフィールドが、階層ごとに 1 枚のカードで表示されます。フォルダーに設定した値は継承されません。

## 階層 {#lineage}

<DocShot id="properties/lineage" alt="プロパティパネル：キーのカードと、その親フォルダーのカード" />

<ShotLegend for="properties/lineage">

1. <Ui i18n="panel.properties.recursionLimit" en="Recursion limit">再帰の上限</Ui>：表示する親の数。`0` ではルートまでさかのぼります。
2. 選択中のキーのカード。
3. <Ui i18n="panel.properties.edit" en="Edit">編集</Ui>で、カードを編集状態にします。
4. 親フォルダーのカード。パスをクリックすると、そのフォルダーの階層が表示されます。
5. <Ui i18n="panel.properties.noValues" en="No property set">入力されたプロパティはありません</Ui>：この階層には、入力済みのフィールドがありません。

</ShotLegend>

編集中でないカードには、入力済みのフィールドだけが表示されます。

## 編集 {#edit}

<DocShot id="properties/edit-mode" alt="編集中のキーのカード。すべてのフィールドが表示されている" />

<ShotLegend for="properties/edit-mode">

1. <Ui i18n="panel.properties.done" en="Done">完了</Ui>で編集を終えます。同時に編集できるカードは 1 枚だけです。
2. <Ui i18n="common.aiTasks" en="AI tasks">AIタスク</Ui>：長いフィールドを校正、書き直し、または翻訳します。[LLM タスク](/ja/ai/llm-tasks)を参照してください。
3. ツリーに表示されるキーのアイコン。
4. <Ui i18n="gallery.import" en="Import images">画像をインポート</Ui>、ドラッグ＆ドロップ、または <kbd>Ctrl</kbd> + <kbd>V</kbd> で貼り付けます。
5. <Ui i18n="panel.properties.summaryRun" en="Summarise">有効なモデルで要約する</Ui>：有効な LLM が、テキストの要約を書きます。[要約](/ja/writing/key-summary)を参照してください。
6. <Ui i18n="panel.properties.newFieldPlaceholder" en="+ new field…">+ 新しいフィールド…</Ui>：名前を入力して <kbd>Enter</kbd> を押すと、プロジェクトにフィールドが追加されます。

</ShotLegend>

## LSDE のフィールド {#builtin}

| フィールド | 型 | 効果 |
|---|---|---|
| <Ui i18n="common.description" en="Description">説明</Ui> | 長いテキスト | |
| note | 長いテキスト | |
| <Ui i18n="metaField.index" en="Index">インデックス</Ui> | 数値 | |
| <Ui i18n="common.icon" en="Icon">アイコン</Ui> | 16 種類のアイコン | ツリーの行のアイコンを置き換えます |
| <Ui i18n="common.color" en="Colour">色</Ui> | 色 | 行のアイコンに色を付けます |
| <Ui i18n="metaField.captures" en="Screenshots">スクリーンショット</Ui> | 画像 | |
| <Ui i18n="metaField.sequence" en="Sequence">シーケンス</Ui> | チェックボックス、フォルダー用 | 子が `0`、`1`、`2`… と欠番なく並ぶ場合、フォルダーは配列としてエクスポートされます。リストをインポートするとオンになります。 |
| <Ui i18n="metaField.summary" en="Summary">要約</Ui> | 長いテキスト | [要約](/ja/writing/key-summary)を参照してください |
| <Ui i18n="metaField.voiceContext" en="Voice context">音声コンテキスト</Ui> | チェックボックス、フォルダー用 | フォルダー内のキーのテイクに、直前に話されたテキストが送られます。[音声コンテキスト](/ja/voice/voices#voice-context)を参照してください。 |

## プロジェクトのフィールド {#project-fields}

<Ui i18n="panel.projectSettings.title" en="Project settings">プロジェクト設定</Ui> → <Ui i18n="feature.properties" en="Properties">プロパティ</Ui>。

| | LSDE のフィールド | 追加したフィールド |
|---|---|---|
| 名前の変更 | 可 | 可 |
| 非表示 | 可 | 可 |
| 削除 | 不可 | 可 |
| 型、適用範囲 | 固定 | テキスト、長いテキスト、数値、マーカー、アイコン、色。キー、フォルダー、またはその両方 |

- フィールドの識別子は、作成時に名前から決まり、その後は変わりません。
- 非表示にしたフィールドも、値を保持します。
- オフのマーカーは、プロジェクトに値を書き込みません。

## 関連ページ {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-summary settings/project-settings translation/localization" />
