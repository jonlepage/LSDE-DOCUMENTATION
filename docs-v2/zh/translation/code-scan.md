---
title: "代码扫描器"
description: "扫描游戏代码：键的调用、缺少的键、未使用的键、硬编码文本。"
outline: [2, 3]
verified: "2.9.1"
---

# 代码扫描器

扫描器用正则表达式读取游戏的源代码，并将其与项目中的键进行比较。它永远不会修改代码。Professional、Enterprise 和 Education 方案包含此功能。

## 设置 {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">项目设置</Ui> → <Ui i18n="feature.codeScan" en="Code scanner">代码扫描器</Ui> → <Ui i18n="codeScanSettings.sourceTitle" en="Source folder">源代码文件夹</Ui>：

| 设置 | 值 |
|---|---|
| <Ui i18n="codeScanSettings.root" en="Folder path">文件夹路径</Ui> | 游戏代码的根目录 |
| <Ui i18n="codeScanSettings.exclude" en="Excluded folders">排除的文件夹</Ui> | 默认包括 `node_modules`、`.git`、`dist` 等 |
| <Ui i18n="codeScanSettings.extensions" en="Scanned extensions">扫描的扩展名</Ui> | 应缩减为游戏所用的编程语言 |

每次更改设置后一秒，会开始一次扫描。修改代码之后，<Ui i18n="codeScan.rescan" en="Rescan now">立即重新扫描</Ui>会重新读取磁盘。

<DocShot id="code-scan/patterns" alt="扫描器的表达式编辑器：左侧为列表，右侧为 i18next 表达式" />

<ShotLegend for="code-scan/patterns">

1. 项目的表达式。`I18N` 标签查找键，`RAW` 查找硬编码文本；灰色的表达式已停用。
2. <Ui i18n="common.regularExpression" en="Regular expression">正则表达式</Ui>，按组分别着色。
3. <Ui i18n="codeScanSettings.reject" en="Reject when the line">拒绝匹配此内容的行</Ui>：根据所在行排除匹配项，默认排除注释。
4. <Ui i18n="codeScanSettings.groupsTitle" en="Group assignment">分组的分配</Ui>：哪个组包含键、默认文本和命名空间。名为 `?<key>`、`?<value>` 和 `?<namespace>` 的组会自动识别。
5. <Ui i18n="codeScanSettings.testTitle" en="Test">测试</Ui>：粘贴代码来检验表达式。

</ShotLegend>

`+` 添加一个空表达式或一个模板：i18next、Godot、C#、Lua、Roblox、JSX。

## 引用 {#references}

<DocShot id="code-scan/references" alt="引用模式下的扫描器面板：一个文件中四个键的调用" />

<ShotLegend for="code-scan/references">

1. 四种模式：<Ui i18n="codeScan.modeReferences" en="References in code">代码中的引用</Ui>、<Ui i18n="codeScan.modeMissing" en="Keys missing from the project">项目中缺少的键</Ui>、<Ui i18n="codeScan.modeOrphans" en="Keys no code calls">没有任何代码调用的键</Ui>、<Ui i18n="common.hardcodedText" en="Hardcoded text">硬编码文本</Ui>。
2. 范围：<Ui i18n="codeScan.scopeCurrentKey" en="Current key and its descendants">当前键及其下级</Ui>、<Ui i18n="codeScan.scopeWholeProject" en="Whole project">整个项目</Ui>。
3. 上次扫描的结果，以及<Ui i18n="codeScan.rescan" en="Rescan now">立即重新扫描</Ui>。
4. 代码行和找到的键。单击可在树中选中该键。
5. <Ui i18n="codeScan.ignore" en="Stop showing this">不再显示</Ui>：排除误报。
6. 在 Windows 文件资源管理器中<Ui i18n="codeScan.revealFile" en="Reveal file">显示文件</Ui>。

</ShotLegend>

- 不带命名空间的调用 `t('menu.main.start')` 能找到键 `ui.menu.main.start`。
- 单击代码行，会在应用设置中指定的外部编辑器里打开该文件。

## 缺少的键 {#missing}

<DocShot id="code-scan/missing" alt="缺少的键模式：代码调用的两个键，准备在 ui 命名空间下创建" />

<ShotLegend for="code-scan/missing">

1. <Ui i18n="codeScan.selectAll" en="Select all">全选</Ui>。每个键也有自己的复选框。
2. <Ui i18n="codeScan.createUnder" en="Create under">创建于</Ui>：放在代码中找到的路径前面的命名空间。
3. <Ui i18n="codeScan.createSelected" en="Create 2 key(s)">创建 2 个键</Ui>：创建选中的键。
4. 将要创建的路径。

</ShotLegend>

调用中的默认文本（`t('menu.main.credits', 'Credits')`）会写入参考语言。

::: warning 与项目比较，而不是与游戏文件比较
如果项目落后于游戏的翻译文件，请先重新导入（[本地化](/zh/translation/localization)）：否则创建的键将是空的。
:::

运行时拼出的键 `` t(`${id}.description`) `` 永远不会被提议。其表达式在<Ui i18n="codeScanSettings.dynamicKeyTemplate" en="Keys built at runtime">运行时拼出的键</Ui>中设置。

## 未使用的键 {#orphans}

扫描在任何地方都没有找到的键。树的<Ui i18n="panel.keysTree.filterDeadKeys" en="Dead keys">死键</Ui>筛选器显示同一份列表。

- 场景中的台词、卡片的名称以及被调用的键的变体永远不会出现在其中。
- 只通过运行时拼接调用的键仍会出现在其中：删除之前请先核实。

## 硬编码文本 {#hardcoded}

不经过键直接显示的文本，例如 `title` 属性。此模式需要一个已启用的 `RAW` 表达式。<Ui i18n="codeScanSettings.skipHardcodedText" en="Hardcoded text to skip">要排除的硬编码文本</Ui>会移除永远不会翻译的文本。

## 细节 {#good-to-know}

- 扫描的上限（文件数、大小、时限）在应用设置中调整。
- 结果杂乱时，先缩减扩展名和表达式。

## 相关页面 {#related}

<PageCards pages="translation/localization writing/keys-tree writing/key-naming settings/project-settings ai/mcp" />
