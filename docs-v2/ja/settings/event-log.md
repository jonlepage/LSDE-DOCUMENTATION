---
title: "イベントログ"
description: "セッション中のエラー、警告、情報：カウンター、フィルター、コード、メッセージの説明。"
outline: [2, 3]
verified: "2.9.1"
---

# イベントログ

イベントログは、右下に表示された各メッセージを、コードと詳細とともに保持します。ログはセッションの間だけ残り、最新の 500 行を保持します。

## カウンター {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="event-log/footer" alt="フッターにある、警告とエラーのカウンター" />
</template>

<ShotLegend for="event-log/footer">

1. 警告：操作は実行されましたが、注意点があります。
2. エラー：求めた操作は実行されませんでした。

</ShotLegend>

クリックすると、その種類に絞ってログが開きます。ログを消去するか、プロジェクトを切り替えると、カウンターは 0 に戻ります。

</SideBySide>

## ログ {#log}

<DocShot id="event-log/log" alt="ログのウィンドウ：種類ごとのフィルター、検索、コード付きの行" />

<ShotLegend for="event-log/log">

1. フィルター：<Ui i18n="common.errors" en="Errors">エラー</Ui>、<Ui i18n="common.warnings" en="Warnings">警告</Ui>、<Ui i18n="common.information" en="Information">情報</Ui>。
2. <Ui i18n="eventLog.search" en="Search an event or a code">イベントまたはコードを検索</Ui>。
3. <Ui i18n="eventLog.copyAll" en="Copy everything shown">表示中のすべてをコピー</Ui>、<Ui i18n="eventLog.clear" en="Clear the log">ログを消去</Ui>。
4. メッセージのコード。クリックするとコピーします。サポートに伝えるのは、このコードです。

</ShotLegend>

行を展開すると、プロバイダーの応答そのものなど、詳細が表示されます。繰り返されたメッセージは、1 行にまとめて数えられます。

| 行のボタン | 動作 |
|---|---|
| <Ui i18n="eventLog.explain" en="Ask the assistant what this message means">このメッセージの意味をアシスタントに尋ねる</Ui> | [アシスタント](/ja/ai/assistant#explain)に、このメッセージについての質問を用意します |
| <Ui i18n="eventLog.copyEntry" en="Copy this line">この行をコピー</Ui> | メッセージとコードをコピーします |
| <Ui i18n="eventLog.reveal" en="Show in the file explorer">エクスプローラーで表示</Ui> | メッセージに書かれたフォルダーを開きます（エクスポートのあとなど） |

メッセージの表示時間は、グローバル設定の<Ui i18n="appSettings.messages" en="On-screen messages">画面上のメッセージ</Ui>で設定します。

## 関連ページ {#related}

<PageCards pages="ai/assistant settings/app-settings ai/mcp translation/localization resources/faq" />
