---
title: "最佳实践"
description: "键的命名、可翻译的文本、给译者和 LLM 的上下文、与游戏代码仓库一起维护的项目。"
outline: [2, 3]
verified: "2.9.1"
---

# 最佳实践

## 键 {#keys}

- 路径不看代码也能读懂：`ui.menus.new_game.label`。<Ui i18n="task.fill" en="Fill in">填写</Ui>任务会利用它来写出文本。
- 第一段是命名空间：它会成为语言文件。参见[键的命名](/zh/writing/key-naming)。
- 在代码中完整写出键：`` t(`items.${id}.name`) `` 无法被[扫描器](/zh/translation/code-scan)发现。用一张表把每个值对应到完整的键，可以保留这种关联。
- 名称唯一的数据字段（例如 `i18nKey`）可以用表达式找到；`key` 则可能指任何东西。

| 应避免 | 问题 |
|---|---|
| `game.events.001` | 太含糊：这个事件用在哪里？ |
| `scenes.scenes_harbor.intro` | 路径出现重复 |
| `ui.menus.new_game_label` | 最后一段混合了两种信息 |

## 文本 {#writing}

- 每个键一句完整的话：不要把两个键拼接起来，也不要用 `split()` 切分文本。不同语言的词序各不相同。
- 文本脱离界面也能看懂：用“继续前往付款”，而不是“点击这里”。
- 使用具名的占位标记，用 `{{count}}` 而不是 `{0}`。标签应带有标识符（`<img id=1/>`），而不是样式。
- 通用文本中不要使用习语或双关语。
- 复数和性别用变体（`_one`、`_female`）表达，不要写在代码中：每种语言都会写出自己的所有形式。参见[上下文](/zh/writing/contexts)。

## 上下文 {#context}

| 载体 | 内容 |
|---|---|
| [备注](/zh/writing/notes) | 发生了什么，以及台词的语气 |
| [属性](/zh/writing/properties) | 显示上的限制、一张界面截图 |
| [卡片](/zh/writing/variables) | 角色及其说话方式 |
| [自定义任务](/zh/ai/llm-tasks#custom) | 附加在 LLM 请求中的上下文 |

## 项目和代码仓库 {#project}

- 把 `.lsde` 放在游戏的代码仓库中，并勾选<Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">解压副本</Ui>，以便在 Git 中查看差异。
- 将导出器设置为保存时运行：游戏文件会与项目保持同步。参见[场景导出](/zh/scenes/graph-export)。
- 开启[语言间不一致](/zh/translation/cross-language-checks)监视：丢失的令牌在进入游戏之前就能发现。
- 将已审阅的翻译审核通过：它们就不会再被误改。参见[审核](/zh/translation/translation-status)。
- 在创建扫描器报告为缺少的键之前，先重新导入游戏文件。

## 相关页面 {#related}

<PageCards pages="writing/key-naming writing/contexts writing/notes translation/code-scan translation/cross-language-checks" />
