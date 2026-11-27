---
title: "Unity"
description: "Unity Localization（CSV、XLIFF）、シーンと C# インターフェース、Unity エディターからのリンク。"
outline: [2, 3]
verified: "2.9.1"
---

# Unity

LSDE は、[Unity Localization](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/index.html) パッケージのファイルを読み書きします。Unity のテーブル 1 つが、名前空間 1 つに対応します。

## 言語ファイル {#localization}

| 形式 | ファイル | 詳細 |
|---|---|---|
| `Unity [CSV]` | テーブルごとに 1 つ。言語は列に並びます | BOM と CRLF で書き出します。`Id` 列は、キーのプロパティに保持されます |
| `Unity [XLIFF 2.0]` | 言語ごとに 1 つ | `id` 属性は保持されます |
| `Unity [XLIFF 1.2]` | 言語ごとに 1 つ | 多くの翻訳会社が読み込めるバージョンです |

エントリーの番号は保持されるため、名前を変更したキーも、Unity では同じエントリーのままです。設定：[ローカライゼーション](/ja/translation/localization)。

## シーン {#scenes}

シーンは `lsde-blueprints` の JSON として書き出され、シーンごとの定数を持つ C# インターフェースが付きます。ゲーム内では、C# 版の LSDEDE ランタイムがシーンを再生します。[シーンのエクスポート](/ja/scenes/graph-export)、[LSDEDE ランタイム](/ja/integration/runtime)を参照してください。

## リンク {#deep-links}

`Application.OpenURL("lsde://scene/" + sceneId)` で LSDE のシーンを開き、`lsde://play/…` でリーダーを起動します。ユーティリティの全体：[lsde:// リンク](/ja/integration/deep-links)。

## ボイス {#voices}

採用したテイクは音声ファイルとして書き出され、リップシンクが計算済みの場合は `.lipsync.json` も付きます。[ボイス](/ja/voice/voices)を参照してください。

## 関連ページ {#related}

<PageCards pages="translation/localization scenes/graph-export integration/runtime integration/deep-links voice/voices" />
