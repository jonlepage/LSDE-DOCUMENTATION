---
title: "键的命名"
description: "键路径的规则：创建时拒绝，导入时容忍，导出时阻止。"
outline: [2, 3]
verified: "2.9.1"
---

# 键的命名

键的路径就是它的标识符：游戏代码正是通过它来调用键。

```text
menu.options.audio
│    │       └─ 键
│    └───────── 一个文件夹
└────────────── 命名空间
```

- 放在根级的键没有命名空间：导出时会提示这一点。
- `__blueprints__` 文件夹保留给场景使用。

## 创建时拒绝 {#refused}

<DocShot id="key-naming/refused-path" alt="“新建键”窗口中被拒绝的路径" />

输入路径时 <Zone for="key-naming/refused-path" n="1" />，拒绝的原因显示在下方 <Zone for="key-naming/refused-path" n="2" />。

| 拒绝原因 | 示例 |
|---|---|
| 两个连续的点 | `menu..audio` |
| 开头或结尾是点 | `.menu`、`menu.` |
| 两端或点的两侧有空格 | `menu. audio` |
| 不可见字符 | 从电子表格粘贴来的不间断空格 |
| 超过 512 个字符 | |
| 父级已经是一个键 | `menu.audio` 带有文本时的 `menu.audio.volume` |
| 路径已存在，仅大小写不同也算 | `Menu.Audio` 和 `menu.audio` |
| 命名空间中含有：`< > : " / \ \| ? *` | `ui:menu` |
| Windows 保留的名称 | `con`、`aux`、`nul`、`com1`、`lpt1` |

::: warning 避免的数据丢失
- 父级已经是键：以嵌套对象导出时，父级的文本会丢失。
- 大小写：在 Windows 和 macOS 上，`main.json` 和 `Main.json` 是同一个文件。
:::

## 导入和导出 {#import-export}

| 时机 | 有问题的路径 |
|---|---|
| 创建 | 拒绝，并给出原因。 |
| 导入 | 接受并提示，以免丢失任何文本。只有空段会被舍弃。 |
| 导出 | 当一个文件会覆盖另一个文件时阻止导出。 |

## 约定 {#conventions}

- 按位置命名，而不是按文本命名：文本变化后，`menu.pause.resume` 依然准确。
- 只使用一种大小写风格：有些引擎会混淆 `Start` 和 `start`。

重命名键不会修改游戏代码。参见[代码扫描器](/zh/translation/code-scan)。

## 相关页面 {#related}

<PageCards pages="writing/keys-tree translation/localization translation/code-scan resources/good-practices" />
