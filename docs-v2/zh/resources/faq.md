---
title: "常见问题"
description: "简短回答：项目文件、游戏文件、LLM、配音、界面、许可证。"
outline: [2, 3]
verified: "2.9.1"
---

# 常见问题

## 项目 {#project}

### `.lsde` 文件包含什么？ {#lsde-file}

整个项目：键、文本、属性、场景、项目设置、图片和配音录音。个人偏好设置和 API 密钥永远不会保存在其中。参见[项目文件](/zh/getting-started/project-file)。

### 可以用 Git 管理项目吗？ {#git}

可以。<Ui i18n="appSettings.projectFolderMirror" en="Unpacked copy">解压副本</Ui>会在每次保存时把项目另外写成一个文件夹。参见[项目文件](/zh/getting-started/project-file#git)。

### V1 的项目能打开吗？ {#v1}

能，打开时会进行转换；原始文件永远不会被修改。参见[V1 项目](/zh/getting-started/v1-projects)。

### LSDE 会不加提示地写入游戏文件吗？ {#game-files}

不会。它只在导出时写入：单击按钮、<kbd>Ctrl</kbd> + <kbd>E</kbd>，或设置为保存时运行的导出器。参见[本地化](/zh/translation/localization)。

## LLM {#llm}

### 支持哪些 LLM 提供商？ {#providers}

OpenAI、Anthropic、Google Gemini、Mistral AI、DeepSeek 和 Ollama。没有 API 密钥时，由免费的聊天服务回答。参见[LLM 提供商](/zh/ai/llm-providers)。

### 我的 API 密钥保存在哪里？ {#api-keys}

保存在您本机的 Windows 凭据存储中。它们永远不会随 `.lsde` 一起传递。

### LLM 的回答会覆盖文本吗？ {#llm-writes}

不会。回答会成为一条提议，只有在<Ui i18n="common.accept" en="Accept">接受</Ui>之后才会写入。参见[待处理更改](/zh/translation/pending-changes)。

### 如何保护已审阅的翻译？ {#protect}

将其审核通过：该行变为只读，LLM 任务也会跳过它。参见[审核](/zh/translation/translation-status)。

## 配音 {#voices}

### 支持哪些配音提供商？ {#voice-providers}

ElevenLabs，以及任何兼容 OpenAI 语音合成 API 的服务器。参见[配音](/zh/voice/voices)。

### 多个角色可以说同一句台词吗？ {#cast}

可以。每个被分配的角色都有自己的录音，由游戏决定谁来说。

## 界面 {#interface}

### 如何更改界面语言？ {#ui-language}

界面跟随第 1 种工作语言。<kbd>F1</kbd> 互换两种工作语言。

### 在哪里查看所有快捷键？ {#shortcuts}

<Ui i18n="common.help" en="Help">帮助</Ui> → <Ui i18n="feature.shortcuts" en="Keyboard shortcuts">键盘快捷键</Ui>，或[快捷键](/zh/resources/shortcuts)页面。

## 许可证 {#license}

### 可以试用 LSDE 吗？ {#trial}

可以：免费试用 20 天，每台设备一次。参见[许可证](/zh/getting-started/license)。

### 更新期结束后会怎样？ {#updates-end}

更新期内发布的版本可以终身使用。更新的版本需要续期。

### LSDE 在哪些系统上运行？ {#platforms}

Windows。

## 相关页面 {#related}

<PageCards pages="getting-started/introduction getting-started/project-file getting-started/license resources/good-practices resources/shortcuts" />
