---
title: "入力候補"
description: "トリガーキーでキャレット位置に開く候補リスト：キー、カード、オーディオタグ、前後に挿入するテキスト。"
outline: [2, 3]
verified: "2.9.1"
---

# 入力候補

トリガーキーを押すと、キャレット位置に候補のリストが開きます。選んだ項目が、入力した文字と置き換わります。リストは、ダイアログエディター、ボイス、シーンのブロックで開きます。

## リスト {#list}

<DocShot id="suggestions/list" alt="セリフの末尾で $ キーにより開いたリストと、詳細ブロック" />

<ShotLegend for="suggestions/list">

1. <Ui i18n="suggest.search" en="Filter…">絞り込み…</Ui>：部分列による検索です。`mnt` で `menu.title` が見つかります。
2. 挿入される値：キーのパス、またはカードの最初のタグ。
3. 項目の詳細：参照言語でのキーのテキスト、またはカードの note。<kbd>Ctrl</kbd> + <kbd>Space</kbd> で表示・非表示を切り替えます。

</ShotLegend>

| キー操作 | 動作 |
|---|---|
| <kbd>Enter</kbd> | 項目を挿入します。 |
| <kbd>Esc</kbd> | リストを閉じます。入力した文字は残ります。 |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | 挿入の直後なら、項目を取り除き、入力した文字に戻します。 |

## トリガー {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">プロジェクト設定</Ui> → <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">入力候補</Ui>。

<DocShot id="suggestions/settings" alt="プロジェクト設定の「入力候補」セクション。最初のトリガーを展開した状態" />

<ShotLegend for="suggestions/settings">

1. <Ui i18n="panel.projectSettings.suggestEnabledHint" en="Active">有効</Ui>：オフにすると、キーを押しても何も開きません。
2. トリガーの名前。
3. <Ui i18n="panel.projectSettings.suggestRowKeystroke" en="Keystroke">キー操作</Ui>：文字と、必要な修飾キー。
4. <Ui i18n="panel.projectSettings.suggestRowInsert" en="Insertion">挿入</Ui>：項目の前後に書き込むテキスト。
5. <Ui i18n="panel.projectSettings.suggestRowSources" en="Sources">ソース</Ui>：<Ui i18n="suggest.groupProjectKeys" en="Project keys">プロジェクトのキー</Ui>、<Ui i18n="suggest.audioTagsToken" en="Audio tags">オーディオタグ</Ui>、またはカードのカテゴリー。バッジの順序が、リスト内のグループの順序になります。
6. リストを開く<Ui i18n="panel.projectSettings.suggestRowLocales" en="Languages">言語</Ui>。右クリックすると、その言語だけが残ります。
7. 並べ替え用のハンドルと、削除。
8. <Ui i18n="common.trigger" en="Trigger">トリガー</Ui>：空のトリガーを追加します。

</ShotLegend>

## 入力の判定 {#matching}

- オンにした修飾キーは必須です。
- オフにしても、<kbd>Shift</kbd> と <kbd>AltGr</kbd> は許容されます。キーボードによっては、`$` や `{` をこれらのキーで入力するためです。
- <kbd>Ctrl</kbd> 単独、または <kbd>Alt</kbd> 単独では、リストは開きません。<kbd>Ctrl</kbd> + <kbd>V</kbd> は貼り付けのままです。
- 複数のトリガーが該当する場合は、条件の多いものが優先され、次にリストで先にあるものが優先されます。

## 新規プロジェクト {#defaults}

| キー操作 | ソース | 挿入 |
|---|---|---|
| `$` | <Ui i18n="suggest.groupProjectKeys" en="Project keys">プロジェクトのキー</Ui> | `$t(…)` |
| `<` | なし | `<…/>` |
| `#` | なし | 項目のみ |

「…」メニューの<Ui i18n="common.restoreDefaults" en="Restore defaults">既定値に戻す</Ui>で、この 3 つのトリガーに戻ります。

## 補足 {#good-to-know}

- タグのないカードや、無効にしたカードは、リストに表示されません。
- すべての言語がオンの場合は、あとから追加した言語もオンになります。
- トリガーはプロジェクトに保存されます。詳細の表示は個人の設定で、グローバル設定の<Ui i18n="appSettings.suggestionDetails" en="Details during a suggestion">入力候補の詳細表示</Ui>で切り替えます。

## 関連ページ {#related}

<PageCards pages="writing/dialog-editor writing/variables writing/keys-tree voice/voices settings/project-settings settings/app-settings" />
