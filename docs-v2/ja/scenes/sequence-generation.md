---
title: "シーン生成"
description: "LLM または MCP エージェントが書くシーケンスのリクエスト。採用する前に差分モードで確認します。"
outline: [2, 3]
verified: "2.9.1"
---

# シーン生成

LLM または MCP エージェントがブロックを提案し、シーンは差分モードに切り替わります。<Ui i18n="common.accept" en="Accept">採用</Ui>をクリックしない限り、何も残りません。

キャンバスの操作の列にある<Ui i18n="panel.blueprints.actionAi" en="Generate with AI">AIで生成</Ui>で、リクエストを開きます。使われるモデルはテキスト用の既定の LLM で、LLM がない場合はリクエストが MCP エージェントを待ちます。セッション中、シーンはロックされたままです。

## リクエスト {#window}

<DocShot id="sequence-generation/window" alt="「シーケンスを生成」ウィンドウ：範囲、指示、結末、ガードレール、設定" />

<ShotLegend for="sequence-generation/window">

1. 範囲：<Ui i18n="sequence.window.scopeExtendTitle" en="Extend">延長</Ui>、<Ui i18n="sequence.window.scopeRewriteTitle" en="Rewrite the texts">テキストを書き直す</Ui>、すべてのブロックの削除を提案する<Ui i18n="sequence.window.scopeReplaceTitle" en="Replace everything">すべて置換</Ui>。
2. <Ui i18n="sequence.window.directive" en="Directive">指示</Ui>：シーケンスで描く内容。<kbd>↑</kbd> で以前の指示を呼び出します。
3. <Ui i18n="sequence.window.issues" en="Outcomes">結末</Ui>と<Ui i18n="sequence.window.guardrails" en="Guardrails">ガードレール</Ui>：シーンが到達すべきことと、テキストが決して明かしてはならないこと。
4. <Ui i18n="sequence.window.sectionPath" en="Path">経路</Ui>：<Ui i18n="sequence.window.anchor" en="Starting block">開始ブロック</Ui>、<Ui i18n="sequence.window.blocksRange" en="Blocks">ブロック</Ui>、<Ui i18n="sequence.window.wordsRange" en="Words per line">1 行あたりの語数</Ui>。上限を `0` にすると、制限はありません。
5. トーン。クリックするとトーンが追加され、続けてクリックすると強さが 3 段階で上がります。右クリックで取り除きます。
6. 提案に使える<Ui i18n="sequence.window.kinds" en="Allowed blocks">許可ブロック</Ui>。
7. <Ui i18n="sequence.window.shuffle" en="Random">ランダム</Ui>で設定をランダムに選び、<Ui i18n="common.clear" en="Clear">クリア</Ui>で元に戻し、<Ui i18n="sequence.window.generate" en="Generate">生成</Ui>でセッションを開始します。

</ShotLegend>

<Ui i18n="sequence.window.sectionContext" en="Context">コンテキスト</Ui>セクションでは、<Ui i18n="sequence.window.cast" en="Cast">キャスト</Ui>、<Ui i18n="sequence.window.cited" en="Mentioned only">言及のみ</Ui>のキャラクター、<Ui i18n="sequence.window.variables" en="Game data">ゲームデータ</Ui>を設定します。

## 差分モード {#diff}

<DocShot id="sequence-generation/diff" alt="差分モードのシーン：緑の枠で囲まれた追加ブロック、薄く表示されたほかのブロック、生成の HUD" />

<ShotLegend for="sequence-generation/diff">

1. HUD：経過時間、パスの回数、追加・変更・削除されたブロックの数。
2. <Ui i18n="sequence.hud.retry" en="Retry">やり直す</Ui>：コメントを付けると、現在のシーンから提案がやり直されます。
3. <Ui i18n="common.refuse" en="Refuse">拒否</Ui>：シーンが、以前の状態にそのまま戻ります。
4. <Ui i18n="common.accept" en="Accept">採用</Ui>：提案がシーンになります。元に戻す操作は 1 回で済みます。

</ShotLegend>

| 枠 | 状態 |
|---|---|
| 緑 | 追加されたブロック |
| 黄 | 変更されたブロック：テキスト、キャスト、プロパティ、選択肢、ケース |
| 赤（半透明） | 削除されたブロック |
| 薄い表示 | 変更のないブロック |

提案されたブロックは移動できますが、編集はできません。やり直す前に、ダブルクリックで作り直すブロックに印を付けます。

## 失敗 {#failed}

HUD に理由が表示され、続いて<Ui i18n="sequence.hud.resume" en="Resume">再開</Ui>、<Ui i18n="sequence.hud.acceptPartial" en="Accept what is there">現状を採用</Ui>、<Ui i18n="common.refuse" en="Refuse">拒否</Ui>が表示されます。<Ui i18n="sequence.hud.transcript" en="See what was sent to the model">モデルに送信された内容を見る</Ui>で、送信されたリクエストをそのまま確認できます。

## MCP エージェント {#agent}

MCP エージェントは LLM の役割を担い、リクエストを読んでブロックを複数のパスで送ります。待っている間、HUD には<Ui i18n="sequence.hud.waitingForAgent" en="Waiting for your agent">エージェントの応答待ち</Ui>と表示されます。エージェントが自分でセッションを開始することもできます（[MCP](/ja/ai/mcp)）。

## 関連ページ {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader ai/llm-providers ai/mcp writing/variables" />
