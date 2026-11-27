---
title: "第一个项目"
description: "创建项目，检查其语言，创建键，导出游戏文件。"
outline: [2, 3]
verified: "2.9.1"
---

# 第一个项目

从欢迎界面到游戏文件的各个步骤。导出之前，LSDE 不会向游戏文件夹写入任何内容。

## 1. 创建项目 {#create}

<DocShot id="first-project/new-project" alt="“创建项目”窗口" />

在欢迎界面点击<Ui i18n="welcome.card.newProject.title" en="New project">新建项目</Ui>，然后：

<Steps>

1. <Ui i18n="modal.newProject.nameLabel" en="Project name">项目名称</Ui> <Zone for="first-project/new-project" n="1" />。
2. <Ui i18n="modal.newProject.popularLocales" en="Start with the most widely used languages">从最常用的语言开始</Ui> <Zone for="first-project/new-project" n="2" />：可选。
3. 游戏所用的技术 <Zone for="first-project/new-project" n="3" />：它决定文件格式。
4. <Ui i18n="modal.newProject.genresTitle" en="Project template">项目模板</Ui> <Zone for="first-project/new-project" n="4" />：按游戏类型给出的初始设置。
5. <Ui i18n="modal.newProject.variantTitle" en="Text format">文本格式</Ui> <Zone for="first-project/new-project" n="5" />，如果该技术提供多种格式。
6. <Ui i18n="common.create" en="Create">创建</Ui> <Zone for="first-project/new-project" n="6" />。

</Steps>

项目会获得欢迎界面上的两种工作语言。第 1 种成为参考语言。

## 2. 检查语言 {#languages}

<DocShot id="first-project/languages" alt="“本地化”面板中的项目语言" />

<Ui i18n="panel.localization.title" en="Localization">本地化</Ui>面板：

1. <Ui i18n="panel.localization.referenceLocale" en="Main language">主语言</Ui> <Zone for="first-project/languages" n="1" />：参考语言，即翻译所依据的语言。
2. <Ui i18n="panel.localization.addLocale" en="Install a language">安装一种语言</Ui> <Zone for="first-project/languages" n="2" />。
3. 项目语言 <Zone for="first-project/languages" n="3" />：拖动以调整顺序。这个顺序就是编辑器中各行的顺序。

## 3. 创建键 {#keys}

[键树](/zh/writing/keys-tree) → <Ui i18n="common.newKey" en="New key…">新建键…</Ui>。`menu.options.audio` 这样的路径会创建缺失的文件夹。

::: warning 先命名，再创建
游戏代码通过路径调用键。参见[键的命名](/zh/writing/key-naming)。
:::

## 4. 编写 {#write}

选择一个键：[对话编辑器](/zh/writing/dialog-editor)为每种语言显示一行。

## 5. 导出 {#export}

<DocShot id="first-project/export" alt="命名空间、各语言的文件和导出" />

1. 为每个命名空间 <Zone for="first-project/export" n="1" /> 填写每种语言的文件路径 <Zone for="first-project/export" n="2" />。
2. <Ui i18n="panel.localization.export" en="Export files">导出文件</Ui> <Zone for="first-project/export" n="3" />。

游戏已经有文件了？<Ui i18n="panel.localization.smartImport" en="Smart import">智能导入</Ui>会读取它们。参见[本地化](/zh/translation/localization)。

## 6. 保存 {#save}

<kbd>Ctrl</kbd> + <kbd>S</kbd>。首次保存时，LSDE 会询问 `.lsde` 的存放位置。参见[项目文件](/zh/getting-started/project-file)。

## 相关页面 {#related}

<PageCards pages="writing/keys-tree writing/key-naming writing/dialog-editor translation/localization" />
