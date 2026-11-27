---
title: "历史记录"
description: "文本的历史版本，按语言保存：比较，恢复全部或部分内容。"
outline: [2, 3]
verified: "2.9.1"
---

# 历史记录

每段文本都按语言保留其历史版本。这些版本保存在项目中。

## 比较和恢复 {#compare}

<DocShot id="text-history/compare" alt="当前文本与历史版本的比较，以及“关闭”和“还原”按钮" />

<ShotLegend for="text-history/compare">

1. 徽章：光标所在文本的语言及其版本数。每单击一次后退一个版本。
2. <Ui i18n="common.close" en="Close">关闭</Ui>：退出比较，不写入任何内容。
3. <Ui i18n="common.restore" en="Restore">还原</Ui>：恢复正在比较的版本。

</ShotLegend>

绿色为还原后会添加的内容，红色为会删除的内容。单击某处更改可将其排除：此时只恢复该版本的一部分。

| 徽章 | 状态 |
|---|---|
| 未点亮 | <Ui i18n="panel.dialogEditor.historyNone" en="No earlier version for this text">此文本没有更早的版本</Ui> |
| `en 3` | 英语文本有三个更早的版本 |
| `en 2/3` | 正在与第二个版本进行比较 |

## 版本的保存时机 {#when}

- 离开一段已修改的文本时：整个输入过程算作一个版本。
- 非键盘输入的写入（接受的提议、场景）：在一分钟内没有变化之后。
- 与已保存版本相同的文本不会重复保存。
- 还原也会创建一个版本，可以像其他版本一样撤销。

## 设置 {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">项目设置</Ui> → <Ui i18n="panel.projectSettings.sectionHistory" en="History">历史记录</Ui>。

<DocShot id="text-history/settings" alt="项目设置中的“历史记录”部分" />

<ShotLegend for="text-history/settings">

1. <Ui i18n="historySettings.keep" en="Keep text history">保留文本历史记录</Ui>：关闭后不再记录任何内容；已有记录保留。
2. <Ui i18n="historySettings.maxPerText" en="Versions per text">每段文本的版本数</Ui>：默认 20 个，按键和语言计算。调低此数字会立即删除最旧的版本。
3. <Ui i18n="historySettings.weightTitle" en="Weight">占用多少空间</Ui>，以及<Ui i18n="historySettings.clearAll" en="Forget everything">全部清除</Ui>，后者会清空项目的历史记录，不需确认。

</ShotLegend>

## 相关页面 {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/pending-changes settings/project-settings" />
