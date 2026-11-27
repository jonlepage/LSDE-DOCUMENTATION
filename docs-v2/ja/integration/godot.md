---
title: "Godot"
description: "Godot の翻訳 CSV、シーンと GDScript インターフェース、Godot エディターからのリンク。"
outline: [2, 3]
verified: "2.9.1"
---

# Godot

`Godot [CSV]` 形式は、名前空間ごとに `<namespace>.csv` ファイルを書き出します。キーごとに 1 行、言語ごとに 1 列です。Godot は `TranslationServer` でこのファイルを読み込み、ゲームは `tr()` でキーを読みます（[Godot の形式](https://docs.godotengine.org/en/stable/tutorials/i18n/internationalizing_games.html)）。

## 言語ファイル {#localization}

- `?pluralrule` 行は、インポート時に無視されます。
- `?context` 列と `?plural` 列は書き出されません。複数形は別々のキー（`apples_one`、`apples_other`）として、それぞれ 1 行で書き出されます。[コンテキスト](/ja/writing/contexts)を参照してください。
- インポートとエクスポートは、[ローカライゼーション](/ja/translation/localization)で設定します。

## シーン {#scenes}

シーンは `lsde-blueprints` の JSON として書き出され、シーンごとの定数を持つ GDScript インターフェースが付きます。ゲーム内では、GDScript 版の LSDEDE ランタイムがシーンを再生します。[シーンのエクスポート](/ja/scenes/graph-export)、[LSDEDE ランタイム](/ja/integration/runtime)を参照してください。

## リンク {#deep-links}

```gdscript
OS.shell_open("lsde://scene/" + scene_id)
```

ほかのアクションは、[lsde:// リンク](/ja/integration/deep-links)にあります。

## 関連ページ {#related}

<PageCards pages="translation/localization writing/contexts scenes/graph-export integration/runtime integration/deep-links" />
