---
title: "卡片"
description: "游戏中的角色、物品和地点：卡片、在文本中引用的标签、类别和用途。"
outline: [2, 3]
verified: "2.10.0"
---

# 卡片

卡片描述一个角色、物品或地点，在文本中通过标签来引用。卡片在<Ui i18n="panel.projectSettings.title" en="Project settings">项目设置</Ui> → <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">变量</Ui>中管理。

## 列表 {#list}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="variables/list" alt="类别和卡片的列表" />
</template>

<ShotLegend for="variables/list">

1. <Ui i18n="common.category" en="Category">类别</Ui>：创建一个类别。
2. <Ui i18n="panel.projectSettings.addCard" en="Card">卡片</Ui>：在选中的类别中创建一张卡片。
3. 一个类别，带有其用途的图标和卡片数量。
4. 一张卡片。双击可重命名；<kbd>Delete</kbd> 直接删除，不需确认。

</ShotLegend>
</SideBySide>

| 右键单击 | 菜单 |
|---|---|
| 一张卡片 | <Ui i18n="panel.references.findAll" en="Find all references">查找所有引用</Ui>、<Ui i18n="common.rename" en="Rename">重命名</Ui>、<Ui i18n="panel.projectSettings.deleteCard" en="Delete card">删除卡片</Ui> |
| 一个类别 | <Ui i18n="panel.projectSettings.addCardHere" en="New card here">在这里新建卡片</Ui>、<Ui i18n="common.rename" en="Rename">重命名</Ui>、<Ui i18n="panel.projectSettings.deleteCategory" en="Delete category">删除类别</Ui> |

删除类别会保留其中的卡片：它们会移到<Ui i18n="panel.projectSettings.unclassified" en="Unfiled">未分类</Ui>中。

## 卡片详情 {#card}

<DocShot id="variables/card" alt="卡片详情：标签、名称键、外观、导出名称" />

<ShotLegend for="variables/card">

1. <Ui i18n="common.enabled" en="Active">已启用</Ui>。取消勾选后，卡片不再被识别：其令牌按原样显示，卡片也会从场景和建议中消失。
2. <Ui i18n="panel.projectSettings.tagsLabel" en="Tags">标签</Ui>：文本中引用的内容。标签必须唯一，仅大小写不同也算重复。建议使用标识符（`a1`），而不是名称。
3. <Ui i18n="panel.projectSettings.nameKeyLabel" en="Name key">名称键</Ui>：以每种语言保存卡片名称的键。
4. <Ui i18n="panel.projectSettings.inlineIcon" en="Icon in text">文本中的图标</Ui>：在编辑器中替换令牌的 emoji 或图片。图片优先于 emoji。
5. <Ui i18n="panel.projectSettings.portraitIcon" en="Card portrait">卡片头像</Ui>：悬停卡片上的图片。留空时，悬停卡片使用文本中的图标。
6. 令牌的<Ui i18n="common.textColor" en="Text colour">文本颜色</Ui>和<Ui i18n="common.background" en="Background">背景</Ui>。
7. <Ui i18n="panel.projectSettings.extraLabel" en="Extra">附加信息</Ui>：一段自由文本，显示在悬停卡片的右上角。
8. <Ui i18n="panel.projectSettings.exportNameLabel" en="Export name">导出名称</Ui>：游戏收到的名称。留空时使用第一个标签。

</ShotLegend>

<DocShot id="variables/card-texts" alt="卡片的属性、备注和给 LLM 的指令" />

<ShotLegend for="variables/card-texts">

1. <Ui i18n="common.properties" en="Properties">属性</Ui>：由类别定义的字段。
2. <Ui i18n="common.configure" en="Configure">配置</Ui>：打开类别以设置其属性。
3. <Ui i18n="common.note" en="Note">备注</Ui>：写给团队的文本，显示在悬停卡片底部和[建议](/zh/writing/suggestions)的详情中。
4. <Ui i18n="panel.projectSettings.llmDirectiveLabel" en="LLM directive">给 LLM 的指令</Ui>：给 LLM 的说明，例如角色的语气。它不会显示在悬停卡片上。

