---
title: "对话编辑器"
description: "用所有语言编写和翻译台词：块、令牌、装饰器、工具。"
outline: [2, 3]
verified: "2.9.1"
---

# 对话编辑器

编辑器为每个选中的键显示一个块，为每种语言显示一行。选中一个文件夹会打开其中的所有键。

## 面板 {#panel}

<DocShot id="dialog-editor/panel" alt="包含两个块的对话编辑器" />

<ShotLegend for="dialog-editor/panel">

1. 渲染级别：<Ui i18n="panel.dialogEditor.renderDecorated" en="Full rendering">完整渲染，点击以显示可读的令牌</Ui>、<Ui i18n="panel.dialogEditor.renderTokens" en="Readable tokens, coloured decorators">可读令牌、彩色装饰器，点击以显示纯文本</Ui>、<Ui i18n="panel.dialogEditor.renderPlain" en="Plain text, no decoration">纯文本，无装饰，点击以返回完整渲染</Ui>。
2. 上下文筛选器，只显示某一组的变体。参见[上下文](/zh/writing/contexts)。
3. 显示的语言。单击可显示或隐藏一种语言；右键单击则只显示该语言。
4. 一个块：一个键及其各语言。

</ShotLegend>

## 块 {#block}

<DocShot id="dialog-editor/block" alt="一个键的块及其工具" />

<ShotLegend for="dialog-editor/block">

1. <Ui i18n="panel.dialogEditor.selectKey" en="Work on this key">处理此键</Ui>：在树中选中这个键。
2. 文本的[历史记录](/zh/writing/text-history)。
3. <Ui i18n="panel.dialogEditor.openMirror" en="Open this block in the block mirror">在镜像块中打开此块</Ui>：该块单独显示在自己的窗口中。
4. <Ui i18n="panel.dialogEditor.padlock" en="Keep this block on screen">将此块固定在屏幕上</Ui>：选择改变时，该块仍保持显示。
5. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">将此文本的摘要写入键的属性</Ui>。参见[摘要](/zh/writing/key-summary)。
6. <Ui i18n="panel.dialogEditor.tasks" en="AI tasks on this key">针对此键的 AI 任务</Ui>。参见[LLM 任务](/zh/ai/llm-tasks)。
7. 添加在键上的一条[备注](/zh/writing/notes)。
8. 语言代码。其工具提示显示最后一次修改的日期。
9. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">将此翻译标记为已审核</Ui>：该行变为只读。参见[审核](/zh/translation/translation-status)。

</ShotLegend>

## 令牌和装饰器 {#tokens}

| 元素 | 作用 |
|---|---|
| 令牌 | 台词中的可变部分，例如 `{{count}}`。修改句子时它不会被破坏。 |
| 装饰器 | 项目专用的样式，例如引擎的标签，在[项目设置](/zh/settings/project-settings)中定义。 |

<Ui i18n="panel.dialogEditor.renderPlain">纯文本，无装饰，点击以返回完整渲染</Ui>显示游戏将收到的确切文本。

## 在文本中右键单击 {#text-menu}

<SideBySide media="right" width="320px">
<template #media>
<DocShot id="dialog-editor/text-menu" alt="在文本中右键单击时的菜单" />
</template>

<ShotLegend for="dialog-editor/text-menu">

1. 在键上<Ui i18n="panel.notes.addNote" en="Add a note">添加备注</Ui>，并引用选中的段落。
2. <Ui i18n="common.aiTasks" en="AI tasks">AI 任务</Ui>：翻译、校正或改写文本。参见[LLM 任务](/zh/ai/llm-tasks)。

</ShotLegend>
</SideBySide>

## 修改前后 {#diff}

提议（LLM 任务、MCP 智能体、替换）在其所在行上逐词显示。可以接受或拒绝其中一段，也可以接受或拒绝整行。参见[待处理更改](/zh/translation/pending-changes)。

## 相关页面 {#related}

<PageCards pages="writing/keys-tree writing/properties writing/notes translation/translation-status translation/pending-changes ai/llm-tasks" />
