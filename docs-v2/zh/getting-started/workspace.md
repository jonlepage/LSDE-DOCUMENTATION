---
title: "工作区"
description: "面板、标签页、分离的窗口、已保存的布局、视图菜单。"
outline: [2, 3]
verified: "2.9.1"
---

# 工作区

工作区由排列在单元格中的面板组成，每个面板都有自己的标签页。

<DocShot id="workspace/window" alt="LSDE 窗口，“写作”布局" />

<ShotLegend for="workspace/window">

1. 软件的菜单。
2. 圆点表示有未保存的修改。
3. 已保存的布局。
4. 面板快捷按钮：单击即可打开或关闭面板。
5. 单元格的标签页。
6. 窗口底部：计数器、待处理的更改、LLM 提供商。

</ShotLegend>

## 面板 {#panels}

- 将标签页拖到另一个标签栏上，它会叠放到那里。
- 拖动分隔条可调整单元格的大小。
- 关闭面板不会丢失任何内容：面板的内容保存在项目中。
- 完整的面板列表在 视图 → <Ui i18n="viewMenu.panels" en="Panels">面板</Ui> 中。

<SideBySide media="right" width="220px">
<template #media>
<DocShot id="workspace/tab-bar" alt="标签栏末端的按钮" />
</template>

鼠标悬停时，标签栏末端会出现三个按钮：

<ShotLegend for="workspace/tab-bar">

1. <Ui i18n="dock.detachView" en="Detach view into a window">将视图分离到窗口中</Ui>
2. <Ui i18n="dock.maximize" en="Maximize panel">最大化面板</Ui>
3. <Ui i18n="common.advancedActions" en="Advanced actions">高级操作</Ui>

</ShotLegend>
</SideBySide>

## 分离的窗口 {#detach}

分离的窗口与主窗口共享同一个选择。

| 按钮 | 作用 |
|---|---|
| <Ui i18n="dock.reattachView">将视图放回布局中</Ui> | 面板回到原来的位置。 |
| <Ui i18n="dock.detachedWindow.pinOnTop">保持在其他窗口前面</Ui> | 窗口始终显示在最前面。 |
| 叉号 | 关闭面板。重新打开时，它会回到自己的窗口中。 |

如果窗口留在一块已断开的屏幕上，启动时它会回到可见的屏幕。

## 面板菜单 {#system-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/system-menu" alt="面板的高级操作菜单" />
</template>

<Ui i18n="common.advancedActions">高级操作</Ui>先列出该面板的操作，然后是：

<ShotLegend for="workspace/system-menu">

1. 一个关于此面板的问题，在[助手](/zh/ai/assistant)中准备好，但不会自动发送。
2. <Ui i18n="feature.documentation" en="Documentation">文档</Ui>
3. <Ui i18n="viewMenu.panels" en="Panels">面板</Ui>

</ShotLegend>

<Ui i18n="common.restoreDefaults" en="Restore defaults">恢复默认值</Ui>会在执行前列出将被重置的内容。

</SideBySide>

## 布局 {#layouts}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="workspace/layouts-menu" alt="已保存布局的菜单" />
</template>

每个徽章用于调出一个布局。软件自带四个：写作、蓝图、配音、设置。布局也包含分离的窗口。

<ShotLegend for="workspace/layouts-menu">

1. <Ui i18n="layouts.new" en="New layout">新建布局</Ui>：以一个名称保存当前的面板排列。
2. <Ui i18n="layouts.load" en="Load a layout">加载布局</Ui>，以及编辑或删除布局。
3. <Ui i18n="layouts.compact" en="Compact display">紧凑显示</Ui>：标题栏中只保留此菜单。
4. <Ui i18n="layouts.lockOrder" en="Lock the order">锁定顺序</Ui>：徽章不能再用鼠标拖动。
5. <Ui i18n="viewMenu.restoreLayout" en="Restore the original layout">恢复原始布局</Ui>：确认后，恢复面板和软件自带的四个布局。

</ShotLegend>
</SideBySide>

## 视图菜单 {#view-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/view-menu" alt="视图菜单" />
</template>

<ShotLegend for="workspace/view-menu">

1. <Ui i18n="viewMenu.panels" en="Panels">面板</Ui>
2. <Ui i18n="feature.zenMode" en="Focus mode">专注模式</Ui>：<Ui i18n="viewMenu.zenOff">显示全部</Ui>、<Ui i18n="viewMenu.zenPanels">隐藏面板标题栏</Ui>、<Ui i18n="viewMenu.zenFull">隐藏所有周边元素</Ui>。<kbd>F11</kbd> 在三者之间切换。
3. <Ui i18n="common.theme" en="Theme">主题</Ui>
4. <Ui i18n="viewMenu.layouts" en="Layouts">布局</Ui>

</ShotLegend>
</SideBySide>

关闭时，LSDE 会记住布局、分离的窗口以及您在项目中的位置。

## 相关页面 {#related}

<PageCards pages="getting-started/project-file settings/app-settings ai/assistant resources/shortcuts" />
