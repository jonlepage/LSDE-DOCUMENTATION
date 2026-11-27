---
title: "建议"
description: "按下触发键时在光标处打开的选择列表：键、卡片、音频标签、在两侧插入的文本。"
outline: [2, 3]
verified: "2.9.1"
---

# 建议

触发键会在光标处打开一个选择列表；选中的条目会替换输入的字符。该列表可在对话编辑器、配音和场景的块中打开。

## 列表 {#list}

<DocShot id="suggestions/list" alt="在台词末尾按 $ 键打开的列表，以及详情区块" />

<ShotLegend for="suggestions/list">

1. <Ui i18n="suggest.search" en="Filter…">筛选…</Ui>：按子序列搜索，`mnt` 可以找到 `menu.title`。
2. 插入的值：键的路径，或卡片的第一个标签。
3. 条目的详情：键在参考语言中的文本，或卡片的备注。<kbd>Ctrl</kbd> + <kbd>Space</kbd> 显示或隐藏详情。

</ShotLegend>

| 按键 | 作用 |
|---|---|
| <kbd>Enter</kbd> | 插入该条目。 |
| <kbd>Esc</kbd> | 关闭列表；输入的字符保留。 |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | 插入之后，移除该条目并恢复输入的字符。 |

## 触发器 {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">项目设置</Ui> → <Ui i18n="panel.projectSettings.sectionSuggestions" en="Suggestions">建议</Ui>。

<DocShot id="suggestions/settings" alt="项目设置中的“建议”部分，第一个触发器已展开" />

<ShotLegend for="suggestions/settings">

1. <Ui i18n="panel.projectSettings.suggestEnabledHint" en="Active">已启用</Ui>：取消勾选后，按此键不再打开任何内容。
2. 触发器的名称。
3. <Ui i18n="panel.projectSettings.suggestRowKeystroke" en="Keystroke">按键</Ui>：字符，以及必须按下的修饰键。
4. <Ui i18n="panel.projectSettings.suggestRowInsert" en="Insertion">插入</Ui>：写在条目前后的文本。
5. <Ui i18n="panel.projectSettings.suggestRowSources" en="Sources">来源</Ui>：<Ui i18n="suggest.groupProjectKeys" en="Project keys">项目的键</Ui>、<Ui i18n="suggest.audioTagsToken" en="Audio tags">音频标签</Ui>，或一个卡片类别。徽章的顺序就是列表中各组的顺序。
6. 按此键会打开列表的<Ui i18n="panel.projectSettings.suggestRowLocales" en="Languages">语言</Ui>。右键单击只保留该语言。
7. 用于调整顺序的手柄，以及删除按钮。
8. <Ui i18n="common.trigger" en="Trigger">触发器</Ui>：添加一个空的触发器。

</ShotLegend>

## 按键规则 {#matching}

- 勾选的修饰键必须按下。
- 未勾选时，<kbd>Shift</kbd> 和 <kbd>AltGr</kbd> 仍被容许：在某些键盘上，`$` 和 `{` 需要这样输入。
- 单独的 <kbd>Ctrl</kbd> 或 <kbd>Alt</kbd> 永远不会打开列表：<kbd>Ctrl</kbd> + <kbd>V</kbd> 仍然是粘贴。
- 多个触发器同时匹配时，要求最多的触发器优先，其次是列表中的第一个。

## 新项目 {#defaults}

| 按键 | 来源 | 插入 |
|---|---|---|
| `$` | <Ui i18n="suggest.groupProjectKeys" en="Project keys">项目的键</Ui> | `$t(…)` |
| `<` | 无 | `<…/>` |
| `#` | 无 | 只插入条目本身 |

“…”菜单中的<Ui i18n="common.restoreDefaults" en="Restore defaults">恢复默认值</Ui>会恢复这三个触发器。

## 细节 {#good-to-know}

- 没有标签或已停用的卡片不会出现在列表中。
- 勾选了所有语言时，之后添加的语言也会被勾选。
- 触发器保存在项目中。是否显示详情是个人设置：应用设置中的<Ui i18n="appSettings.suggestionDetails" en="Details during a suggestion">建议时显示详情</Ui>。

## 相关页面 {#related}

<PageCards pages="writing/dialog-editor writing/variables writing/keys-tree voice/voices settings/project-settings settings/app-settings" />
