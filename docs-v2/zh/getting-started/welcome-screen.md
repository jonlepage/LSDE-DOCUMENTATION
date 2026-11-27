---
title: "欢迎界面"
description: "创建或打开项目、最近的项目、界面语言、演示项目。"
outline: [2, 3]
verified: "2.9.1"
---

# 欢迎界面

没有打开任何项目时显示的界面。

<DocShot id="welcome-screen/welcome" alt="LSDE 的欢迎界面" />

<ShotLegend for="welcome-screen/welcome">

1. 两种工作语言。第 1 种是界面语言；<kbd>F1</kbd> 互换两者。
2. <Ui i18n="welcome.card.loadProject.title" en="Load a project">加载项目</Ui>：打开一个 `.lsde` 文件。
3. <Ui i18n="welcome.card.newProject.title" en="New project">新建项目</Ui>。参见[第一个项目](/zh/getting-started/first-project)。
4. <Ui i18n="welcome.card.demoProject.title" en="Demo project">演示项目</Ui>
5. <Ui i18n="welcome.recent.title" en="Recent projects">最近的项目</Ui>
6. <Ui i18n="welcome.whatsNew" en="What's new">新功能</Ui>、<Ui i18n="feature.documentation" en="Documentation">文档</Ui>、<Ui i18n="welcome.support" en="Support">支持</Ui>。

</ShotLegend>

## 最近的项目 {#recent}

| 操作 | 作用 |
|---|---|
| <Ui i18n="welcome.recent.pin" en="Pin">固定</Ui> | 使该条目不受<Ui i18n="welcome.recent.clear" en="Clear history (keeps pinned)">清空历史记录</Ui>影响。 |
| <Ui i18n="welcome.recent.reveal" en="Show in folder">打开所在位置</Ui> | 在文件资源管理器中显示该文件。 |
| <Ui i18n="welcome.recent.forget" en="Remove from list">从列表中移除</Ui> | 删除该条目。 |

列表没有数量上限。文件已不存在的条目，点击后会被移除。版本列显示写入该文件的 LSDE 版本。

## 演示项目 {#demo-projects}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="welcome-screen/demo-projects" alt="演示项目窗口" />
</template>

1. 搜索 <Zone for="welcome-screen/demo-projects" n="1" />，在名称和说明中查找。
2. 按技术筛选 <Zone for="welcome-screen/demo-projects" n="2" />，可叠加使用。
3. 项目卡片 <Zone for="welcome-screen/demo-projects" n="3" />：技术、内容、语言和版本。

随软件提供的项目永远不会被修改：首次保存时，LSDE 会询问您的副本的存放位置。

</SideBySide>

要添加演示项目，请将 `.lsde` 文件放入窗口底部注明的文件夹（<Ui i18n="common.revealFolder" en="Show folder">显示文件夹</Ui>）。

## 相关页面 {#related}

<PageCards pages="getting-started/first-project getting-started/project-file getting-started/license settings/app-settings" />
