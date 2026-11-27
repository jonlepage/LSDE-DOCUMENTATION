---
title: "待处理更改"
description: "逐条或批量接受或拒绝 LLM、替换和 MCP 智能体的提议。"
outline: [2, 3]
verified: "2.9.1"
---

# 待处理更改

LLM 的回答、替换或 MCP 智能体的写入都不会直接写入：它会变成所在行上的一条提议，在得出结果之前保持锁定。

## 在行上 {#row}

<DocShot id="pending-changes/row" alt="日语行上的提议：原有文本、提议的文本、“拒绝”和“接受”按钮" />

<ShotLegend for="pending-changes/row">

1. <Ui i18n="common.refuse" en="Refuse">拒绝</Ui>：该行保留原有文本。
2. <Ui i18n="common.accept" en="Accept">接受</Ui>：提议的文本写入项目。

</ShotLegend>

左侧是原有文本；如果该行为空，则显示源语言的文本。右侧是逐词显示的提议。单击某处更改可将其排除，然后再接受其余部分。

## 窗口底部 {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="pending-changes/footer" alt="窗口底部的待处理更改计数器" />
</template>

<ShotLegend for="pending-changes/footer">

1. 按原样应用所有待处理的更改。
2. 确认后拒绝所有待处理的更改。
3. 已就绪的更改数和总数。

</ShotLegend>

</SideBySide>

- 批量应用会写入每条完整的提议，包括手动排除的更改。
- ✕ 会先取消未完成的任务：<Ui i18n="status.tasksCancelUnfinished" en="Cancel the 3 running or failed task(s)">取消 3 项进行中或失败的任务</Ui>。
- 再次单击 ✕ 会拒绝已返回的内容。
- 如果提议的原有文本在此期间发生了变化，批量应用不会写入该提议。
- [场景生成](/zh/scenes/sequence-generation)在画布中有自己的流程。

## 相关页面 {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/translate-with-llm ai/llm-tasks ai/mcp" />
