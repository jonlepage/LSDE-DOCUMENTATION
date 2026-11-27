---
title: "本地化"
description: "游戏的翻译文件：技术、智能导入、按命名空间和语言设置的路径、格式、导出。"
outline: [2, 3]
verified: "2.9.1"
---

# 本地化

<Ui i18n="panel.localization.title" en="Localization">本地化</Ui>面板在导入时读取游戏的翻译文件，在导出时重新写出它们。每个命名空间在每种语言下各有一个文件。

## 技术和导入 {#import}

<DocShot id="localization/hero" alt="“本地化”面板顶部：技术、格式、文档和智能导入" />

<ShotLegend for="localization/hero">

1. 游戏使用的技术：i18next、Unity、Godot、Unreal Engine、RPG Maker、GameMaker、Roblox、SugarCube 2…
2. 该技术的格式（CSV、XLIFF、JSON…），当它有多种格式时。
3. 所选技术的文档。
4. <Ui i18n="panel.localization.smartImport" en="Smart import">智能导入</Ui>：选择翻译文件所在的文件夹。
5. <Ui i18n="panel.localization.advanced" en="Advanced options">高级选项</Ui>：路径模式和文件格式。

</ShotLegend>

在写入任何内容之前，导入会先显示找到的键、语言和命名空间。

::: warning 导入会替换
<Ui i18n="panel.localization.importReplace" en="Replace and import">替换并导入</Ui>会替换项目中的所有键。界面会先列出将消失的键，以及将失去属性的键。
:::

## 路径和导出 {#export}

<DocShot id="first-project/export" alt="一个命名空间、每种语言的文件路径，以及“导出文件”按钮" />

<ShotLegend for="first-project/export">

1. 一个命名空间，以及已分配的文件数量。
2. 每种语言一个路径。<Ui i18n="panel.localization.pathPlaceholder" en="No file">没有文件</Ui>：不会写出该语言。右键单击可清除路径。
3. <Ui i18n="panel.localization.export" en="Export files">导出文件</Ui>：把每个文件写到其路径。

</ShotLegend>

| 操作 | 作用 |
|---|---|
| <Ui i18n="panel.localization.fillAll" en="Fill every namespace path from one folder">从一个文件夹填写所有命名空间的路径，此时不写入任何文件，写入由导出完成</Ui> | 按照路径模式填写所有路径，不写入任何内容。 |
| <Ui i18n="common.exportAs" en="Export as…">导出为…</Ui> | 将相同的文件写入另一个文件夹，不改变路径。 |

如果两个文件会写到同一位置，导出会被阻止。

## 格式 {#format}

<Ui i18n="panel.localization.advanced" en="Advanced options">高级选项</Ui>用于设置此项目的格式：

| 设置 | 值 |
|---|---|
| 路径模式 | 使用 `{locale}` 和 `{namespace}` 令牌 |
| <Ui i18n="panel.localization.flag.keyNesting" en="Key structure">键结构</Ui> | 嵌套对象或点分隔的键 |
| 文件 | <Ui i18n="panel.localization.flag.jsonIndentation" en="Indentation">缩进</Ui>、<Ui i18n="panel.localization.flag.lineEnding" en="EOL">EOL</Ui>、<Ui i18n="panel.localization.flag.finalNewline" en="Final newline">末尾换行</Ui>、<Ui i18n="panel.localization.flag.byteOrderMark" en="BOM (UTF-8)">BOM（UTF-8）</Ui> |
| 内容 | <Ui i18n="panel.localization.flag.writeKeysWithoutTranslation" en="Write untranslated keys">写入未翻译的键</Ui>、<Ui i18n="panel.localization.flag.sortKeysAlphabetically" en="Sort keys">排序键</Ui> |

预览会并排显示<Ui i18n="panel.localization.previewWrites" en="What LSDE will write">LSDE 将写出的内容</Ui>和<Ui i18n="panel.localization.previewReads" en="What it understands from it">它从中读懂的内容</Ui>，可针对项目中的文件或粘贴的文件。

## 细节 {#good-to-know}

- 场景的文本写在 `__blueprints__` 命名空间下。
- 需要多个目标位置，或只导出已审核的翻译时，请使用导出器：[场景导出](/zh/scenes/graph-export)。

## 相关页面 {#related}

<PageCards pages="getting-started/first-project writing/key-naming scenes/graph-export translation/translation-status integration/unity" />
