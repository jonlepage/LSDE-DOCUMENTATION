---
title: "LLM 提供商"
description: "API 密钥、模型、文本和配音所用的提供商、没有密钥时的默认 LLM。"
outline: [2, 3]
verified: "2.9.1"
---

# LLM 提供商

您的 API 密钥适用于所有项目。它们在<Ui i18n="panel.appSettings.title" en="App settings">应用设置</Ui> → <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">AI 提供商</Ui>中设置。

| 用途 | 提供商 |
|---|---|
| 文本 | OpenAI、Anthropic、Google Gemini、Mistral AI、DeepSeek、Ollama |
| 配音 | ElevenLabs、任何兼容 OpenAI 的服务器 |

密钥加密保存在 Windows 的凭据存储中，不在项目内，保存之后不会再显示。

## 提供商 {#providers}

<DocShot id="llm-providers/providers" alt="“AI 提供商”界面：文本和配音提供商的列表，以及每种用途选定的提供商" />

<ShotLegend for="llm-providers/providers">

1. 文本提供商。<Ui i18n="common.byDefault" en="Default">默认</Ui>标出负责回答的提供商。
2. 配音提供商。
3. 文本的<Ui i18n="panel.appSettings.activeTitle" en="Active provider">当前提供商</Ui>：它负责回答任务和助手的请求。下方的一行说明还缺少什么。
4. 配音选定的提供商。

</ShotLegend>

## 提供商卡片 {#card}

<DocShot id="llm-providers/card" alt="展开的 OpenAI 卡片：API 密钥、密钥轮换、模型、用量" />

<ShotLegend for="llm-providers/card">

1. <Ui i18n="panel.appSettings.keysTitle" en="API keys">API 密钥</Ui>：粘贴密钥后按 <kbd>Enter</kbd>。一张卡片可以保存多个密钥。
2. <Ui i18n="panel.appSettings.rotationEnable" en="Switch to the next key on error">出错时切换到下一个密钥</Ui>，以及<Ui i18n="panel.appSettings.rotationCycles" en="Maximum passes">最大轮数</Ui>和<Ui i18n="panel.appSettings.rotationDelay" en="Wait between passes">两轮之间的等待时间</Ui>。
3. <Ui i18n="panel.appSettings.model" en="Model">模型</Ui>：密钥验证通过后，列表由提供商返回。心形图标可将模型设为收藏。
4. <Ui i18n="panel.appSettings.checkUsage" en="Check my usage">查看我的用量</Ui>：打开提供商的用量页面。

</ShotLegend>

- Ollama 和兼容的语音服务器需要填写地址；密钥可选。
- LSDE 不统计任何费用：用量请在提供商处查看。

## 窗口底部 {#footer}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="llm-providers/footer" alt="窗口底部的提供商徽章" />
</template>

<ShotLegend for="llm-providers/footer">

1. 文本提供商的徽章。
2. 配音提供商的徽章。

</ShotLegend>

</SideBySide>

| 操作 | 作用 |
|---|---|
| 单击 | 选定或取消该提供商。没有密钥时，打开其设置。 |
| 右键单击 | 列出收藏的模型。 |

标题栏中的<Ui i18n="menu.llm" en="LLM">LLM</Ui>菜单具有相同的功能。

## 默认 LLM {#fallback}

没有可用的文本密钥时，LSDE 会在软件的一个窗口中，把请求交给某个聊天服务的免费版本。

<DocShot id="llm-providers/fallback" alt="默认 LLM 区块：服务、窗口、“打开”和“测试后备”按钮" />

<ShotLegend for="llm-providers/fallback">

1. <Ui i18n="panel.appSettings.fallbackService" en="Service">服务</Ui>：ChatGPT、Google Gemini、Mistral Le Chat、DeepSeek。
2. <Ui i18n="panel.appSettings.fallbackVisibleHint" en="Show the window while it works">工作期间显示窗口</Ui>、<Ui i18n="panel.appSettings.fallbackFreshHint" en="Start each request in a fresh conversation">每次请求都从新对话开始</Ui>。
3. <Ui i18n="panel.appSettings.fallbackOpen" en="Open">打开</Ui>该窗口以登录；<Ui i18n="common.reset" en="Reset">重置</Ui>会清除其会话。
4. <Ui i18n="panel.appSettings.fallbackTest" en="Test the fallback">测试后备</Ui>：与该服务完成一次完整的往返。

</ShotLegend>

免费版本保留其提供商的限制，其中包括每小时配额。

<Ui i18n="panel.appSettings.sectionGeneral" en="General">常规</Ui>部分中的<Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">隐藏 AI</Ui>会移除所有通往 LLM 的入口。

## 相关页面 {#related}

<PageCards pages="translation/translate-with-llm ai/llm-tasks ai/assistant voice/voices ai/mcp" />
