---
title: "助手"
description: "向读取内置文档的 LLM 提问关于 LSDE 的问题：章节、项目上下文、模型。"
outline: [2, 3]
verified: "2.9.1"
---

# 助手

助手根据内置文档回答关于软件的问题。它永远不会修改项目。通过<Ui i18n="common.help" en="Help">帮助</Ui> → <Ui i18n="panel.assistant.title" en="Assistant">助手</Ui>打开。

## 首页 {#home}

<DocShot id="assistant/home" alt="助手窗口：建议、之前的对话、提问框" />

<ShotLegend for="assistant/home">

1. <Ui i18n="assistant.suggestionsTitle" en="Start here">从这里开始</Ui>：可直接发送的问题。
2. <Ui i18n="assistant.addChapterLabel" en="Chapters">章节</Ui>：为整个对话固定一个章节；<Ui i18n="assistant.addProjectContextLabel" en="Project">项目</Ui>：附带项目的上下文。
3. 负责回答的模型。单击可更换。
4. 将要发送的 token 估算。

</ShotLegend>

<kbd>Enter</kbd> 发送问题；<kbd>Shift</kbd> + <kbd>Enter</kbd> 换行。

## 对话 {#conversation}

<DocShot id="assistant/conversation" alt="一个问题及其回答，问题上方显示附带的章节" />

<ShotLegend for="assistant/conversation">

1. 附带的章节，根据问题中的词选出。
2. 回答。
3. 这次问答的 token 数。

</ShotLegend>

每个问题都会附带文档目录、最多三个章节以及已固定的章节。

## 项目上下文 {#project}

不单击<Ui i18n="assistant.addProjectContextLabel" en="Project">项目</Ui>，项目中的任何内容都不会被发送。

| 上下文 | 内容 |
|---|---|
| 名称 | 标题、语言、键树、卡片、字典和场景 |
| 说明 | 键的参考文本、键的字段、卡片的备注和指令 |

这些上下文会随对话中的每个问题再次发送。

## 模型 {#responder}

| 选项 | 作用 |
|---|---|
| <Ui i18n="assistant.responderAuto" en="Same as tasks">与任务相同</Ui> | 跟随文本所选定的提供商。这是默认选项。 |
| <Ui i18n="assistant.responderFreeOnly" en="Always the free service">始终使用免费服务</Ui> | 不产生任何计费调用，即使已配置密钥。 |
| 指定的提供商 | 问题发给此模型，任务则发给另一个模型。 |

使用免费服务时，不统计 token。参见[LLM 提供商](/zh/ai/llm-providers#fallback)。

## 解释消息 {#explain}

在[事件日志](/zh/settings/event-log)中，<Ui i18n="eventLog.explain" en="Ask the assistant what this message means">询问助手此消息的含义</Ui>会在助手中准备一个关于该消息的问题。没有您的操作，什么都不会发送。

## 相关页面 {#related}

<PageCards pages="settings/event-log ai/llm-providers ai/mcp resources/faq getting-started/workspace" />
