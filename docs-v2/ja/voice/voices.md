---
title: "ボイス"
description: "キャラクターの声、セリフのキャスト、生成したテイク、音声の処理、音声のエクスポート。"
outline: [2, 3]
verified: "2.10.0"
---

# ボイス

キーに割り当てた各キャラクターは、それぞれの声でテキストを話します。誰が話すかは、実行時にゲームが選びます。声は、自分の API キーで ElevenLabs または OpenAI 互換のサーバーから生成します。

## キャラクターの声 {#character}

<Ui i18n="panel.projectSettings.title" en="Project settings">プロジェクト設定</Ui> → <Ui i18n="feature.voices" en="Voices">ボイス</Ui> → <Ui i18n="panel.voiceSettings.actorVoices" en="Character voices">キャラクターの声</Ui>。

<DocShot id="voices/character-voice" alt="キャラクターの声：展開したキャラクターと、その声、速度、演技の指示" />

<ShotLegend for="voices/character-voice">

1. 選んだ声、または<Ui i18n="common.noVoice" en="No voice">声がありません</Ui>。
2. 声。プロバイダーのリストから選ぶか、識別子を入力します。
3. <Ui i18n="panel.voices.speed" en="Speed">速度</Ui>：`1` が、モデル本来の話す速さです。
4. <Ui i18n="panel.voices.instructions" en="Instructions">指示</Ui>：テキストと一緒に送る演技の指示。指示を読むモデルで使われます。

</ShotLegend>

- <Ui i18n="common.processing" en="Processing">処理</Ui>には、音のフィルターがまとまっています：ピッチ、イコライザー、リバーブ、エコーなど。
- 言語のタブで、言語ごとに声を設定します。設定していない言語は、主言語の設定を継承します。
- テスト用の行で、役全体に声を割り当てる前に、サンプルを録音します。
- 各プロバイダーは、それぞれの設定を保持します。プロバイダーを戻すと、その設定も戻ります。

## パネル {#panel}

<DocShot id="voices/panel" alt="セリフのボイスパネル：割り当てられたキャラクターと、録音済みの英語" />

<ShotLegend for="voices/panel">

1. キャラクター。クリックすると、このキーにキャラクターを割り当てたり、外したりします。
2. 言語：<Ui i18n="panel.voices.localeCount" en="1 line(s) to record">録音するセリフが1件</Ui>と、採用したテイクの進み具合。
3. キャラクターの行と、テキストの冒頭。
4. このセリフだけに使う声。
5. このセリフだけに使う処理。

</ShotLegend>

- シーンのセリフでは、キャストはキャンバスのブロックの設定に従います。
- アクセントカラーの線は、そのセリフ固有の設定を示します。<Ui i18n="panel.voices.restoreDefaults" en="Back to this character's project default">このキャラクターのプロジェクト既定値に戻す</Ui>で消去します。
- フォルダーの場合、パネルには配下のすべてのキーの、採用したテイクが一覧表示されます。<Ui i18n="panel.voices.playFolder" en="Play the whole scene, in order">シーン全体を順番に聴く</Ui>で、続けて再生します。

## テイク {#takes}

<DocShot id="voices/take" alt="テキストのパートとそのテイク：生成ボタン、波形、テイクの生成条件" />

<ShotLegend for="voices/take">

1. <Ui i18n="panel.voices.generate" en="Generate this part">このパートを生成</Ui>：プロバイダーを呼び出します。プロバイダーが課金する場合は、課金されます。
2. <Ui i18n="panel.voices.improveForSpeech" en="Improve for TTS">TTS向けに改善</Ui>：LLM のタスクが、テキストを音声向けに書き直します。キーのテキストは変わりません。
3. <Ui i18n="panel.voices.importTake" en="Import an audio file for this chunk">この部分の音声ファイルをインポート</Ui>：別の場所で録音した音声です。
4. <Ui i18n="panel.voices.acceptTake" en="Check the take that ships to the game">ゲームに出力するテイクを選択</Ui>。続いて、テイクの番号、日付、長さ、サイズ、生成条件が並びます。
5. 処理を適用したテイクを再生します。

</ShotLegend>

