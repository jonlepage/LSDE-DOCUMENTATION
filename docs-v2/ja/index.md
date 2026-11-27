---
layout: home

title: "LSDE — LS-Dialog Editor 公式ドキュメント"
# タイトルにはすでに製品名が入っています。サイトの接尾辞を付けると、タブと検索結果で重複します。
titleTemplate: false
description: "ゲームのすべてのテキストを 1 つのソフトウェアで書き、翻訳し、ボイスを付けます。LSDE 2 の手順ガイドと、各画面のリファレンスです。"

hero:
  name: "LSDE"
  text: "意味を損なわずに書き、翻訳するダイアログエディター"
  tagline: "市場はあなたの言語だけにとどまりません。LSDE はシーンを組み立てて翻訳し、ボイスを生成し、不整合を検出します。プロジェクトの主導権はあなたにあります。"
  image:
    src: /brand/lsde-hero.webp
    alt: "LS-Dialog Editor"
  actions:
    - theme: brand
      text: "はじめる"
      link: /ja/getting-started/introduction
    - theme: alt
      text: "LSDE をダウンロード"
      link: https://lepasoft.com/ja/software/ls-dialog-editor#download

features:
  - icon:
      src: /icons/rendering.svg
    title: "執筆"
    details: "ゲームのキーをツリーで管理し、各セリフをすべての言語で並べて書きます。"
    link: /ja/writing/keys-tree
  - icon:
      src: /icons/blueprint.svg
    title: "シーン"
    details: "ダイアログ、選択肢、条件、アクションのブロックをキャンバス上で接続し、ゲームと同じように再生します。"
    link: /ja/scenes/blueprints
  - icon:
      src: /icons/translation.svg
    title: "翻訳"
    details: "LLM の提案はすべて、プロジェクトに入る前に確認します。承認済みの翻訳は、誤って変更されることがありません。"
    link: /ja/translation/translate-with-llm
  - icon:
      src: /icons/importexport.svg
    title: "インポートとエクスポート"
    details: "LSDE はゲームの翻訳ファイルを読み込み、書き戻します。i18next、Unity、Godot、CSV などに対応します。"
    link: /ja/translation/localization
  - icon:
      src: /icons/diagnostic.svg
    title: "言語間の不整合"
    details: "トークンやタグが抜けた翻訳は、ゲームに入る前に警告されます。"
    link: /ja/translation/cross-language-checks
  - icon:
      src: /icons/codebase.svg
    title: "ゲームのコード"
    details: "スキャナーは、各キーがソースコードのどこで使われているか、どのキーが足りず、どのキーが使われていないかを見つけます。"
    link: /ja/translation/code-scan
  - icon:
      src: /icons/voice.svg
    title: "ボイス"
    details: "各セリフのテイクを生成またはインポートし、キャラクターの口の動きを声に合わせます。"
    link: /ja/voice/voices
  - icon:
      src: /icons/agents.svg
    title: "LLM とエージェント"
    details: "自分の LLM キーを使うか、Claude や Cursor などのエージェントに、開いているプロジェクトで作業させます。"
    link: /ja/ai/llm-providers
  - icon:
      src: /icons/runtime.svg
    title: "連携"
    details: "LSDEDE ランタイムがゲーム内でシーンを再生し、lsde:// リンクがエンジンから LSDE の該当シーンを開きます。"
    link: /ja/integration/runtime
---
