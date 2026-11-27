---
title: "LLM 翻译"
description: "用 LLM 翻译一个键、一个文件夹或一段文本，然后审阅每条提议。"
outline: [2, 3]
verified: "2.9.1"
---

# LLM 翻译

<Ui i18n="task.translate" en="Translate">翻译</Ui>根据参考语言写出每种语言。单击<Ui i18n="common.accept" en="Accept">接受</Ui>之前，任何内容都不会进入项目。

## 翻译一个键 {#key}

<SideBySide media="right" width="340px">
<template #media>
<DocShot id="translate-with-llm/menu" alt="从编辑器中块的标题打开的任务菜单" />
</template>

<ShotLegend for="translate-with-llm/menu">

1. 块标题中的火花图标，鼠标悬停时可见。
2. <Ui i18n="task.translate" en="Translate">翻译</Ui>。其他任务见[LLM 任务](/zh/ai/llm-tasks)。

</ShotLegend>

该菜单针对整个键的所有语言。

</SideBySide>

## 确认 {#confirm}

<DocShot id="translate-with-llm/confirm" alt="“确认任务”窗口：四行，每种语言一行，只有一行被勾选" />

<ShotLegend for="translate-with-llm/confirm">

1. 被排除的行：参考语言（箭头）和已有译文的语言（对勾）。
2. 勾选的每一行作为一个请求发送。被排除的行可以手动勾选。
3. <Ui i18n="modal.confirmTask.note" en="Instruction for this run (optional)">本批次的指令（可选）</Ui>：附加到任务本身的指令之后。
4. <Ui i18n="modal.confirmTask.grouped" en="Grouped sending">分组发送</Ui>：每个请求最多 20 个键，每个键各有自己的提议。
5. <Ui i18n="modal.confirmTask.run" en="Run 1 task(s)">运行 1 个任务</Ui>：按钮上显示将要发送的任务数。

</ShotLegend>

## 翻译文件夹或场景 {#folder}

右键单击一个文件夹 → <Ui i18n="keyMenu.batchTasks" en="Batch tasks">批量任务</Ui>。场景的翻译方式相同，通过其在 `__blueprints__` 下的文件夹进行。

<DocShot id="translate-with-llm/batch" alt="批量翻译的确认窗口，筛选规则已展开" />

<ShotLegend for="translate-with-llm/batch">

1. 排除行的规则，按任务预先勾选。
2. <Ui i18n="modal.confirmTask.maxDepth" en="Maximum nesting level">最大嵌套层级</Ui>：`0` 表示包含整个子树。
3. <Ui i18n="modal.confirmTask.ignorePattern" en="Exclusion pattern">排除模式</Ui>：排除匹配的路径。`|` 分隔多个模式；`*` 使其按正则表达式解析。
4. 已勾选的行数和总行数。

</ShotLegend>

| 选项 | 作用 |
|---|---|
| <Ui i18n="modal.confirmTask.rule.skipKeysHiddenByTreeFilter" en="Skip keys hidden by the tree">跳过被树隐藏的键</Ui> | 只发送树中显示的键。配合<Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">过时的翻译</Ui>筛选器时，只会重新翻译这些键。 |
| <Ui i18n="modal.confirmTask.applyToAllTasks" en="Apply these rules to every task">将这些规则应用于所有任务</Ui> | 当前的规则适用于所有任务。 |
| <Ui i18n="modal.confirmTask.restoreDefaults" en="Factory settings">出厂设置</Ui> | 恢复该任务的默认规则。 |

## 翻译一段文本 {#range}

在某一行中选中一段文字，然后右键单击 → <Ui i18n="common.aiTasks" en="AI tasks">AI 任务</Ui>。只发送这段文字，只针对这种语言，回答会放回原处（<Ui i18n="modal.confirmTask.range" en="Range 9 to 34">范围：9 到 34</Ui>）。

## 队列 {#queue}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="translate-with-llm/running" alt="键树：正在翻译的键及其文件夹以黄色标记" />
</template>

<ShotLegend for="translate-with-llm/running">

1. 正在处理的键，在得出结果之前保持锁定。
2. 其所在的文件夹带有相同的标记，折叠时也是如此。

</ShotLegend>

</SideBySide>

任务按顺序逐个发送。参见[待处理更改](/zh/translation/pending-changes)。

## 提议 {#compare}

<DocShot id="translate-with-llm/compare" alt="日语行：左侧为英语原文，右侧为提议的翻译" />

<ShotLegend for="translate-with-llm/compare">

1. 原文。其箭头可回溯到之前的提议。
2. 提议，标出添加和删除的词。
3. 一条指令，然后<Ui i18n="panel.dialogEditor.taskRetry" en="Retry">重新运行</Ui>：同一任务带着这条补充说明重新发送。
4. 请求的耗时和 token 数：输入、输出、缓存、合计。
5. <Ui i18n="common.refuse" en="Refuse">拒绝</Ui>、<Ui i18n="common.accept" en="Accept">接受</Ui>。

</ShotLegend>

单击某处更改可将其排除，然后再接受其余部分。

## 细节 {#good-to-know}

- 在[LLM 提供商](/zh/ai/llm-providers)中选择提供商。没有 API 密钥时，默认 LLM 在网页窗口中回答。
- 已返回的提议在关闭项目后仍会保留。
- <Ui i18n="modal.confirmTask.rule.skipApprovedOutput" en="Skip approved translations">跳过已审核的翻译</Ui>会排除已审核的翻译。
- 应用设置中的<Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">隐藏 AI</Ui>会移除这些菜单。

## 相关页面 {#related}

<PageCards pages="translation/pending-changes ai/llm-tasks ai/llm-providers translation/translation-status writing/keys-tree" />
