---
title: "コードスキャナー"
description: "ゲームのコードをスキャンします：キーの呼び出し、不足しているキー、使われていないキー、ハードコードされたテキスト。"
outline: [2, 3]
verified: "2.9.1"
---

# コードスキャナー

スキャナーは、正規表現でゲームのソースコードを読み、プロジェクトのキーと照合します。コードは変更しません。Professional、Enterprise、Education の各プランで使えます。

## 設定 {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">プロジェクト設定</Ui> → <Ui i18n="feature.codeScan" en="Code scanner">コードスキャナー</Ui> → <Ui i18n="codeScanSettings.sourceTitle" en="Source folder">ソースフォルダー</Ui>：

| 設定 | 値 |
|---|---|
| <Ui i18n="codeScanSettings.root" en="Folder path">フォルダーのパス</Ui> | ゲームのコードのルート |
| <Ui i18n="codeScanSettings.exclude" en="Excluded folders">除外するフォルダー</Ui> | 既定では `node_modules`、`.git`、`dist` など |
| <Ui i18n="codeScanSettings.extensions" en="Scanned extensions">スキャンする拡張子</Ui> | ゲームで使うプログラミング言語に絞り込みます |

設定を変更するたびに、1 秒後にスキャンが始まります。コードを変更したあとは、<Ui i18n="codeScan.rescan" en="Rescan now">今すぐ再スキャン</Ui>でディスクを読み直します。

<DocShot id="code-scan/patterns" alt="スキャナーの式のエディター：左に一覧、右に i18next の式" />

<ShotLegend for="code-scan/patterns">

1. プロジェクトの式。バッジ `I18N` の式はキーを、`RAW` の式はハードコードされたテキストを検索します。グレー表示の式は無効です。
2. <Ui i18n="common.regularExpression" en="Regular expression">正規表現</Ui>。グループごとに色分けされます。
3. <Ui i18n="codeScanSettings.reject" en="Reject when the line">行が一致したら拒否</Ui>：行の内容に応じて一致を除外します。既定ではコメントが除外されます。
4. <Ui i18n="codeScanSettings.groupsTitle" en="Group assignment">グループの割り当て</Ui>：キー、既定のテキスト、名前空間を、どのグループが持つか。名前付きグループ `?<key>`、`?<value>`、`?<namespace>` は、自動で割り当てられます。
5. <Ui i18n="codeScanSettings.testTitle" en="Test">試行</Ui>：コードを貼り付けて、式を試します。

</ShotLegend>

`+` で、空の式またはテンプレートを追加します：i18next、Godot、C#、Lua、Roblox、JSX。

## 参照 {#references}

<DocShot id="code-scan/references" alt="参照モードのスキャナーパネル：1 つのファイル内での 4 つのキーの呼び出し" />

<ShotLegend for="code-scan/references">

1. 4 つのモード：<Ui i18n="codeScan.modeReferences" en="References in code">コード内の参照</Ui>、<Ui i18n="codeScan.modeMissing" en="Keys missing from the project">プロジェクトにないキー</Ui>、<Ui i18n="codeScan.modeOrphans" en="Keys no code calls">コードから呼ばれないキー</Ui>、<Ui i18n="common.hardcodedText" en="Hardcoded text">ハードコードされたテキスト</Ui>。
2. 範囲：<Ui i18n="codeScan.scopeCurrentKey" en="Current key and its descendants">現在のキーとその配下</Ui>、<Ui i18n="codeScan.scopeWholeProject" en="Whole project">プロジェクト全体</Ui>。
3. 前回のスキャンの結果と、<Ui i18n="codeScan.rescan" en="Rescan now">今すぐ再スキャン</Ui>。
4. コードの行と、見つかったキー。クリックすると、ツリーでキーを選択します。
5. <Ui i18n="codeScan.ignore" en="Stop showing this">今後表示しない</Ui>：誤検出を除外します。
6. Windows のエクスプローラーで<Ui i18n="codeScan.revealFile" en="Reveal file">ファイルを表示</Ui>。

</ShotLegend>

- 名前空間のない呼び出し `t('menu.main.start')` から、キー `ui.menu.main.start` が見つかります。
- コードの行をクリックすると、グローバル設定で指定した外部エディターでファイルが開きます。

## 不足しているキー {#missing}

<DocShot id="code-scan/missing" alt="不足しているキーのモード：コードから呼ばれている 2 つのキー。名前空間 ui の下に作成できる状態" />

<ShotLegend for="code-scan/missing">

1. <Ui i18n="codeScan.selectAll" en="Select all">すべて選択</Ui>。キーごとにも、チェックボックスがあります。
2. <Ui i18n="codeScan.createUnder" en="Create under">作成先</Ui>：コード内で見つかったパスの前に付ける名前空間。
3. <Ui i18n="codeScan.createSelected" en="Create 2 key(s)">2件のキーを作成</Ui>で、選んだキーを作成します。
4. 作成されるパス。

</ShotLegend>

呼び出しの既定のテキスト（`t('menu.main.credits', 'Credits')`）は、参照言語に書き込まれます。

::: warning 照合の対象はプロジェクトで、ゲームのファイルではありません
プロジェクトがゲームの翻訳ファイルより古い場合は、先にインポートし直してください（[ローカライゼーション](/ja/translation/localization)）。そうしないと、キーが空のまま作成されます。
:::

実行時に組み立てられるキー（`` t(`${id}.description`) ``）は、提案されません。その式は<Ui i18n="codeScanSettings.dynamicKeyTemplate" en="Keys built at runtime">実行時に組み立てられるキー</Ui>で設定します。

## 使われていないキー {#orphans}

スキャンで、どこにも見つからなかったキーです。ツリーの<Ui i18n="panel.keysTree.filterDeadKeys" en="Dead keys">デッドキー</Ui>フィルターでも、同じ一覧が表示されます。

- シーンのセリフ、カードの名前、呼ばれているキーのバリアントは、ここには表示されません。
- 実行時の組み立てでしか呼ばれないキーも、ここに表示されます。削除する前に確認してください。

## ハードコードされたテキスト {#hardcoded}

`title` 属性のように、キーを使わずに表示されるテキストです。このモードには、有効な `RAW` の式が必要です。<Ui i18n="codeScanSettings.skipHardcodedText" en="Hardcoded text to skip">除外するハードコードテキスト</Ui>で、翻訳しないテキストを除外します。

## 補足 {#good-to-know}

- スキャンの上限（ファイル数、サイズ、時間）は、グローバル設定で設定します。
- 結果にノイズが多い場合は、まず拡張子と式を絞り込みます。

## 関連ページ {#related}

<PageCards pages="translation/localization writing/keys-tree writing/key-naming settings/project-settings ai/mcp" />
