---
title: "备注"
description: "针对台词提出的问题或意见，不进入导出的文本，解决后归档。"
outline: [2, 3]
verified: "2.9.1"
---

# 备注

备注是针对一句台词提出的问题，放在文本旁边。它永远不会进入游戏。

## 添加备注 {#add}

1. 在[对话编辑器](/zh/writing/dialog-editor)的某一行中选中一段文字。
2. 右键单击 → <Ui i18n="panel.notes.addNote" en="Add a note">添加备注</Ui>。
3. 在<Ui i18n="feature.notes" en="Notes">备注</Ui>面板中写下问题。

备注针对该行的键和语言。已审核的翻译上也可以添加备注。

## 在编辑器中 {#editor}

<DocShot id="notes/editor" alt="编辑器中的块，标题下方显示属性中的备注和一条待处理的备注" />

<ShotLegend for="notes/editor">

1. 图标表示该键带有备注。
2. 键的 <Ui i18n="common.note" en="Note">备注</Ui> 属性：长期有效的上下文，可在[属性](/zh/writing/properties)中修改。
3. 一条待处理的备注。单击可在面板中打开它。

</ShotLegend>

## 面板 {#panel}

<DocShot id="notes/panel" alt="包含一条待处理备注的“备注”面板" />

<ShotLegend for="notes/panel">

1. 待处理备注的数量。
2. <Ui i18n="panel.notes.showResolved" en="Show resolved">显示已处理</Ui>
3. 键的路径。单击可选中该键。
4. 备注自创建以来经过的时间。
5. 引用：添加备注时该段文字的原样。
6. 备注正文，可直接修改。
7. <Ui i18n="panel.notes.resolved" en="Resolved">已处理</Ui>：备注从列表和编辑器中移除。
8. <Ui i18n="panel.notes.remove" en="Delete this note">删除此备注</Ui>，不需确认。

</ShotLegend>

- 键被重命名或移动时，备注会跟随它。
- 块中的提示在设置中调整：<Ui i18n="appSettings.permanentNotesInBlocks" en="Permanent notes under block headers">块标题下的固定备注</Ui>和<Ui i18n="appSettings.transientNotesInBlocks" en="Working notes under block headers">块标题下的工作备注</Ui>。

## 相关页面 {#related}

<PageCards pages="writing/dialog-editor writing/properties writing/keys-tree settings/app-settings" />
