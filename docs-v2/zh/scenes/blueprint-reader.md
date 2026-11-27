---
title: "场景播放器"
description: "像游戏一样播放场景：对话框、选择、运行时属性、日志。"
outline: [2, 3]
verified: "2.9.1"
---

# 场景播放器

播放器按游戏引擎的方式重放当前打开的场景。它永远不会写入项目。

画布操作栏中的<Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">打开播放器</Ui>会打开播放器。播放从选中的块开始，没有选中时从场景的起点（星标）开始。

## 台词 {#line}

<DocShot id="blueprint-reader/line" alt="场景播放器：显示一句台词以及角色的头像和名称，下方为日志" />

<ShotLegend for="blueprint-reader/line">

1. 播放和停止。<Ui i18n="panel.blueprintReader.pause" en="Pause">暂停</Ui>就在旁边。
2. <Ui i18n="panel.blueprintReader.back" en="Back to the previous line">返回上一行</Ui>。
3. <Ui i18n="panel.blueprintReader.music" en="Load background music">载入背景音乐</Ui>。音乐不会进入项目。
4. <Ui i18n="panel.blueprintReader.auto" en="Auto-advance">自动播放</Ui>：不等待点击就进入下一个块，`waitInput` 块除外。
5. <Ui i18n="panel.blueprintReader.natives" en="Native props">原生 props</Ui>：应用 `delay`、`timeout`、`waitInput`、`isAsync`、`debug` 和 `waitForBlocks`。取消勾选后，播放逐步推进。
6. <Ui i18n="panel.blueprintReader.speed" en="Reading speed, in characters per second">阅读速度，每秒字符数</Ui>。
7. <Ui i18n="panel.blueprintReader.language" en="Language played, in the reader only">播放语言，仅在播放器内生效</Ui>。
8. 场景的变量：条件和 Router 读取的游戏状态。
9. 对话框：头像、角色名称和台词。
10. 日志：每经过一个块记一行，附带经过的时间。单击会跳转到画布中的该块。

</ShotLegend>

| 操作 | 作用 |
|---|---|
| 显示过程中单击 | 立即显示整句台词 |
| 在已完整显示的台词上单击 | 继续前往下一个块 |
| 右键单击 | 返回上一行 |

## 选择 {#choice}

<DocShot id="blueprint-reader/choice" alt="场景播放器中的选择块：向玩家提供两个选项" />

<ShotLegend for="blueprint-reader/choice">

1. 一个选项，以播放语言显示。单击会走它的出口。
2. 另一个选项。
3. 当前的选择块，显示在日志中。

</ShotLegend>

## 结束和配音 {#good-to-know}

- 遇到没有连接出口的块时，播放停止：<Ui i18n="panel.blueprintReader.hintEnd" en="No wired exit: the run stops here.">没有已连线的出口：流程到此结束。</Ui>
- 没有起点的场景无法启动：请在画布中将一个块标记为入口。
- 配过音的台词会播放其录音；如果录音有[口型同步](/zh/voice/lipsync)，头像会动起来。没有录音时：<Ui i18n="panel.blueprintReader.voiceMissing" en="No voice in fr">没有 fr 的配音</Ui>。

## 相关页面 {#related}

<PageCards pages="scenes/blueprints scenes/graph-export voice/voices voice/lipsync" />
