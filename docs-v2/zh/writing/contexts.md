---
title: "上下文"
description: "按数量、性别或其他游戏数据把一个键派生成多个变体，使用引擎的后缀。"
outline: [2, 3]
verified: "2.9.1"
---

# 上下文

变体是最后一段以词缀结尾的键：`menu.save_one`、`menu.save_female`。LSDE 按照游戏的 i18n 引擎的方式读取这些词缀。

新项目会获得三个分组：性别、布尔值和复数。它们在<Ui i18n="panel.projectSettings.title" en="Project settings">项目设置</Ui> → <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">上下文</Ui>中设置。

## 分组 {#groups}

<DocShot id="contexts/settings" alt="“上下文”部分：一个派生键的预览和三个分组" />

<ShotLegend for="contexts/settings">

1. 一个由各分组组合而成的键的预览，以及项目中带上下文的键的数量。
2. <Ui i18n="contextSettings.add" en="Add a group">添加分组</Ui>：一个空分组，或一个模板（复数、序数、性别…）。
3. <Ui i18n="contextSettings.enabled" en="Read this affix in keys">在键中读取此词缀</Ui>：取消勾选后，这些键会被当作普通键读取。
4. 短名称（显示在徽章上）和分组名称。
5. 分组的颜色，也用于其徽章。
6. 上移、下移、复制、删除。删除分组不会删除任何键。
7. 值：可识别的词缀。
8. 带有该分组词缀的键的数量。
9. <Ui i18n="contextSettings.llmDescription" en="Description for the LLM">给 LLM 的说明</Ui>：该分组在此项目中的含义。它永远不会进入游戏。
10. <Ui i18n="common.advanced" en="Advanced">高级</Ui>：值的来源、分隔符、不带词缀的变体。

</ShotLegend>

分组的顺序就是词缀在键中的顺序。i18next 要求复数放在最后：`key_male_one`。

### 高级 {#advanced}

<DocShot id="contexts/advanced" alt="展开了高级设置的“复数”分组" />

<ShotLegend for="contexts/advanced">

1. CLDR 分组的值，根据项目的语言推导而来。
2. <Ui i18n="common.values" en="Values">值</Ui>：<Ui i18n="contextSettings.sourceList" en="List written here">在此写出的列表</Ui>、<Ui i18n="contextSettings.sourceCldrCardinal" en="Language plurals (CLDR)">该语言的复数形式（CLDR）</Ui>、<Ui i18n="contextSettings.sourceCldrOrdinal" en="Language ordinals (CLDR)">该语言的序数形式（CLDR）</Ui>。
3. <Ui i18n="common.separator" en="Separator">分隔符</Ui>：词缀前面的字符，i18next 中为 `_`。点会被拒绝。
4. <Ui i18n="contextSettings.allowsAbsentValue" en="The variant without this affix is legitimate">不带此词缀的变体是合法的</Ui>：不带词缀的键作为引擎的回退。

</ShotLegend>

## 派生一个键 {#decline}

右键单击一个键 → <Ui i18n="keyMenu.createVariants" en="Create contexts…">创建上下文…</Ui>。

<DocShot id="contexts/modal" alt="“创建上下文”窗口：每个分组一列，以及键的预览" />

<ShotLegend for="contexts/modal">

1. 分组的复选框会勾选或取消勾选其所有值。
2. <Ui i18n="contextVariants.absentValue" en="(none)">（无）</Ui>：同时生成不带该词缀的键。
3. 将创建、已存在和将删除的键的预览。
4. 按钮上的数字是实际将要创建和删除的数量。

</ShotLegend>

勾选会创建一个变体，取消勾选则会删除它。删除之前，含有文本的变体会被提示。

## 树和编辑器 {#display}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="contexts/tree" alt="键树：一个基础键及其展开的复数变体" />
</template>

<ShotLegend for="contexts/tree">

1. 基础键的徽章：分组的字母和变体的数量。单击可展开变体。
2. 变体，排列在其基础键之下。
3. 另一个基础键，其变体处于折叠状态。

</ShotLegend>

右键单击徽章会展开或折叠所有键。

</SideBySide>

<DocShot id="contexts/editor" alt="对话编辑器：一个键及其复数变体叠放在同一个块中" />

<ShotLegend for="contexts/editor">

1. 其变体显示在块中的分组。
2. 该键的变体和分组。
3. 每一行的词缀。

</ShotLegend>

## 读取规则 {#good-to-know}

- 只有最后一段才算数：在 `menu.one.save` 中，`one` 不是复数。
- `menu.other` 会被读作复数，与引擎的读法一致。
- CLDR 分组只提供项目语言的类别：英语和法语为 `one`、`many` 和 `other`。

## 相关页面 {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-naming translation/localization settings/project-settings" />
