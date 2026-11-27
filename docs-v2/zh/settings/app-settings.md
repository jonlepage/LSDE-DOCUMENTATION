---
title: "应用设置"
description: "本机的设置，所有项目通用，逐部分说明，以及配置的迁移。"
outline: [2, 3]
verified: "2.9.1"
---

# 应用设置

这些设置跟随使用者，保存在本机上，永远不会进入 `.lsde`。它们不涉及任何项目数据。

<DocShot id="app-settings/screen" alt="“应用设置”界面：各部分的列表" />

<ShotLegend for="app-settings/screen">

1. 各个部分。上次打开的部分会在下次使用时保留。

</ShotLegend>

## 各部分 {#sections}

| 部分 | 内容 | 页面 |
|---|---|---|
| <Ui i18n="panel.appSettings.sectionGeneral" en="General">常规</Ui> | 面板折叠、消息时长、窗口底部的计数器、MCP 桥接、隐藏 LLM 功能 | [MCP](/zh/ai/mcp#settings) |
| <Ui i18n="common.appearance" en="Appearance">外观</Ui> | 主题、颜色、密度 | [工作区](/zh/getting-started/workspace) |
| <Ui i18n="panel.appSettings.sectionTypography" en="Typography">排版</Ui> | 字体、字号、字重、行距 | |
| <Ui i18n="common.languages" en="Languages">语言</Ui> | 两种工作语言；第 1 种是界面语言，<kbd>F1</kbd> 互换两者 | [第一个项目](/zh/getting-started/first-project) |
| <Ui i18n="panel.appSettings.sectionExternalEditor" en="External editor">外部编辑器</Ui> | 从扫描器中打开的软件 | [代码扫描器](/zh/translation/code-scan) |
| <Ui i18n="feature.codeScan" en="Code scanner">代码扫描器</Ui> | 扫描的上限 | [代码扫描器](/zh/translation/code-scan) |
| <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">AI 提供商</Ui> | API 密钥、模型、默认 LLM | [LLM 提供商](/zh/ai/llm-providers) |
| <Ui i18n="common.aiTasks" en="AI tasks">AI 任务</Ui> | 指令、系统消息 | [LLM 任务](/zh/ai/llm-tasks) |
| <Ui i18n="panel.appSettings.sectionSpelling" en="Spelling">拼写</Ui> | 检查的语言、接受的词 | |
| <Ui i18n="panel.appSettings.sectionGit" en="Git">Git</Ui> | 解压副本 | [项目文件](/zh/getting-started/project-file#git) |
| <Ui i18n="panel.appSettings.sectionBackup" en="Backup">备份</Ui> | 备份、配置迁移 | [项目文件](/zh/getting-started/project-file) |

## 迁移 {#transfer}

<Ui i18n="panel.appSettings.sectionBackup" en="Backup">备份</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">软件配置</Ui>会把设置写入一个可读、可编辑的 JSON 文件。

- 每个主题一个复选框：未勾选的内容不会被改动，导出和导入时都是如此。
- API 密钥保留在本机的凭据存储中。
- 导入也接受 V1 导出的文件。

## 相关页面 {#related}

<PageCards pages="settings/project-settings ai/llm-providers getting-started/workspace getting-started/project-file settings/event-log" />
