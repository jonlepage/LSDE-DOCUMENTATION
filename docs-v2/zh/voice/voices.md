---
title: "配音"
description: "角色的声音、台词的角色分配、生成的录音、声音处理、音频导出。"
outline: [2, 3]
verified: "2.10.0"
---

# 配音

分配给某个键的每个角色都用自己的声音说出文本；由游戏在运行时决定谁来说。声音来自 ElevenLabs 或兼容 OpenAI 的服务器，使用您自己的密钥。

## 角色的声音 {#character}

<Ui i18n="panel.projectSettings.title" en="Project settings">项目设置</Ui> → <Ui i18n="feature.voices" en="Voices">配音</Ui> → <Ui i18n="panel.voiceSettings.actorVoices" en="Character voices">角色的声音</Ui>。

<DocShot id="voices/character-voice" alt="角色的声音：展开一个角色，显示其声音、速度和表演指令" />

<ShotLegend for="voices/character-voice">

1. 选定的声音，或<Ui i18n="common.noVoice" en="No voice">无声音</Ui>。
2. 声音，从提供商的列表中选择，或输入其标识符。
3. <Ui i18n="panel.voices.speed" en="Speed">速度</Ui>：`1` 是模型的自然语速。
4. <Ui i18n="panel.voices.instructions" en="Instructions">指令</Ui>：随文本一起发送的表演指令，供能读取它的模型使用。

</ShotLegend>

- <Ui i18n="common.processing" en="Processing">处理</Ui>汇集了声音的滤镜：音高、均衡器、混响、回声…
- 语言标签页用于为每种语言设置一个声音。未设置的语言继承主语言的设置。
- 试听行可以在把声音分配给整个角色之前，先录制一段样本。
- 每个提供商保留各自的设置；切换回某个提供商时，其设置会恢复。

## 面板 {#panel}

<DocShot id="voices/panel" alt="一句台词的配音面板：已分配一个角色，英语已录制" />

<ShotLegend for="voices/panel">

1. 角色。单击可为此键分配或移除一个角色。
2. 一种语言：<Ui i18n="panel.voices.localeCount" en="1 line(s) to record">1 句台词待录制</Ui>，以及选定录音的进度。
3. 一个角色的行，显示文本的开头。
4. 该角色仅用于这句台词的声音。
5. 该角色仅用于这句台词的处理。

</ShotLegend>

- 对于场景中的台词，角色分配取自画布中该块的设置。
- 强调色细线表示这句台词有专属的设置。<Ui i18n="panel.voices.restoreDefaults" en="Back to this character's project default">恢复此角色的项目默认值</Ui>会清除它。
- 选中文件夹时，面板列出其中所有键的选定录音。<Ui i18n="panel.voices.playFolder" en="Play the whole scene, in order">按顺序播放整个场景</Ui>会连续播放它们。

## 录音 {#takes}

<DocShot id="voices/take" alt="文本的一个部分及其录音：生成按钮、波形、录音的生成参数" />

<ShotLegend for="voices/take">

1. <Ui i18n="panel.voices.generate" en="Generate this part">生成此部分</Ui>：调用一次提供商，如果提供商收费则会计费。
2. <Ui i18n="panel.voices.improveForSpeech" en="Improve for TTS">优化用于 TTS</Ui>：由一个 LLM 任务改写文本以便朗读。键的文本不变。
3. <Ui i18n="panel.voices.importTake" en="Import an audio file for this chunk">为此片段导入音频文件</Ui>：在其他地方录制的音频。
4. <Ui i18n="panel.voices.acceptTake" en="Check the take that ships to the game">勾选要发布到游戏中的录音</Ui>。之后依次是录音的编号、日期、时长、大小和生成参数。
5. 播放录音，包含其处理效果。

</ShotLegend>

- 录音永远不会被修改：需要时生成新的录音。
- 第一条录音会被自动选定。
- 勾选多条录音时，它们是变体：游戏会随机选取一条。
- 长文本会在标记处切分为多个部分，每个部分有自己的录音。属于[不发音](/zh/writing/variables#category)类别的令牌不会切分文本：它们会从朗读的文本中移除。

当选定的录音与重新生成后将听到的内容不再一致时，它会变为<Ui i18n="panel.voices.outdated" en="outdated">已过时</Ui>。角色标题的工具提示会列出原因：

| 原因 | 说明 |
|---|---|
| <Ui i18n="panel.voices.stale" en="text changed">文本已修改</Ui> | 录音之后，台词的文本发生了变化。 |
| `Lise → Harry` | 该角色在此提供商处的声音已不同。 |
| <Ui i18n="panel.voices.pronunciationOutdated" en="pronunciation changed">发音已更改</Ui> | 该语言的某条发音与录音不符。 |

- 选中文件夹时，过时的键会显示警示，语言标题会统计过时录音的数量。
- 在选定录音的生成参数中，角色已不再使用的声音以橙色显示。
- 更换提供商、模型或调整滑块都不会使录音过时。导入的录音永远不会因声音而过时。

## 语音上下文 {#voice-context}

拆分成多个键的场景，语调会不连贯：每句台词都是单独发送给提供商的。语音上下文会随每条录音一起发送紧接在前面说出的文本。声音会读取这些文本来调整语调，但不会把它们说出来。

在[属性](/zh/writing/properties)面板中勾选文件夹的<Ui i18n="metaField.voiceContext" en="Voice context">语音上下文</Ui>属性。它适用于该文件夹中的所有键；每个键仍保留自己的录音。

| 位置 | 什么算“前面” |
|---|---|
| 在文件夹中 | 按键树顺序排在前面的键。 |
| 在场景中 | 沿连接向上游追溯到的台词。在选项之后，从选择块开始向上追溯。 |
| 对于第 2 部分及之后 | 前面的文本，然后是同一个键的前几个部分。 |

- 上下文会一直向前追溯，直到凑够至少 15 个字符，最近的台词优先。
- 令牌会被移除：上下文是声音实际说出的文本。
- 某个部分底部的星号表示将发送上下文；其工具提示会显示上下文内容。所选模型拒绝上下文时，星号变为橙色。

::: warning 拒绝上下文的模型
在 ElevenLabs 中，`eleven_v3` 和 `eleven_v3_conversational` 拒绝上下文；兼容 OpenAI 的服务器从不接收上下文。此时录音会在不带上下文的情况下生成，之前会显示一条警告，并提供<Ui i18n="panel.voices.precedingContextWarningSilence" en="Don't warn again in this project">在此项目中不再提醒</Ui>。
:::

## 发音 {#pronunciations}

右键单击一个词，可以为整种语言教给声音另一种发音；书面文本不变。完整列表：<Ui i18n="panel.voices.pronunciations" en="Pronunciations of this language">此语言的发音</Ui>。

## 音频导出 {#export}

选定的录音通过勾选了<Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">音频文件</Ui>的导出器导出。<Ui i18n="panel.projectSettings.exporterVoiceNaming" en="File naming">文件命名</Ui>决定每个文件的名称。参见[场景导出](/zh/scenes/graph-export)。

- 声音连同其处理效果一起导出。
- 已写出且未改变的文件不会重新写入。
- Professional、Enterprise 和 Education 方案包含音频导出。

录音保存在 `.lsde` 中。在[LLM 提供商](/zh/ai/llm-providers)中选择提供商。

## 相关页面 {#related}

<PageCards pages="voice/lipsync writing/variables scenes/blueprints scenes/graph-export ai/llm-providers" />
