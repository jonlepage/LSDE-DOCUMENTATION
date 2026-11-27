---
title: "键树"
description: "创建、重命名、移动和筛选项目中的键。"
outline: [2, 3]
verified: "2.9.1"
---

# 键树

键树把项目中的文本整理到文件夹中。

- **键**是一段文本，用以点分隔的路径表示：`menu.options.audio`。
- 最后一段之前的各段是**文件夹**。第一层的文件夹是**命名空间**。

<DocShot id="keys-tree/in-window" dim alt="LSDE 窗口，左侧为键树" />

## 面板 {#anatomy}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/overview" alt="键树面板，十一个编号区域" />
</template>

<ShotLegend for="keys-tree/overview">

1. <Ui i18n="panel.keysTree.filters" icon="FILTER" en="Filters">筛选器</Ui>
2. <Ui i18n="panel.keysTree.flatPaths" icon="FLAT_LIST" en="Show full paths, without folders">显示完整路径，不显示文件夹</Ui>
3. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">新建键…</Ui>
4. <Ui i18n="panel.keysTree.newFolder" icon="FOLDER_COMPACT" en="New folder…">新建文件夹…</Ui>
5. <Ui i18n="panel.keysTree.collapseAll" icon="COLLAPSE_ALL" en="Collapse around the selection">折叠所选内容周围的节点，右键：整棵树</Ui>。右键单击会折叠整棵树。
6. 搜索框。
7. <Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES" en="Search inside key texts, not their names">在键的文本中搜索，而不是键名</Ui>
8. <Ui i18n="common.matchCase" icon="MATCH_CASE" en="Match case">区分大小写</Ui>和<Ui i18n="common.regularExpression" icon="USE_REGEX" en="Regular expression">正则表达式</Ui>
9. 星标表示命名空间。
10. 绿色对勾：该翻译已在所有语言中审核。参见[审核](/zh/translation/translation-status)。
11. 选中的键。

</ShotLegend>
</SideBySide>

工具栏只在鼠标悬停于面板上时出现。

## 创建键或文件夹 {#create}

<DocShot id="keys-tree/create-key" alt="“新建键”窗口" />

<Steps>

1. <Ui i18n="common.newKey" icon="KEY_STANDING" en="New key…">新建键…</Ui>，或右键单击一行。窗口以选中的行为起点。
2. <Ui i18n="common.key" en="Key">键</Ui>或<Ui i18n="common.folder" en="Folder">文件夹</Ui> <Zone for="keys-tree/create-key" n="1" />。
3. <Ui i18n="modal.newKey.domain" en="Domain">域</Ui> <Zone for="keys-tree/create-key" n="2" />：接收该键的命名空间。
4. <Ui i18n="modal.newKey.path" en="Structure path">结构路径</Ui> <Zone for="keys-tree/create-key" n="3" />。缺失的文件夹会被创建。
5. <Ui i18n="common.create" en="Create">创建</Ui> <Zone for="keys-tree/create-key" n="5" /> 或 <kbd>Enter</kbd>。

</Steps>

<Ui i18n="modal.newKey.keepOpen" en="Keep going">连续创建</Ui> <Zone for="keys-tree/create-key" n="4" /> 让窗口保持打开，以便接连创建多个键。路径的规则见[键的命名](/zh/writing/key-naming)。

### 模板 {#templates}

路径可以包含变量 `${name}` <Zone for="keys-tree/create-template" n="1" />，变量的值用逗号分隔 <Zone for="keys-tree/create-template" n="2" />。每种组合创建一个键 <Zone for="keys-tree/create-template" n="3" />。

<DocShot id="keys-tree/create-template" alt="含两个变量的模板，将创建四个键" />

```text
ui.${screen}.${action}     screen = title,pause     action = open,close

→ ui.title.open   ui.title.close   ui.pause.open   ui.pause.close
```

## 搜索 {#search}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/search" alt="在键树中按名称搜索" />
</template>

键树保留匹配的行 <Zone for="keys-tree/search" n="1" /> 及其父文件夹。匹配的文件夹会显示其内容。

<Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">在键的文本中搜索，而不是键名</Ui>会在项目的所有语言中搜索。

</SideBySide>

## 筛选 {#filters}

<SideBySide media="right" width="330px">
<template #media>
<DocShot id="keys-tree/filters" alt="键树的筛选器列表" />
</template>

勾选的筛选器会叠加生效。右键单击漏斗 <Zone for="keys-tree/filters" n="1" /> 会关闭全部筛选器；再次右键单击会重新启用它们。

</SideBySide>

| 筛选器 | 保留的键 |
|---|---|
| <Ui i18n="panel.keysTree.filterMissing" icon="GLOBE">缺少翻译</Ui> | 某种语言为空。空语言的代码显示在该行末尾。 |
| <Ui i18n="panel.keysTree.filterTasks" icon="RUNNING">有任务进行中</Ui> | 有 LLM 任务以它们为目标：等待中、运行中或已返回。 |
| <Ui i18n="panel.keysTree.filterDeadKeys" icon="KEY_UNUSED">死键</Ui> | 根据上次[扫描](/zh/translation/code-scan)，游戏代码没有调用它们。 |
| <Ui i18n="panel.keysTree.filterOutdated" icon="HISTORY">过时的翻译</Ui> | 翻译之后，参考语言的文本发生了变化。 |
| <Ui i18n="panel.keysTree.filterDivergent" icon="WARNING">语言不一致</Ui> | 各语言包含的令牌不同。 |
| <Ui i18n="panel.keysTree.filterDuplicateNames" icon="BLUEPRINT_NAMING">重复的名称</Ui> | 最后一段在树中的其他位置也存在。 |

## 键盘 {#keyboard}

| 按键 | 作用 |
|---|---|
| <kbd>→</kbd> | 展开文件夹，然后进入其中 |
| <kbd>←</kbd> | 折叠文件夹，或返回上一级 |
| <kbd>F2</kbd> | 重命名该行 |
| <kbd>Delete</kbd> | 确认后删除所选内容 |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | 复制键的路径 |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> | 选择显示的键，不含文件夹 |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> · <kbd>Ctrl</kbd> + <kbd>Y</kbd> | 撤销或重做在树上的操作 |
| <kbd>Shift</kbd> + 单击 | 选择一组连续的行 |

## 移动 {#move}

| 放置位置 | 键的去向 |
|---|---|
| 文件夹的中部 | 进入该文件夹，放在末尾 |
| 一行的上边缘或下边缘 | 放到该位置，位于同一文件夹 |
| 键的中部 | 紧跟在该键之后 |
| 树下方的空白处 | 放到根级 |

如果目标位置已有同名项，被移动的键会被重命名。

## 上下文菜单 {#context-menu}

<SideBySide media="left" width="380px">
<template #media>
<DocShot id="keys-tree/context-menu" alt="键的上下文菜单" />
</template>

<ShotLegend for="keys-tree/context-menu">

1. <Ui i18n="common.rename" en="Rename">重命名</Ui>。对文件夹使用时，会重命名其全部内容的路径。
2. <Ui i18n="keyMenu.createVariants" en="Create contexts…">创建上下文…</Ui> 参见[上下文](/zh/writing/contexts)。
3. <Ui i18n="common.copyKey" en="Copy key">复制键</Ui>：复制完整路径。
4. <Ui i18n="keyMenu.batchTasks" en="Batch tasks">批量任务</Ui>：翻译、校正或总结所选内容。参见[LLM 任务](/zh/ai/llm-tasks)。
5. <Ui i18n="common.delete" en="Delete">删除</Ui>，需确认。<kbd>Ctrl</kbd> + <kbd>Z</kbd> 可撤销。

</ShotLegend>
</SideBySide>

::: warning 重命名不会修改游戏代码
代码仍使用旧路径。[代码扫描器](/zh/translation/code-scan)会显示键在哪里被调用。
:::

## 相关页面 {#related}

<PageCards pages="writing/key-naming writing/dialog-editor writing/contexts translation/translation-status translation/code-scan ai/llm-tasks" />
