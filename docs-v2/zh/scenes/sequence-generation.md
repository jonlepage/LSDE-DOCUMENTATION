---
title: "场景生成"
description: "由 LLM 或 MCP 智能体编写的序列请求，在接受之前以差异模式审阅。"
outline: [2, 3]
verified: "2.9.1"
---

# 场景生成

LLM 或 MCP 智能体提议一些块，场景随即进入差异模式。不单击<Ui i18n="common.accept" en="Accept">接受</Ui>，任何内容都不会保留。

画布操作栏中的<Ui i18n="panel.blueprints.actionAi" en="Generate with AI">用 AI 生成</Ui>会打开请求窗口。使用的模型是文本的默认 LLM；没有 LLM 时，请求会等待 MCP 智能体。会话期间场景保持锁定。

## 请求 {#window}

<DocShot id="sequence-generation/window" alt="“生成序列”窗口：范围、指令、结局、护栏和设置" />

<ShotLegend for="sequence-generation/window">

1. 范围：<Ui i18n="sequence.window.scopeExtendTitle" en="Extend">延续</Ui>、<Ui i18n="sequence.window.scopeRewriteTitle" en="Rewrite the texts">重写文本</Ui>、<Ui i18n="sequence.window.scopeReplaceTitle" en="Replace everything">全部替换</Ui>，最后一项会提议删除所有块。
2. <Ui i18n="sequence.window.directive" en="Directive">指令</Ui>：这段序列要讲述的内容。<kbd>↑</kbd> 调出之前的指令。
3. <Ui i18n="sequence.window.issues" en="Outcomes">结局</Ui>和<Ui i18n="sequence.window.guardrails" en="Guardrails">护栏</Ui>：场景必须达到的结果，以及文本绝不能透露的内容。
4. <Ui i18n="sequence.window.sectionPath" en="Path">路径</Ui>：<Ui i18n="sequence.window.anchor" en="Starting block">起始块</Ui>、<Ui i18n="sequence.window.blocksRange" en="Blocks">块</Ui>、<Ui i18n="sequence.window.wordsRange" en="Words per line">每句话的词数</Ui>。边界值为 `0` 表示不限制。
5. 基调。单击添加一种基调，再次单击提高其强度，共三档；右键单击将其移除。
6. 提议中<Ui i18n="sequence.window.kinds" en="Allowed blocks">允许的块</Ui>。
7. <Ui i18n="sequence.window.shuffle" en="Random">随机</Ui>：随机抽取设置；<Ui i18n="common.clear" en="Clear">清除</Ui>：重置设置；<Ui i18n="sequence.window.generate" en="Generate">生成</Ui>：开启会话。

</ShotLegend>

<Ui i18n="sequence.window.sectionContext" en="Context">上下文</Ui>部分用于设置<Ui i18n="sequence.window.cast" en="Cast">角色</Ui>、<Ui i18n="sequence.window.cited" en="Mentioned only">仅被提及</Ui>的角色以及<Ui i18n="sequence.window.variables" en="Game data">游戏数据</Ui>。

## 差异模式 {#diff}

<DocShot id="sequence-generation/diff" alt="差异模式下的场景：一个以绿色描边的新增块，其他块淡化显示，以及生成 HUD" />

<ShotLegend for="sequence-generation/diff">

1. HUD：已用时间、轮次数，以及新增、修改和删除的块的数量。
2. <Ui i18n="sequence.hud.retry" en="Retry">重试</Ui>：附上一条意见，提议从当前场景重新开始。
3. <Ui i18n="common.refuse" en="Refuse">拒绝</Ui>：场景完全恢复到之前的状态。
4. <Ui i18n="common.accept" en="Accept">接受</Ui>：提议成为场景，只占一个撤销步骤。

</ShotLegend>

| 描边 | 状态 |
|---|---|
| 绿色 | 新增的块 |
| 黄色 | 修改的块：文本、演员表、属性、选项或分支 |
| 红色，半透明 | 删除的块 |
| 淡化 | 未改动的块 |

提议的块可以移动，但不能编辑。重试之前，双击可标记需要重做的块。

## 失败 {#failed}

HUD 会显示原因，然后提供<Ui i18n="sequence.hud.resume" en="Resume">继续</Ui>、<Ui i18n="sequence.hud.acceptPartial" en="Accept what is there">接受当前内容</Ui>、<Ui i18n="common.refuse" en="Refuse">拒绝</Ui>。<Ui i18n="sequence.hud.transcript" en="See what was sent to the model">查看发送给模型的内容</Ui>会显示确切的请求。

## MCP 智能体 {#agent}

MCP 智能体可以担任 LLM 的角色：它读取请求，并分多轮发送其块。等待期间，HUD 显示<Ui i18n="sequence.hud.waitingForAgent" en="Waiting for your agent">等待您的智能体</Ui>。智能体也可以自行开启会话（[MCP](/zh/ai/mcp)）。

## 相关页面 {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader ai/llm-providers ai/mcp writing/variables" />
