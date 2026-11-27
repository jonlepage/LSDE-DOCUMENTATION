---
title: "蓝图"
description: "由相互连接的块构成的场景：块的类型、画布上的操作、自动排列。"
outline: [2, 3]
verified: "2.9.1"
---

# 蓝图

场景是由连接串起的块组成的图。每个场景是 `__blueprints__` 下的一个文件夹，每个块是一个键（`DIALOG-001`）。

## 界面 {#window}

<Ui i18n="layouts.factoryBlueprint" en="BLUEPRINT">蓝图</Ui>布局汇集了构建场景所需的一切。

<DocShot id="blueprints/window" alt="“蓝图”布局：场景树、画布、属性和对话编辑器" />

<ShotLegend for="blueprints/window">

1. 项目中的场景及其块。
2. 操作栏：<Ui i18n="panel.blueprints.actionTemplate" en="Create from a block template">从块模板创建</Ui>、<Ui i18n="common.undo" en="Undo">撤销</Ui>、<Ui i18n="common.redo" en="Redo">重做</Ui>、<Ui i18n="panel.blueprints.actionAi" en="Generate with AI">用 AI 生成</Ui>、<Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">打开播放器</Ui>。
3. 场景中各类型块的数量。
4. 快捷键提示，随选择而变化。<kbd>H</kbd> 可将其隐藏。
5. <Ui i18n="panel.blueprints.settingsTitle" en="Graph settings">图设置</Ui>：网格、吸附、惯性、连接、小地图、导出为图片。
6. 场景的<Ui i18n="panel.blueprints.layoutsTitle" en="Auto layouts">自动排列</Ui>。
7. 选中块的属性和文本，包含所有语言。

</ShotLegend>

## 块 {#blocks}

<DocShot id="blueprints/scene" alt="由五个块组成的场景：一句台词、一个含两个选项的选择、两个回答和一条备注" />

| 按键 | 类型 | 内容 | 出口 |
|---|---|---|---|
| <kbd>D</kbd> | <Ui i18n="panel.blueprints.kindDialog" en="Dialogue">对话</Ui> | 一句已翻译的台词，以及说这句话的角色 | 一个 |
| <kbd>C</kbd> | <Ui i18n="panel.blueprints.kindChoice" en="Choice">选择</Ui> | 玩家的选项，每个选项都经过翻译 | 每个选项一个 |
| <kbd>B</kbd> | <Ui i18n="panel.blueprints.kindCondition" en="Condition">条件</Ui> | 按顺序测试的分支：第一个为真的分支生效 | 每个分支一个，另加默认 |
| <kbd>R</kbd> | <Ui i18n="panel.blueprints.kindRouter" en="Router">Router</Ui> | 测试所有分支：每个为真的分支启动其轨道 | 每个分支一个，另加 `then`、`catch` |
| <kbd>A</kbd> | <Ui i18n="panel.blueprints.kindAction" en="Action">动作</Ui> | 对游戏引擎函数的调用 | `then`、`catch` |
| <kbd>N</kbd> | <Ui i18n="panel.blueprints.kindNote" en="Note">备注</Ui> | 写给团队的文本，永远不会导出 | 无 |

- 选中一个块时，新块会连接到它的活动出口。没有选择时，新块不带连接，出现在视图中央。
- 被删除的块的编号永远不会被重新使用。
- 重命名场景会同时重命名其块的键。
- 台词在键树中以淡色显示：可以在键树中翻译它们，但它们的创建和删除都在画布上进行。

## 操作 {#gestures}

| 操作 | 作用 |
|---|---|
| 滚轮 | 以光标为中心缩放 |
| 按住右键或中键拖动 | 移动视图 |
| 右键单击 | 打开鼠标所指对象的菜单 |
| 从出口拖动 | 拉出一条连接，在某个块上松开 |
| 拖动块 | 移动所选内容，带吸附和参考线 |
| 双击 | 在鼠标所指的台词或选项中输入 |
| <kbd>F</kbd> | <Ui i18n="panel.blueprints.fit" en="Fit to content">适应内容</Ui> |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> · <kbd>Esc</kbd> · <kbd>Delete</kbd> | 全选 · 取消选择 · 删除 |
| <kbd>↑</kbd> <kbd>↓</kbd> | 选中块的<Ui i18n="panel.blueprints.hintPort" en="Active exit">活动出口</Ui> |
| <kbd>←</kbd> <kbd>→</kbd> | <Ui i18n="panel.blueprints.hintFollow" en="Follow the wires">沿连线前进</Ui>，从一个块到另一个块 |
| <kbd>Ctrl</kbd> + 方向键 | <Ui i18n="panel.blueprints.hintNudge" en="Move the block">移动块</Ui> |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | 撤销，仅限当前打开的场景 |

## 画布菜单 {#menu}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="blueprints/menu" alt="在画布空白处右键单击的菜单，“新建”子菜单已打开" />
</template>

<ShotLegend for="blueprints/menu">

1. <Ui i18n="panel.blueprints.newBlock" en="New">新建</Ui>：在光标下创建一个块。
2. 六种块类型及其字母。

</ShotLegend>

同一菜单还可以切换<Ui i18n="panel.blueprints.snap" en="Snap to grid">吸附到网格</Ui>、<Ui i18n="panel.blueprints.settingsMinimap" en="Minimap">小地图</Ui>、<Ui i18n="panel.blueprints.settingsMainTrack" en="Main track number">主轨道编号</Ui>、<Ui i18n="common.shortcuts" en="Shortcuts">快捷键</Ui>。

</SideBySide>

## 自动排列 {#layouts}

<SideBySide media="left" width="60px">
<template #media>
<DocShot id="blueprints/layouts" alt="自动排列的按钮栏" />
</template>

| 排列方式 | 作用 |
|---|---|
| <Ui i18n="panel.blueprints.layoutFlow" en="Flow">流式</Ui> | 按深度分列排列，交叉尽可能少 |
| <Ui i18n="panel.blueprints.layoutTree" en="Tree">树形</Ui> | 为每个分支保留一条带状区域 |
| <Ui i18n="panel.blueprints.layoutLanes" en="Lanes">泳道</Ui> | 每个角色占一行 |
| <Ui i18n="common.grid" en="Grid">网格</Ui> | 按名称排列，不考虑连接 |
| <Ui i18n="panel.blueprints.layoutCompact" en="Compact">紧凑</Ui> | 保持布局不变，去除空隙 |
| <Ui i18n="panel.blueprints.spaceIn" en="Tighten">收拢</Ui>、<Ui i18n="panel.blueprints.spaceOut" en="Spread out">拉开</Ui> | 将所有间距调整一档 |

</SideBySide>

锁定的块永远不会移动：其他块会围绕它排列。

## 相关页面 {#related}

<PageCards pages="scenes/blueprint-reader scenes/sequence-generation scenes/graph-export writing/variables writing/dialog-editor" />
