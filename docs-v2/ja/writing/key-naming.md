---
title: "キーの命名"
description: "キーのパスの規則：作成時の拒否、インポート時の許容、エクスポート時のブロック。"
outline: [2, 3]
verified: "2.9.1"
---

# キーの命名

キーのパスは、キーの識別子です。ゲームのコードは、このパスでキーを呼び出します。

```text
menu.options.audio
│    │       └─ キー
│    └───────── フォルダー
└────────────── 名前空間
```

- ルートに置いたキーには、名前空間がありません。エクスポート時に警告されます。
- `__blueprints__` フォルダーは、シーン用に予約されています。

## 作成時の拒否 {#refused}

<DocShot id="key-naming/refused-path" alt="「新しいキー」ウィンドウで拒否されたパス" />

パス <Zone for="key-naming/refused-path" n="1" /> の入力中に、拒否の理由がその下 <Zone for="key-naming/refused-path" n="2" /> に表示されます。

| 拒否の理由 | 例 |
|---|---|
| 連続する 2 つのドット | `menu..audio` |
| 先頭または末尾のドット | `.menu`、`menu.` |
| 端、またはドットの前後の空白 | `menu. audio` |
| 見えない文字 | 表計算ソフトから貼り付けたノーブレークスペース |
| 512 文字を超える | |
| 親がすでにキーである | `menu.audio` にテキストがある場合の `menu.audio.volume` |
| 既存のパス（大文字小文字の違いを含む） | `Menu.Audio` と `menu.audio` |
| 名前空間内の `< > : " / \ \| ? *` | `ui:menu` |
| Windows の予約名 | `con`、`aux`、`nul`、`com1`、`lpt1` |

::: warning 防いでいるデータの損失
- 親がすでにキーの場合：入れ子のオブジェクトとしてエクスポートすると、親のテキストが消えてしまいます。
- 大文字小文字：Windows と macOS では、`main.json` と `Main.json` は同じファイルです。
:::

## インポートとエクスポート {#import-export}

| タイミング | 規則に反するパス |
|---|---|
| 作成 | 理由とともに拒否されます。 |
| インポート | テキストを失わないよう、受け入れたうえで警告します。空の要素だけが除外されます。 |
| エクスポート | あるファイルが別のファイルを上書きしてしまう場合は、ブロックされます。 |

## 命名規則 {#conventions}

- テキストではなく、表示される場所を名前にします：`menu.pause.resume` は、テキストが変わっても正しいままです。
- 大文字小文字の使い方は 1 つに統一します：`Start` と `start` を区別しないエンジンがあります。

キーの名前を変更しても、ゲームのコードは変わりません。[コードスキャナー](/ja/translation/code-scan)を参照してください。

## 関連ページ {#related}

<PageCards pages="writing/keys-tree translation/localization translation/code-scan resources/good-practices" />
