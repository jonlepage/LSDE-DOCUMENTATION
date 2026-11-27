---
title: "事件日志"
description: "本次会话的错误、警告和信息：计数器、筛选器、代码、消息的解释。"
outline: [2, 3]
verified: "2.9.1"
---

# 事件日志

日志保存在右下角显示过的每条消息，以及它的代码和详情。日志只在本次会话中存在，保留最近的 500 行。

## 计数器 {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="event-log/footer" alt="窗口底部的警告和错误计数器" />
</template>

<ShotLegend for="event-log/footer">

1. 警告：操作已执行，但有保留。
2. 错误：请求的操作没有执行。

</ShotLegend>

单击会打开日志并显示该类消息。清空日志或切换项目时，计数器归零。

</SideBySide>

## 日志 {#log}

<DocShot id="event-log/log" alt="日志窗口：按类型的筛选器、搜索、带代码的各行" />

<ShotLegend for="event-log/log">

1. 筛选器：<Ui i18n="common.errors" en="Errors">错误</Ui>、<Ui i18n="common.warnings" en="Warnings">警告</Ui>、<Ui i18n="common.information" en="Information">信息</Ui>。
2. <Ui i18n="eventLog.search" en="Search an event or a code">搜索事件或代码</Ui>。
3. <Ui i18n="eventLog.copyAll" en="Copy everything shown">复制所有显示的内容</Ui>、<Ui i18n="eventLog.clear" en="Clear the log">清空日志</Ui>。
4. 消息的代码。单击即可复制：联系支持人员时提供的就是它。

</ShotLegend>

展开一行可查看其详情，例如提供商的确切回答。重复的消息会累计在同一行上。

| 行上的按钮 | 作用 |
|---|---|
| <Ui i18n="eventLog.explain" en="Ask the assistant what this message means">询问助手此消息的含义</Ui> | 在[助手](/zh/ai/assistant#explain)中准备一个关于该消息的问题 |
| <Ui i18n="eventLog.copyEntry" en="Copy this line">复制此行</Ui> | 复制消息及其代码 |
| <Ui i18n="eventLog.reveal" en="Show in the file explorer">在文件资源管理器中显示</Ui> | 打开消息中提到的文件夹，例如导出之后 |

消息在屏幕上显示的时长在应用设置的<Ui i18n="appSettings.messages" en="On-screen messages">屏幕消息</Ui>中设置。

## 相关页面 {#related}

<PageCards pages="ai/assistant settings/app-settings ai/mcp translation/localization resources/faq" />
