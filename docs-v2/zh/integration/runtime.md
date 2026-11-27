---
title: "LSDEDE 运行时"
description: "导出场景的执行引擎，提供 TypeScript、C#、C++ 和 GDScript 版本。"
outline: [2, 3]
verified: "2.9.1"
---

# LSDEDE 运行时

LSDEDE 加载 `lsde-blueprints` JSON，并在游戏中遍历场景的图。显示由游戏负责；运行时通过回调函数告诉游戏要显示什么。它有 TypeScript、C#、C++ 和 GDScript 版本，没有任何依赖。

## 输入 {#input}

| 文件 | 来源 |
|---|---|
| JSON 格式的场景 | [场景导出](/zh/scenes/graph-export) |
| 类型化接口 | 导出器的一个选项 |
| 各语言的文本 | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">单独写出文本</Ui> |

条件和动作会调用游戏提供给运行时的函数。

## 分工 {#roles}

| | 职责 |
|---|---|
| LSDE | 编写图，并在没有游戏的情况下重放它（[场景播放器](/zh/scenes/blueprint-reader)） |
| 运行时 | 在游戏中用真实的值遍历同一个图 |
| 游戏 | 显示对话框、选项、头像并播放配音 |

## 资源 {#resources}

- [运行时文档](https://jonlepage.github.io/LS-Dialog-Editor-Engine/)
- [面向 LLM 的完整指南](https://jonlepage.github.io/LS-Dialog-Editor-Engine/llm-full-guide.txt)
- [TypeScript 演示](https://jonlepage.github.io/LSDEDE-DEMO-TS/)
- [Unity 演示](https://jonlepage.github.io/LSDEDE-runtime/)

## 相关页面 {#related}

<PageCards pages="scenes/graph-export scenes/blueprints scenes/blueprint-reader integration/unity integration/godot" />
