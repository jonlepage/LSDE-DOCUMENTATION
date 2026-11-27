---
title: "审核"
description: "审核并锁定翻译，标记有意留空的行，找出过时的翻译。"
outline: [2, 3]
verified: "2.9.1"
---

# 审核

每一行都会显示其翻译是否已审核，以及它是否仍与主语言的文本相符。

## 在编辑器中 {#row}

<DocShot id="translation-status/row" alt="编辑器中的块：法语行已审核，三条翻译标记为过时" />

<ShotLegend for="translation-status/row">

1. <Ui i18n="panel.dialogEditor.approve" en="Mark this translation as approved">将此翻译标记为已审核</Ui>：该行变为只读。再次单击可重新开放编辑。
2. <Ui i18n="panel.dialogEditor.translationOutdated" en="The source text changed after this translation">原文在此翻译之后已更改</Ui>：过时翻译上的琥珀色时钟。
3. 语言代码。其工具提示显示最后一次修改的日期。

</ShotLegend>

## 审核状态 {#reset}

- 文本的任何变化都会解除审核：输入、接受的任务、替换、导入、MCP 智能体。
- 重新写入完全相同的文本不会解除审核。
- 在已审核的行上，仍可以<Ui i18n="panel.notes.addNote" en="Add a note">添加备注</Ui>。
- 导出器可以只写出已审核的翻译。参见[场景导出](/zh/scenes/graph-export)。

## 有意留空 {#empty}

空行上的对勾表示<Ui i18n="panel.dialogEditor.approveEmpty" en="Nothing to translate in this language">此语言无需翻译</Ui>：该行不再计为缺少翻译。

## 过时的翻译 {#outdated}

琥珀色时钟表示该翻译所依据的主语言文本后来发生了变化。

- 恢复为原来的文本后，时钟会消失。
- 只修改大小写、标点或空格不会使翻译过时。
- 键树可以筛选出这些键：<Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">过时的翻译</Ui>。
- 首次打开项目时，所有翻译都被视为最新。

## 相关页面 {#related}

<PageCards pages="writing/dialog-editor translation/cross-language-checks translation/pending-changes writing/keys-tree scenes/graph-export" />
