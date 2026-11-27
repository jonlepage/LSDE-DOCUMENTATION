---
title: "摘要"
description: "文本或场景的简短版本，由当前的 LLM 撰写，文本改变后标记为过时。"
outline: [2, 3]
verified: "2.9.1"
---

# 摘要

摘要是长文本的简短版本，保存在<Ui i18n="metaField.summary" en="Summary">摘要</Ui>属性中。当前的 LLM 一键即可写出摘要，不经过待处理的更改；摘要也可以手动修改。

## 在编辑器中 {#editor}

<DocShot id="key-summary/editor" alt="编辑器中的块，标题下方显示其摘要" />

<ShotLegend for="key-summary/editor">

1. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">将此文本的摘要写入键的属性</Ui>，之后变为<Ui i18n="panel.dialogEditor.summaryRedo" en="Redo the summary">重新生成摘要</Ui>。
2. 摘要，位于块的标题下方。

</ShotLegend>

文本少于 30 个字符或没有可用的 LLM 时，不显示此按钮。

| 按钮 | 状态 |
|---|---|
| 动态条纹 | 正在生成摘要。 |
| 暗淡 | 摘要与当前文本一致。 |
| 琥珀色，三角形 | 生成摘要之后文本发生了变化。单击可重新生成。 |
| 红色 | 上一次请求失败；没有写入任何内容。 |

## 文件夹 {#folder}

<DocShot id="key-summary/folder" alt="“属性”面板中处于编辑状态的文件夹“摘要”字段" />

<ShotLegend for="key-summary/folder">

1. <Ui i18n="panel.properties.summaryRun" en="Summarise">用当前模型生成摘要</Ui>：为键或文件夹生成摘要。
2. <Ui i18n="panel.properties.summaryClear" en="Clear the summary">清除摘要</Ui>。

</ShotLegend>

对于文件夹，LLM 会按树的顺序收到其所有下级的文本。用这种方式可以得到一个场景的摘要。

## 规则 {#source}

- 只有主语言的文本会发送给 LLM。
- 摘要最多为原文词数的 30%，至少 8 个词。
- 空的回答或与原文相同的回答会被拒绝。
- 只有文本的含义改变时，摘要才会过时：大小写、标点和空格不计。
- 手动编写或由 MCP 智能体编写的摘要被视为最新。
- [自定义任务](/zh/ai/llm-tasks)可以把摘要作为上下文接收。
- 可以在应用设置中隐藏摘要栏：<Ui i18n="appSettings.summariesInBlocks" en="Summaries under block headers">块标题下的摘要</Ui>。

## 相关页面 {#related}

<PageCards pages="writing/properties writing/dialog-editor ai/llm-providers ai/llm-tasks settings/app-settings" />
