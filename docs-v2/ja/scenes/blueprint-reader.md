---
title: "シーンリーダー"
description: "ゲームと同じようにシーンを再生します：ダイアログボックス、選択肢、実行時のプロパティ、ログ。"
outline: [2, 3]
verified: "2.9.1"
---

# シーンリーダー

リーダーは、開いているシーンを、ゲームエンジンと同じように再生します。プロジェクトには何も書き込みません。

キャンバスの操作の列にある<Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">リーダーを開く</Ui>で開きます。再生は選択中のブロックから始まり、選択がなければシーンの開始点（星）から始まります。

## セリフ {#line}

<DocShot id="blueprint-reader/line" alt="シーンリーダー：キャラクターの顔と名前とともに表示されたセリフと、その下のログ" />

<ShotLegend for="blueprint-reader/line">

1. 再生と停止。すぐ横に<Ui i18n="panel.blueprintReader.pause" en="Pause">一時停止</Ui>があります。
2. <Ui i18n="panel.blueprintReader.back" en="Back to the previous line">前の行に戻る</Ui>。
3. <Ui i18n="panel.blueprintReader.music" en="Load background music">環境音楽を読み込む</Ui>。音楽はプロジェクトに含まれません。
4. <Ui i18n="panel.blueprintReader.auto" en="Auto-advance">自動送り</Ui>：クリックを待たずに次のブロックへ進みます。`waitInput` のブロックでは止まります。
5. <Ui i18n="panel.blueprintReader.natives" en="Native props">ネイティブ props</Ui>：`delay`、`timeout`、`waitInput`、`isAsync`、`debug`、`waitForBlocks` を適用します。オフにすると、1 ステップずつ進みます。
6. <Ui i18n="panel.blueprintReader.speed" en="Reading speed, in characters per second">読み上げ速度（1秒あたりの文字数）</Ui>。
7. <Ui i18n="panel.blueprintReader.language" en="Language played, in the reader only">再生する言語（リーダー内のみ）</Ui>。
8. シーンの変数：条件ブロックとルーターが読み取る、ゲームの状態。
9. ダイアログボックス：顔、キャラクターの名前、セリフ。
10. ログ：通過したブロックごとに 1 行で、経過時間を示します。クリックすると、キャンバスのそのブロックに移動します。

</ShotLegend>

| 操作 | 動作 |
|---|---|
| 表示中にクリック | セリフ全体を一度に表示します |
| 表示し終えたセリフをクリック | 次のブロックへ進みます |
| 右クリック | 前の行に戻ります |

## 選択肢 {#choice}

<DocShot id="blueprint-reader/choice" alt="選択肢ブロックで止まったシーンリーダー：プレイヤーに示された 2 つの選択肢" />

<ShotLegend for="blueprint-reader/choice">

1. 再生中の言語で表示された選択肢。クリックすると、その出口に進みます。
2. もう 1 つの選択肢。
3. ログ内の、現在の選択肢ブロック。

</ShotLegend>

## 終了とボイス {#good-to-know}

- 出口が接続されていないブロックで、再生は止まります：<Ui i18n="panel.blueprintReader.hintEnd" en="No wired exit: the run stops here.">接続された出口がありません。ここで終了します。</Ui>
- 開始点のないシーンは再生できません。キャンバスで、ブロックを開始点に指定してください。
- ボイス付きのセリフは、そのテイクを再生します。テイクに[リップシンク](/ja/voice/lipsync)があれば、顔が動きます。テイクがない場合：<Ui i18n="panel.blueprintReader.voiceMissing" en="No voice in fr">fr の音声なし</Ui>。

## 関連ページ {#related}

<PageCards pages="scenes/blueprints scenes/graph-export voice/voices voice/lipsync" />
