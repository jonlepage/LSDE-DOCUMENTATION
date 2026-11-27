---
title: "属性"
description: "键或文件夹的字段：说明、备注、图标、颜色、截图、项目字段。"
outline: [2, 3]
verified: "2.10.0"
---

# 属性

此面板显示选中的键及其父文件夹的字段，每一层一张卡片。设置在文件夹上的值不会被继承。

## 层级 {#lineage}

<DocShot id="properties/lineage" alt="“属性”面板：一个键的卡片及其父文件夹的卡片" />

<ShotLegend for="properties/lineage">

1. <Ui i18n="panel.properties.recursionLimit" en="Recursion limit">递归上限</Ui>：显示的父级数量。`0` 表示一直上溯到根级。
2. 选中的键的卡片。
3. <Ui i18n="panel.properties.edit" en="Edit">编辑</Ui>使卡片进入编辑状态。
4. 父文件夹的卡片。单击其路径会显示该文件夹的层级。
5. <Ui i18n="panel.properties.noValues" en="No property set">未填写任何属性</Ui>：这一层没有填写任何字段。

</ShotLegend>

不在编辑状态时，卡片只显示已填写的字段。

## 编辑 {#edit}

<DocShot id="properties/edit-mode" alt="处于编辑状态的键卡片，显示全部字段" />

<ShotLegend for="properties/edit-mode">

1. <Ui i18n="panel.properties.done" en="Done">完成</Ui>退出编辑。同一时间只有一张卡片处于编辑状态。
2. <Ui i18n="common.aiTasks" en="AI tasks">AI 任务</Ui>：校正、改写或翻译一个长文本字段。参见[LLM 任务](/zh/ai/llm-tasks)。
3. 键在树中的图标。
4. <Ui i18n="gallery.import" en="Import images">导入图片</Ui>，也可以拖放图片，或用 <kbd>Ctrl</kbd> + <kbd>V</kbd> 粘贴。
5. <Ui i18n="panel.properties.summaryRun" en="Summarise">用当前模型生成摘要</Ui>：为文本撰写摘要。参见[摘要](/zh/writing/key-summary)。
6. <Ui i18n="panel.properties.newFieldPlaceholder" en="+ new field…">+ 新字段…</Ui>：输入名称后按 <kbd>Enter</kbd>，即可向项目添加一个字段。

</ShotLegend>

## LSDE 的字段 {#builtin}

| 字段 | 类型 | 作用 |
|---|---|---|
| <Ui i18n="common.description" en="Description">说明</Ui> | 长文本 | |
| 备注 | 长文本 | |
| <Ui i18n="metaField.index" en="Index">索引</Ui> | 数字 | |
| <Ui i18n="common.icon" en="Icon">图标</Ui> | 16 个图标 | 替换该行在树中的图标 |
| <Ui i18n="common.color" en="Colour">颜色</Ui> | 颜色 | 为该行的图标着色 |
| <Ui i18n="metaField.captures" en="Screenshots">截图</Ui> | 图片 | |
| <Ui i18n="metaField.sequence" en="Sequence">序列</Ui> | 复选框，文件夹 | 如果子项为 `0`、`1`、`2`…且没有空缺，该文件夹会导出为数组。导入列表时会自动勾选。 |
| <Ui i18n="metaField.summary" en="Summary">摘要</Ui> | 长文本 | 参见[摘要](/zh/writing/key-summary) |
| <Ui i18n="metaField.voiceContext" en="Voice context">语音上下文</Ui> | 复选框，文件夹 | 该文件夹中各键的录音会附带紧接在前面说出的文本。参见[语音上下文](/zh/voice/voices#voice-context)。 |

## 项目字段 {#project-fields}

<Ui i18n="panel.projectSettings.title" en="Project settings">项目设置</Ui> → <Ui i18n="feature.properties" en="Properties">属性</Ui>。

| | LSDE 的字段 | 添加的字段 |
|---|---|---|
| 重命名 | 是 | 是 |
| 隐藏 | 是 | 是 |
| 删除 | 否 | 是 |
| 类型、适用范围 | 固定 | 文本、长文本、数字、标志、图标、颜色；键、文件夹或两者 |

- 字段的标识符在创建时取自其名称，之后不再改变。
- 隐藏的字段会保留其值。
- 未勾选的标志不会向项目写入任何值。

## 相关页面 {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-summary settings/project-settings translation/localization" />
