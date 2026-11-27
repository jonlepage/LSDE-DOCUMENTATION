---
title: "项目设置"
description: "保存在 .lsde 中的设置，逐部分说明，以及配置的迁移。"
outline: [2, 3]
verified: "2.9.1"
---

# 项目设置

这些设置跟随项目，保存在 `.lsde` 中。个人设置在[应用设置](/zh/settings/app-settings)中。

<DocShot id="project-settings/screen" alt="“项目设置”界面：搜索和各部分的列表" />

<ShotLegend for="project-settings/screen">

1. 搜索可在所有部分中按名称查找设置。
2. 各个部分，在各自系统的页面中说明。

</ShotLegend>

## 各部分 {#sections}

| 部分 | 内容 | 页面 |
|---|---|---|
| <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">变量</Ui> | 卡片类别、字段 | [卡片](/zh/writing/variables) |
| <Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">装饰器</Ui> | 文本样式、颜色、引用的卡片 | [对话编辑器](/zh/writing/dialog-editor) |
| <Ui i18n="feature.properties" en="Properties">属性</Ui> | 键的字段 | [属性](/zh/writing/properties) |
| <Ui i18n="feature.blueprints" en="Blueprints">蓝图</Ui> | 引擎词汇、块属性、函数 | [蓝图](/zh/scenes/blueprints) |
| <Ui i18n="feature.voices" en="Voices">配音</Ui> | 角色的声音、口型 | [配音](/zh/voice/voices)、[口型同步](/zh/voice/lipsync) |
| <Ui i18n="panel.projectSettings.sectionContexts" en="Contexts">上下文</Ui> | 复数、性别、序数 | [上下文](/zh/writing/contexts) |
| <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">建议</Ui> | 触发器 | [建议](/zh/writing/suggestions) |
| <Ui i18n="panel.projectSettings.sectionCustomTasks" en="Custom tasks">自定义任务</Ui> | 项目的 LLM 任务 | [LLM 任务](/zh/ai/llm-tasks#custom) |
| <Ui i18n="feature.codeScan" en="Code scanner">代码扫描器</Ui> | 源代码文件夹、表达式 | [代码扫描器](/zh/translation/code-scan) |
| <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">导出器</Ui> | 导出的目标位置 | [场景导出](/zh/scenes/graph-export) |
| <Ui i18n="common.dictionary" en="Dictionary">字典</Ui> | 文本必须遵守的词汇 | |
| <Ui i18n="common.images" en="Images">图片</Ui> | 截图的质量和大小 | [属性](/zh/writing/properties) |
| <Ui i18n="panel.projectSettings.sectionHistory" en="History">历史记录</Ui> | 每段文本保留的版本数 | [历史记录](/zh/writing/text-history) |

## 迁移 {#transfer}

<Ui i18n="panel.appSettings.title" en="App settings">应用设置</Ui> → <Ui i18n="panel.appSettings.sectionBackup" en="Backup">备份</Ui> → <Ui i18n="appSettings.projectConfigurationTransfer" en="Project configuration">项目配置</Ui>会保存一个项目的设置（不含其内容），以便应用到另一个项目。

- 每个主题一个复选框：只有勾选的主题会被导出和导入。
- 键、文本、场景、录音和图片永远不会被导出。

## 相关页面 {#related}

<PageCards pages="settings/app-settings getting-started/project-file writing/variables scenes/graph-export translation/localization" />
