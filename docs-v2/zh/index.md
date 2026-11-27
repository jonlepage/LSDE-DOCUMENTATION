---
layout: home

title: "LSDE — LS-Dialog Editor 官方文档"
# 标题中已包含产品名称：站点后缀会在标签页和搜索结果中重复。
titleTemplate: false
description: "在一个软件中编写、翻译游戏的全部文本并为其配音：分步指南，以及 LSDE 2 每个界面的参考。"

hero:
  name: "LSDE"
  text: "编写与翻译都忠于原意的对话编辑器"
  tagline: "您的市场不止于您的语言。LSDE 编写您的场景、翻译场景、生成配音并检测不一致之处。项目始终由您掌控。"
  image:
    src: /brand/lsde-hero.webp
    alt: "LS-Dialog Editor"
  actions:
    - theme: brand
      text: "开始使用"
      link: /zh/getting-started/introduction
    - theme: alt
      text: "下载 LSDE"
      link: https://lepasoft.com/zh/software/ls-dialog-editor#download

features:
  - icon:
      src: /icons/rendering.svg
    title: "写作"
    details: "游戏的键以树形排列，每句台词的所有语言并排编写。"
    link: /zh/writing/keys-tree
  - icon:
      src: /icons/blueprint.svg
    title: "场景"
    details: "对话、选择、条件和动作块在画布上相互连接，然后像在游戏中一样重放。"
    link: /zh/scenes/blueprints
  - icon:
      src: /icons/translation.svg
    title: "翻译"
    details: "LLM 的每条提议都要经过审阅才能进入项目，已审核的翻译不会再被意外修改。"
    link: /zh/translation/translate-with-llm
  - icon:
      src: /icons/importexport.svg
    title: "导入和导出"
    details: "LSDE 读取并重新写出游戏的翻译文件：i18next、Unity、Godot、CSV 等。"
    link: /zh/translation/localization
  - icon:
      src: /icons/diagnostic.svg
    title: "语言间不一致"
    details: "丢失了令牌或标签的翻译会在进入游戏之前被标出。"
    link: /zh/translation/cross-language-checks
  - icon:
      src: /icons/codebase.svg
    title: "游戏代码"
    details: "扫描器找出每个键在源代码中的使用位置，哪些键缺失，哪些键已不再使用。"
    link: /zh/translation/code-scan
  - icon:
      src: /icons/voice.svg
    title: "配音"
    details: "为每句台词生成或导入录音，然后让角色的口型与声音同步。"
    link: /zh/voice/voices
  - icon:
      src: /icons/agents.svg
    title: "LLM 与智能体"
    details: "使用您自己的 LLM 密钥，或让 Claude、Cursor 等智能体在打开的项目中工作。"
    link: /zh/ai/llm-providers
  - icon:
      src: /icons/runtime.svg
    title: "集成"
    details: "LSDEDE 运行时在游戏中播放场景，lsde:// 链接可以从引擎中直接打开 LSDE 中对应的场景。"
    link: /zh/integration/runtime
---