- テイクは変更できません。別のテイクを生成します。
- 最初のテイクは、自動的に採用されます。
- 複数のテイクを選ぶと、バリアントになります。ゲームが、その中から 1 つをランダムに選びます。
- 長いテキストはマーカーの位置でパートに分かれ、パートごとにテイクを持ちます。[発音しない](/ja/writing/variables#category)カテゴリーのトークンでは区切られず、話すテキストから除かれます。

採用したテイクは、生成し直したときに聞こえる内容と合わなくなると、<Ui i18n="panel.voices.outdated" en="outdated">古い</Ui>になります。キャラクターのヘッダーのツールチップに、理由が表示されます。

| 理由 | 原因 |
|---|---|
| <Ui i18n="panel.voices.stale" en="text changed">テキスト変更済み</Ui> | テイクのあとに、セリフのテキストが変更されました。 |
| `Lise → Harry` | このプロバイダーでの、キャラクターの声が変わりました。 |
| <Ui i18n="panel.voices.pronunciationOutdated" en="pronunciation changed">発音変更済み</Ui> | その言語の発音の設定が、テイクと食い違っています。 |

- フォルダーでは、古いキーが警告表示になり、言語のヘッダーに古いテイクの数が表示されます。
- 採用したテイクの生成条件では、キャラクターが現在使っていない声がオレンジで表示されます。
- プロバイダー、モデル、スライダーを変えても、テイクは古くなりません。インポートしたテイクが、声を理由に古くなることはありません。

## 音声コンテキスト {#voice-context}

キーに分けたシーンでは、セリフが 1 つずつプロバイダーに送られるため、抑揚がちぐはぐになります。音声コンテキストは、各テイクと一緒に、直前に話されたテキストを送ります。声はそのテキストを抑揚の参考にし、発音はしません。

[プロパティ](/ja/writing/properties)パネルで、フォルダーの<Ui i18n="metaField.voiceContext" en="Voice context">音声コンテキスト</Ui>プロパティをオンにします。設定はフォルダー内のすべてのキーに適用され、各キーは自分のテイクを持ち続けます。

| 場所 | 「直前」にあたるもの |
|---|---|
| フォルダー内 | キーツリーの順序で、前にあるキー。 |
| シーン内 | 接続をさかのぼった、上流のセリフ。選択肢のあとは、選択肢ブロックからさかのぼります。 |
| 2 番目以降のパート | 前のテキストと、同じキーの前のパート。 |

- コンテキストは、最も近いセリフから順に、15 文字以上集まるまでさかのぼります。
- トークンは除かれます。コンテキストは、声が話すとおりのテキストです。
- パートの下のアスタリスクは、コンテキストが送られることを示し、ツールチップにその内容が表示されます。選んだモデルがコンテキストを受け付けない場合は、オレンジになります。

::: warning コンテキストを受け付けないモデル
ElevenLabs では、`eleven_v3` と `eleven_v3_conversational` がコンテキストを受け付けません。OpenAI 互換のサーバーには、コンテキストは送られません。その場合、テイクはコンテキストなしで生成され、その前に<Ui i18n="panel.voices.precedingContextWarningSilence" en="Don't warn again in this project">このプロジェクトでは今後警告しない</Ui>を選べる警告が表示されます。
:::

## 発音 {#pronunciations}

単語を右クリックすると、その言語全体で使う別の発音を、声に教えられます。書かれたテキストは変わりません。一覧：<Ui i18n="panel.voices.pronunciations" en="Pronunciations of this language">この言語の発音</Ui>。

## 音声のエクスポート {#export}

採用したテイクは、<Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">音声ファイル</Ui>をオンにしたエクスポーターで書き出されます。<Ui i18n="panel.projectSettings.exporterVoiceNaming" en="File naming">ファイルの命名</Ui>で、各ファイルの名前を組み立てます。[シーンのエクスポート](/ja/scenes/graph-export)を参照してください。

- 音声は、処理を適用した状態で書き出されます。
- すでに書き出され、変更のないファイルは書き直されません。
- 音声のエクスポートは、Professional、Enterprise、Education の各プランで使えます。

テイクは `.lsde` に保存されます。プロバイダーは [LLM プロバイダー](/ja/ai/llm-providers)で選びます。

## 関連ページ {#related}

<PageCards pages="voice/lipsync writing/variables scenes/blueprints scenes/graph-export ai/llm-providers" />