</ShotLegend>

## 类别 {#category}

<DocShot id="variables/category" alt="类别详情：用途、卡片的属性、导出名称" />

<ShotLegend for="variables/category">

1. <Ui i18n="panel.projectSettings.categoryRole" en="Role in the software">在软件中的用途</Ui>：决定卡片在哪里使用（见下表）。
2. 复选框决定是否在悬停卡片上显示该属性。取消勾选后，值仍然保留。
3. 属性的类型：<Ui i18n="common.text" en="Text">文本</Ui>、<Ui i18n="common.longText" en="Long text">长文本</Ui>、<Ui i18n="common.number" en="Number">数字</Ui>、<Ui i18n="panel.projectSettings.fieldTypeBoolean" en="Boolean">布尔值</Ui>、<Ui i18n="common.color" en="Colour">颜色</Ui>。
4. 填写了该属性的卡片数量。
5. 上移、下移、删除。以相同名称重新创建的属性会找回原来的值。
6. <Ui i18n="panel.projectSettings.addFieldButton" en="Property">属性</Ui>：为该类别的所有卡片添加一个属性。
7. 卡片的<Ui i18n="panel.projectSettings.exportNamesLabel" en="Export names">导出名称</Ui>，在类别有用途时使用。

</ShotLegend>

| 用途 | 作用 |
|---|---|
| <Ui i18n="common.none" en="None">无</Ui> | 仅用于归类 |
| <Ui i18n="panel.projectSettings.roleCharacters" en="Characters">角色（演员表）</Ui> | 场景块的演员表和配音 |
| <Ui i18n="panel.projectSettings.roleEmotions" en="Emotions">情绪</Ui> | 场景块的词汇 |
| <Ui i18n="panel.projectSettings.rolePlaces" en="Places">地点</Ui> | 提供给[场景生成](/zh/scenes/sequence-generation)的场景设定 |

用途下方的<Ui i18n="panel.projectSettings.categoryUnspoken" en="Not spoken">不发音</Ui>用于供引擎读取的记号，例如 `{{eye10:800}}`。它们的令牌不再切分台词，也会从发送给语音的文本中移除；它们仍保留在游戏文本中。

勾选此项会使包含这些令牌的录音变为过时。参见[配音](/zh/voice/voices#takes)。

## 在文本中 {#in-text}

<DocShot id="variables/hover" alt="在编辑器中悬停于令牌上时打开的卡片" />

<ShotLegend for="variables/hover">

1. 令牌，带有卡片的图标。
2. 卡片的标签。
3. 已填写的属性。
4. 卡片的备注。
5. <Ui i18n="variableCard.usageCount" en="references in the project">处项目内的引用</Ui>：单击会打开引用面板。

</ShotLegend>

鼠标悬停在令牌上时，悬停卡片会打开，随后关闭。光标位于令牌中时，悬停卡片保持打开，可以点击。

新项目通过三个装饰器引用卡片：`{{@a1}}`、`{{a1}}` 和 `{:a1}`。参见<Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">装饰器</Ui>。

## 引用 {#references}

<Ui i18n="panel.references.title" en="References">引用</Ui>面板列出卡片被引用的位置，每处引用一行：键、语言和文本片段。单击一行会在编辑器中打开该键。

在卡片上右键单击 → <Ui i18n="panel.references.findAll" en="Find all references">查找所有引用</Ui>，或单击悬停卡片底部的引用数量，即可打开此面板。列表会在编写时实时更新，其行数与悬停卡片显示的引用数相同。

只读取键的文本：备注、属性和场景块的字段不在其中。

## 相关页面 {#related}

<PageCards pages="writing/dialog-editor writing/suggestions scenes/blueprints scenes/sequence-generation voice/voices settings/project-settings" />
