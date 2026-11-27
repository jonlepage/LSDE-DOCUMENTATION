---
title: "LLM 任务"
description: "内置任务、系统消息、项目的自定义任务以及附带的上下文。"
outline: [2, 3]
verified: "2.9.1"
---

# LLM 任务

任务是随一段游戏文本一起发送给 LLM 的指令；回答以提议的形式返回。屏幕上显示的文本就是实际发送的文本。

## 内置任务 {#built-in}

| 任务 | 作用 |
|---|---|
| <Ui i18n="task.translate" en="Translate">翻译</Ui> | 根据参考语言写出该行的语言 |
| <Ui i18n="task.correct" en="Correct">校正</Ui> | 修正拼写、语法和标点 |
| <Ui i18n="task.rewrite" en="Rewrite">改写</Ui> | 保留含义，改变措辞 |
| <Ui i18n="task.lengthen" en="Lengthen">加长</Ui> · <Ui i18n="task.shorten" en="Shorten">缩短</Ui> | 按选定的比例扩展或压缩文本 |
| <Ui i18n="task.continue" en="Continue">续写</Ui> | 接着现有文本继续写下去 |
| <Ui i18n="task.fill" en="Fill in">填写</Ui> | 写出键的路径所指的文本 |
| <Ui i18n="task.compose" en="Compose">撰写</Ui> | 根据项目中已有的内容写出文本 |
| <Ui i18n="task.annotate" en="Annotate">注释</Ui> | 为没有备注的台词写备注 |

有两个任务有自己的按钮：[摘要](/zh/writing/key-summary)和<Ui i18n="task.improveSpeech" en="Improve for TTS">为 TTS 优化</Ui>（[配音](/zh/voice/voices)）。

## 设置 {#settings}

<Ui i18n="panel.appSettings.title" en="App settings">应用设置</Ui> → <Ui i18n="common.aiTasks" en="AI tasks">AI 任务</Ui>。这些设置适用于所有项目。

<DocShot id="llm-tasks/built-in" alt="“AI 任务”界面：系统消息、任务列表、展开的“翻译”指令" />

<ShotLegend for="llm-tasks/built-in">

1. <Ui i18n="panel.appSettings.rulesTitle" en="System message">系统消息</Ui>：随每个任务发送的规则。
2. 任务的指令，可以修改，并显示其词数和 token 数。
3. <Ui i18n="panel.appSettings.taskCopyRequest" en="Copy request">复制请求</Ui>：复制完整的调用内容，包括系统消息。
4. <Ui i18n="common.reset" en="Reset">重置</Ui>：恢复内置的指令。三角形标出已修改的指令。
5. <Ui i18n="panel.appSettings.taskEnabled" en="Offer this task">提供此任务</Ui>：取消勾选后，该任务从菜单中移除。

</ShotLegend>

内置指令使用法语编写；模型以该行的语言回答。

## 自定义任务 {#custom}

<Ui i18n="panel.projectSettings.title" en="Project settings">项目设置</Ui> → <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">自定义任务</Ui> → <Ui i18n="common.aiTask" en="AI task">AI 任务</Ui>。自定义任务保存在 `.lsde` 中。

<DocShot id="llm-tasks/custom" alt="一个自定义任务：名称、说明、带令牌的指令、附带的上下文" />

<ShotLegend for="llm-tasks/custom">

1. 菜单中显示的名称，以及启用该任务的复选框。
2. <Ui i18n="panel.projectSettings.customTaskRowNote" en="What it does">它做什么</Ui>：任务在菜单中的工具提示。
3. <Ui i18n="panel.projectSettings.customTaskRowInstruction" en="Instruction">指令</Ui>，以及其令牌：`$key`、`$speaker`、`$sourceLang`、`$targetLang`、`$project`、`$note`。
4. <Ui i18n="panel.projectSettings.customTaskRowContext" en="Attached context">附带的上下文</Ui>：随文本一起发送的内容，以及 token 估算。

</ShotLegend>

| 上下文 | 分量 |
|---|---|
| <Ui i18n="customTask.contextKeyPath" en="The key path">键的路径</Ui>、<Ui i18n="customTask.contextMarkers" en="The text markers">文本中的标记</Ui> | 轻 |
| <Ui i18n="customTask.contextKeyProperties" en="The key properties">键的属性</Ui>、<Ui i18n="customTask.contextSpeakerCard" en="The speaker's card">说话者的卡片</Ui>、<Ui i18n="customTask.contextKeySummary" en="The key summary">键的摘要</Ui> | 中 |
| <Ui i18n="customTask.contextOtherLocales" en="The other languages">其他语言</Ui>、<Ui i18n="customTask.contextSiblingTexts" en="The neighbouring texts">相邻的文本</Ui> | 重 |
| <Ui i18n="customTask.contextProjectKeyPaths" en="The project key paths">项目的键路径</Ui>、<Ui i18n="customTask.contextAllCards" en="Every card">全部卡片</Ui> | 很重 |

- 项目无法提供的上下文（没有角色、没有摘要）会被省略。
- 没有名称或没有指令的任务不会出现在任何菜单中；其卡片上会显示一个三角形来提示。

## 相关页面 {#related}

<PageCards pages="translation/translate-with-llm translation/pending-changes ai/llm-providers writing/key-summary voice/voices" />
