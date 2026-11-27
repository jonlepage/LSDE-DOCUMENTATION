---
title: "搜索"
description: "在对话编辑器中搜索：区分大小写、全字匹配、正则表达式、提议的替换。"
outline: [2, 3]
verified: "2.9.1"
---

# 搜索

搜索的范围是编辑器显示的内容：选中的文件夹和可见的语言。要搜索整个项目，请使用[键树](/zh/writing/keys-tree)的搜索。

<kbd>Ctrl</kbd> + <kbd>F</kbd> 打开搜索；<kbd>Alt</kbd> + <kbd>F</kbd> 打开搜索并展开替换。

## 搜索框 {#hud}

<DocShot id="search-replace/hud" alt="在编辑器上打开的搜索框，文本中的匹配项已高亮" />

<ShotLegend for="search-replace/hud">

1. <Ui i18n="common.search" en="Search…">搜索…</Ui>：匹配项在台词中高亮显示。
2. 当前匹配项的位置和总数。
3. <Ui i18n="common.matchCase" en="Match case">区分大小写</Ui>、<Ui i18n="panel.search.wholeWord" en="Whole word">全字匹配</Ui>、<Ui i18n="common.regularExpression" en="Regular expression">正则表达式</Ui>。
4. <Ui i18n="panel.search.previous" en="Previous match">上一个匹配项</Ui>、<Ui i18n="panel.search.next" en="Next match">下一个匹配项</Ui>、<Ui i18n="panel.search.close" en="Close search">关闭搜索</Ui>。
5. <Ui i18n="panel.search.toggleReplace" en="Show replace">显示替换</Ui>：展开替换行。
6. <Ui i18n="panel.search.replacePlaceholder" en="Replace with…">替换为…</Ui>：替换后的文本。
7. <Ui i18n="panel.search.replace" en="Propose replacing this match">提议替换此匹配项</Ui>、<Ui i18n="panel.search.replaceAll" en="Propose replacing every match">提议替换所有匹配项</Ui>。

</ShotLegend>

| 按键 | 作用 |
|---|---|
| <kbd>Enter</kbd> | 下一个匹配项 |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | 上一个匹配项 |
| <kbd>Esc</kbd> | 关闭搜索 |

## 替换 {#proposal}

替换不会直接写入：每个受影响的文本都会按语言逐一收到一条提议。

<DocShot id="search-replace/proposal" alt="替换提议：当前文本、提议的替换、“拒绝”和“接受”按钮" />

<ShotLegend for="search-replace/proposal">

1. <Ui i18n="panel.dialogEditor.taskSource" en="Current text">当前文本</Ui>：项目中现有的文本。
2. <Ui i18n="panel.dialogEditor.replaceProposal" en="Proposed replacement">提议的替换</Ui>：红色为删除的内容，绿色为新增的内容。
3. <Ui i18n="common.refuse" en="Refuse">拒绝</Ui>：文本保持不变。
4. <Ui i18n="common.accept" en="Accept">接受</Ui>：替换写入项目。

</ShotLegend>

参见[待处理更改](/zh/translation/pending-changes)。

## 限制 {#good-to-know}

- 替换内容按字面处理，使用正则表达式时也是如此：`$1` 就写成 `$1`。
- 被 LLM 任务占用的键会被跳过，并单独计数。
- 超过 2000 个匹配项时，计数会带一个 `+`，但所有匹配项都会被替换。

## 相关页面 {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/pending-changes writing/text-history" />
