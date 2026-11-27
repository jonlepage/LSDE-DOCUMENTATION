---
title: "V1 项目"
description: "打开 V1 的项目：转换、未迁移的元素、原始文件保持不变。"
outline: [2, 3]
verified: "2.9.1"
---

# V1 项目

V1 的 `.lsde` 文件像普通项目一样打开，并会被转换。原始文件永远不会被修改。

## 打开 {#open}

<Steps>

1. <Ui i18n="menuItem.openProject" en="Open project…">打开项目…</Ui>或<Ui i18n="welcome.card.loadProject.title" en="Load a project">加载项目</Ui>。
2. 一条消息确认迁移完成，并列出未能迁移的内容。
3. <kbd>Ctrl</kbd> + <kbd>S</kbd> 会询问新的 V2 文件的保存位置。

</Steps>

::: warning 最低版本：1.2
更旧的文件会被拒绝：请先在 V1 中打开并重新保存它。
:::

## 转换 {#converted}

| V1 | LSDE 2 |
|---|---|
| 键、文本、树的顺序 | 保持不变 |
| 元数据 | [属性](/zh/writing/properties) |
| 文本样式 | 装饰器 |
| 变量 | [卡片](/zh/writing/variables)；其类型变为类别 |
| 上下文组 | [上下文](/zh/writing/contexts) |
| 语言 | [本地化](/zh/translation/localization) |
| 审核状态、日期 | [审核](/zh/translation/translation-status) |
| 文本历史记录 | [历史记录](/zh/writing/text-history)，没有日期：V1 不保存日期 |
| 拼写检查器的字典 | 项目字典 |
| 代码扫描器 | [代码扫描器](/zh/translation/code-scan) |
| 蓝图、签名 | [蓝图](/zh/scenes/blueprints)；签名变为函数 |

## 未迁移的内容 {#not-converted}

- 配音及其音频文件。
- 块模板和生成预设。
- 附加在块上的截图。
- JavaScript 编写的导入和导出脚本：项目会以“自定义格式”技术打开。

## V1 的配置 {#configuration}

排版、拼写检查器和 LLM 账户需要单独迁移。<Ui i18n="panel.appSettings.title" en="App settings">应用设置</Ui> → <Ui i18n="appSettings.configurationTransfer" en="Application configuration">软件配置</Ui> → <Ui i18n="appSettings.configurationImport" en="Import…">导入…</Ui>：选择 V1 导出的文件。

## 相关页面 {#related}

<PageCards pages="getting-started/project-file getting-started/welcome-screen settings/app-settings" />
