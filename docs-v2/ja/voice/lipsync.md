---
title: "リップシンク"
description: "テイクの各音のタイミング、音節ごとの修正、ゲームの口形、.lipsync.json ファイル。"
outline: [2, 3]
verified: "2.10.0"
---

# リップシンク

LSDE は、採用したテイクの各音のタイミングを計算します。ゲームは、出力されたファイルをもとに口を動かします。既定では、計算は端末上で行われ、費用はかかりません。

## パネル {#panel}

<DocShot id="lipsync/panel" alt="リップシンクパネル：テイク、エンジン、アニメーションする顔、タイムライン、再生" />

<ShotLegend for="lipsync/panel">

1. <Ui i18n="lipsync.take" en="Take">テイク</Ui>：分析する採用済みのテイク。キャラクター、言語、パートごとに選びます。
2. 音を時間軸に配置する<Ui i18n="lipsync.calibration.engine" en="Engine">エンジン</Ui>。<Ui i18n="lipsync.engineName.auto" en="Automatic (recommended)">自動(推奨)</Ui>は、使える中で最適なものを選びます。
3. 再生中にアニメーションする、顔とテキスト。
4. タイムライン：音量、単語、音節、口形、呼吸。ホイールでズームします。
5. 再生、<Ui i18n="lipsync.repeat" en="Loop">ループ</Ui>、再生速度（ファイルには影響しません）、音量。

</ShotLegend>

| エンジン | タイミングの出どころ |
|---|---|
| <Ui i18n="lipsync.engineName.provider" en="ElevenLabs — included">ElevenLabs — 同梱</Ui> | ElevenLabs がテイクと一緒に返します。追加の費用はかかりません |
| <Ui i18n="lipsync.engineName.alignment" en="ElevenLabs — standalone">ElevenLabs — 汎用</Ui> | インポートした音声用の、有料のアライメント。自動では使われません |
| <Ui i18n="lipsync.engineName.nativeGuided" en="Local, using the text">ローカル計算、テキストあり</Ui> | テキストを手がかりにする、LSDE のエンジン |
| <Ui i18n="lipsync.engineName.nativeFree" en="Local, without the text">ローカル計算、テキストなし</Ui> | 信号のみ：精度は下がりますが、どの言語にも使えます |

## 修正 {#corrections}

<DocShot id="lipsync/syllables" alt="音節の一覧：選択した音節と、その修正操作" />

<ShotLegend for="lipsync/syllables">

1. 音節：順番、テキスト、タイミング、口の開き。クリックすると選択され、再生位置がそこに移ります。
2. ずらす操作：20 ms、またはその音節以降をまとめて 100 ms。最後のボタンで、修正を取り消します。
3. エンジンの口形が正しくない場合に指定する、口形。

</ShotLegend>

修正はテキストに結び付くため、エンジンを変えても残ります。<Ui i18n="lipsync.correct.clearAll" en="Undo all">すべて取り消す</Ui>で、テイクのすべての修正を取り除きます。

## キャリブレーション {#calibration}

キャリブレーションは、表示中のセリフに対する設定です。キャラクターの既定値は、プロジェクト設定で、その声の横で設定します。

| 設定 | 効果 |
|---|---|
| <Ui i18n="lipsync.calibration.blend" en="Responsiveness">応答性</Ui> | ある口形から次の口形へ移る時間 |
| <Ui i18n="lipsync.calibration.amplitude" en="Amplitude">振幅</Ui> | 音量に応じた口の開き |
| <Ui i18n="lipsync.calibration.closeGap" en="Close after">閉じるまで</Ui> | 口を閉じるまでの無音の長さ |
| <Ui i18n="lipsync.calibration.offset" en="Offset">オフセット</Ui> | トラック全体を、時間方向にずらします |
| <Ui i18n="lipsync.calibration.detectHeld" en="Detect held sounds">伸ばした音を検出</Ui> | 異常に長い母音を見つけます |

細かな設定は、<Ui i18n="lipsync.calibration.placementGroup" en="Placement">配置</Ui>と<Ui i18n="lipsync.calibration.blinkGroup" en="Gaze">視線</Ui>の下に展開されます。

## ゲームの口形 {#mouths}

<Ui i18n="panel.projectSettings.title" en="Project settings">プロジェクト設定</Ui> → <Ui i18n="feature.voices" en="Voices">ボイス</Ui> → <Ui i18n="panel.projectSettings.sectionMouths" en="Mouths">口形</Ui>。

<DocShot id="lipsync/mouths" alt="「口形」セクション：辞書、テーマ、シートのエクスポートとインポート、口形のグリッド" />

<ShotLegend for="lipsync/mouths">

1. <Ui i18n="common.dictionary" en="Dictionary">辞書</Ui>：どの口形があり、それぞれがどの音に対応するか。
2. <Ui i18n="common.theme" en="Theme">テーマ</Ui>、線の太さ、色：プレビューの描画です。出力されるファイルには影響しません。
3. シートの<Ui i18n="mouths.exportSheet" en="Export">エクスポート</Ui>と<Ui i18n="common.import" en="Import">インポート</Ui>：描画ソフトで描き直してから、インポートし直します。
4. 口形：チェックボックスで残すか外すかを決め、その下に対応する音が並びます。外した口形の音は、別の口形に割り当てられます。

</ShotLegend>

| 辞書 | 用途 |
|---|---|
| <Ui i18n="mouths.dictionaryName.prestonBlair9" en="Preston Blair · 9 shapes (2D cartoon)">Preston Blair · 9形状(2Dアニメ)</Ui> | 2D アニメーション。既定です |
| <Ui i18n="mouths.dictionaryName.ovr15" en="Meta OVRLipSync · 15 visemes (3D rigs)">Meta OVRLipSync · 15ビゼム(3Dリグ)</Ui> | Unity と Unreal の 3D キャラクター |
| <Ui i18n="mouths.dictionaryName.azure22" en="Azure · 22 visemes (phonetic reference)">Azure · 22ビゼム(音声学リファレンス)</Ui> | 最も細かい辞書 |

## 出力されるファイル {#export}

計算したトラックはプロジェクトに保存されるため、プロジェクトを開き直しても再計算されません。エンジンの新しいバージョンでは、求めに応じて 1 回だけ再計算します。

音声のエクスポート時に、計算済みの各テイクの音声ファイルの横に、`<name>.lipsync.json` が書き出されます。このファイルには、タイミング、テキスト、3 つの規格での口形が含まれます。[ボイス](/ja/voice/voices#export)を参照してください。

## 関連ページ {#related}

<PageCards pages="voice/voices scenes/blueprint-reader scenes/graph-export integration/unity integration/runtime" />
