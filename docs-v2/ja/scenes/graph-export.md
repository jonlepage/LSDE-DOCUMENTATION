---
title: "シーンのエクスポート"
description: "エクスポーター：フォルダー、内容（言語、音声、シーン、型付きキー）、実行のタイミング、シーンの JSON 形式。"
outline: [2, 3]
verified: "2.9.1"
---

# シーンのエクスポート

エクスポーターは、ゲームのファイルをフォルダーに書き出します：テキスト、音声、シーン、型付きキー。プロジェクトには複数のエクスポーターを置けます。各システムは、それぞれのサブフォルダーに書き出します：`localization/`、`voices/`、`blueprints/`。

<Ui i18n="panel.projectSettings.title" en="Project settings">プロジェクト設定</Ui> → <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">エクスポーター</Ui>。<kbd>Ctrl</kbd> + <kbd>E</kbd> で、準備のできたエクスポーターをすべて実行します。

## エクスポーター {#exporter}

<DocShot id="graph-export/exporter" alt="展開したエクスポーターのカード：フォルダー、書き出す内容、書き出すタイミング、生成されるファイル" />

<ShotLegend for="graph-export/exporter">

1. 緑のチェックマークは、エクスポーターの準備ができていることを示します。チェックボックスで有効にします。右側：上へ、下へ、複製、削除。
2. 書き出し先の<Ui i18n="common.folder" en="Folder">フォルダー</Ui>（ゲームのリポジトリ内）。
3. <Ui i18n="panel.projectSettings.exporterApprovedOnly" en="Approved translations only">承認済みの翻訳のみ</Ui>：承認済みの翻訳だけをエクスポートします。
4. <Ui i18n="panel.projectSettings.exporterBlueprintGraphFiles" en="Scenes">シーン</Ui>：シーンのグラフ。ブロックを展開すると、その設定が表示されます。
5. <Ui i18n="panel.projectSettings.exporterTypedKeys" en="Typed keys">型付きキー</Ui>：ゲームのコード用の定数ファイル。キーごとに 1 つの定数があります。
6. <Ui i18n="common.onEverySave" en="On every save">保存のたびに</Ui>：プロジェクトを保存するたびにエクスポートします。
7. <Ui i18n="panel.projectSettings.exporterRunsWithHeaderButton" en="With the Export button">エクスポートボタンと同時に</Ui>：ヘッダーのボタンで、このエクスポーターを実行します。
8. <Ui i18n="panel.projectSettings.exporterPreview" en="Files produced">生成されるファイル</Ui>：エクスポートで書き出される内容を、実行する前に示します。
9. <Ui i18n="common.export" en="Export">エクスポート</Ui>は、オンにした内容を書き出します。プロジェクトは保存しません。<Ui i18n="common.exportAs" en="Export as…">名前を付けてエクスポート…</Ui>は、試すために別のフォルダーに書き出します。

</ShotLegend>

ほかの内容も、同じようにオンにします：<Ui i18n="panel.projectSettings.exporterLocalizationFiles" en="Language files">言語ファイル</Ui>（[ローカライゼーション](/ja/translation/localization)）、<Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">音声ファイル</Ui>（[ボイス](/ja/voice/voices)）。

## シーンの設定 {#scenes}

<DocShot id="graph-export/scenes-block" alt="展開した「シーン」ブロック：分割、形式、命名規則、内容、型付きインターフェース" width="380px" />

| 設定 | 値 |
|---|---|
| <Ui i18n="panel.projectSettings.exporterFileMode" en="File split">分割</Ui> | <Ui i18n="panel.projectSettings.exporterFileModeSingle" en="A single file">1つのファイル</Ui>、<Ui i18n="panel.projectSettings.exporterFileModePerScene" en="One file per scene">シーンごとに1ファイル</Ui> |
| <Ui i18n="panel.projectSettings.exporterConvention" en="Naming convention">命名規則</Ui> | <Ui i18n="panel.projectSettings.exporterConventionAsIs" en="As is">そのまま</Ui>は、ツリーのパスを保ちます。ほかの規則は、大文字小文字の形式を統一します |
| <Ui i18n="panel.projectSettings.exporterBpContent" en="Content">内容</Ui> | セリフのテキスト、名前、ブロックのプロパティ、チーム向けのメモ、JSON Schema |
| ファイル | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">テキストを別に書き出す</Ui>、<Ui i18n="panel.projectSettings.exporterBpMinified" en="Minified">ミニファイ</Ui> |
| <Ui i18n="panel.projectSettings.exporterBpInterface" en="Typed interface">型付きインターフェース</Ui> | TypeScript、C#、GDScript、C++、Luau：参照したシーンを、ゲームのコンパイラーが検証します |

## 形式 {#format}

シーンのファイルは、`lsde-blueprints` 形式の JSON です。

```json
{
  "format": "lsde-blueprints",
  "version": 1,
  "locales": ["en", "fr"],
  "referenceLocale": "en",
  "cards": [{ "id": "var1", "name": "a1", "role": "characters" }],
  "scenes": [{
    "scene": "intro",
    "id": "sc_x1y2z3",
    "start": "DIALOG-001",
    "blocks": [{
      "id": "DIALOG-001",
      "key": "__blueprints__.intro.DIALOG-001",
      "type": "dialog",
      "actors": ["var1"],
      "text": { "en": "Hello.", "fr": "Bonjour." },
      "next": [{ "port": "out", "to": "CHOICE-001", "toPort": "in" }]
    }]
  }]
}
```

| フィールド | 内容 |
|---|---|
| `cards` | 参照されているカード。エクスポート名と役割を含みます |
| `scenes[].id` | シーンの識別子。名前を変更しても変わらないため、コードはこの値を保持します |
| `blocks[]` | 各ブロック：キー、種類、キャスト、言語ごとのテキスト、出口 `next` |

シーンのテキストは、言語ファイルにも `__blueprints__` 名前空間として書き出されます。

## 関連ページ {#related}

<PageCards pages="scenes/blueprints translation/localization voice/voices settings/project-settings integration/runtime" />
