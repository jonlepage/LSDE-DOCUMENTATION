---
title: "ベストプラクティス"
description: "キーの命名、翻訳しやすいテキスト、翻訳者と LLM のためのコンテキスト、ゲームのリポジトリと一緒に管理するプロジェクト。"
outline: [2, 3]
verified: "2.9.1"
---

# ベストプラクティス

## キー {#keys}

- コードを見なくても意味が分かるパスにします：`ui.menus.new_game.label`。<Ui i18n="task.fill" en="Fill in">埋める</Ui>タスクは、このパスを使ってテキストを書きます。
- 最初の要素は名前空間で、言語ファイルになります。[キーの命名](/ja/writing/key-naming)を参照してください。
- コードでは、キーを省略せずに書きます：`` t(`items.${id}.name`) `` は、[スキャナー](/ja/translation/code-scan)で見つけられません。各値を完全なキーに対応させるテーブルを使えば、つながりを保てます。
- `i18nKey` のように一意の名前を持つデータのフィールドは、式で見つけられます。`key` では、何でも該当してしまいます。

| 避けるべき例 | 問題点 |
|---|---|
| `game.events.001` | あいまいすぎます：このイベントはどこで使われているのでしょうか？ |
| `scenes.scenes_harbor.intro` | パスが繰り返しています |
| `ui.menus.new_game_label` | 最後の要素に、2 つの情報が詰め込まれています |

## テキスト {#writing}

- 1 つのキーには、1 つの完全な文を入れます。2 つのキーをつなげたり、`split()` でテキストを分割したりしないでください。語順は言語によって変わります。
- 画面の外でも意味が通じるテキストにします：「ここをクリック」ではなく「支払いへ進む」。
- 名前付きのマーカーを使います：`{0}` ではなく `{{count}}`。タグには識別子を付け（`<img id=1/>`）、スタイルは入れません。
- 汎用のテキストには、慣用句やだじゃれを使いません。
- 複数形や性別は、コードではなくバリアント（`_one`、`_female`）で扱います。各言語が、すべての形を書きます。[コンテキスト](/ja/writing/contexts)を参照してください。

## コンテキスト {#context}

| 手段 | 内容 |
|---|---|
| [メモ](/ja/writing/notes) | セリフの状況と口調 |
| [プロパティ](/ja/writing/properties) | 表示上の制約、画面のスクリーンショット |
| [カード](/ja/writing/variables) | キャラクターと、その話し方 |
| [カスタムタスク](/ja/ai/llm-tasks#custom) | LLM へのリクエストに添えるコンテキスト |

## プロジェクトとリポジトリ {#project}

- `.lsde` をゲームのリポジトリに置き、<Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">展開されたコピー</Ui>をオンにして、Git で差分を確認します。
- エクスポーターを保存時に実行するよう設定すると、ゲームのファイルがプロジェクトに追従します。[シーンのエクスポート](/ja/scenes/graph-export)を参照してください。
- [言語間の不整合](/ja/translation/cross-language-checks)の監視をオンにすると、失われたトークンに、ゲームに入る前に気づけます。
- 確認済みの翻訳は承認します。誤って変更されることがなくなります。[承認](/ja/translation/translation-status)を参照してください。
- スキャナーが不足していると示したキーを作成する前に、ゲームのファイルをインポートし直します。

## 関連ページ {#related}

<PageCards pages="writing/key-naming writing/contexts writing/notes translation/code-scan translation/cross-language-checks" />
