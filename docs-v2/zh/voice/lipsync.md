---
title: "口型同步"
description: "录音中各个音的时刻、按音节修正、游戏的口型、.lipsync.json 文件。"
outline: [2, 3]
verified: "2.10.0"
---

# 口型同步

LSDE 计算选定录音中每个音出现的时刻；游戏根据交付的文件驱动口型动画。默认情况下，计算在本机完成，不产生费用。

## 面板 {#panel}

<DocShot id="lipsync/panel" alt="口型同步面板：录音、引擎、动画面孔、时间轴和播放" />

<ShotLegend for="lipsync/panel">

1. <Ui i18n="lipsync.take" en="Take">录音</Ui>：被分析的选定录音，按角色、语言和部分区分。
2. 为各个音定位时间的<Ui i18n="lipsync.calibration.engine" en="Engine">引擎</Ui>。<Ui i18n="lipsync.engineName.auto" en="Automatic (recommended)">自动（推荐）</Ui>会选用可用的最佳引擎。
3. 面孔和文本，播放时会动起来。
4. 时间轴：音量、词、音节、口型、呼吸。滚轮可缩放。
5. 播放、<Ui i18n="lipsync.repeat" en="Loop">循环播放</Ui>、试听速度（不影响文件）和音量。

</ShotLegend>

| 引擎 | 时刻的来源 |
|---|---|
| <Ui i18n="lipsync.engineName.provider" en="ElevenLabs — included">ElevenLabs — 已包含</Ui> | 由 ElevenLabs 随录音一起返回，不额外收费 |
| <Ui i18n="lipsync.engineName.alignment" en="ElevenLabs — standalone">ElevenLabs — 独立请求</Ui> | 付费的对齐服务，用于导入的音频；从不自动使用 |
| <Ui i18n="lipsync.engineName.nativeGuided" en="Local, using the text">本地计算，使用文本</Ui> | LSDE 的引擎，以文本为引导 |
| <Ui i18n="lipsync.engineName.nativeFree" en="Local, without the text">本地计算，不使用文本</Ui> | 只使用音频信号：精度较低，适用于任何语言 |

## 修正 {#corrections}

<DocShot id="lipsync/syllables" alt="音节列表：选中一个音节，显示其修正操作" />

<ShotLegend for="lipsync/syllables">

1. 一个音节：序号、文本、时刻和开口程度。单击可选中它，并将播放定位到该处。
2. 偏移：20 毫秒，或对该音节及其后的音节偏移 100 毫秒。最后一个按钮撤销修正。
3. 口型，用于引擎给出的口型不正确时。

</ShotLegend>

修正附着在文本上：更换引擎后修正依然保留。<Ui i18n="lipsync.correct.clearAll" en="Undo all">全部撤销</Ui>会移除该录音的所有修正。

## 校准 {#calibration}

校准作用于当前显示的台词。角色的默认值在项目设置中设置，位于其声音旁边。

| 设置 | 作用 |
|---|---|
| <Ui i18n="lipsync.calibration.blend" en="Responsiveness">响应速度</Ui> | 从一个口型过渡到另一个口型所需的时间 |
| <Ui i18n="lipsync.calibration.amplitude" en="Amplitude">幅度</Ui> | 嘴张开的程度随音量变化 |
| <Ui i18n="lipsync.calibration.closeGap" en="Close after">闭合延迟</Ui> | 静音持续多久后闭上嘴 |
| <Ui i18n="lipsync.calibration.offset" en="Offset">偏移</Ui> | 将整条轨道在时间上平移 |
| <Ui i18n="lipsync.calibration.detectHeld" en="Detect held sounds">检测延长音</Ui> | 找出异常拉长的元音 |

精细设置在<Ui i18n="lipsync.calibration.placementGroup" en="Placement">放置</Ui>和<Ui i18n="lipsync.calibration.blinkGroup" en="Gaze">眼神</Ui>下展开。

## 游戏的口型 {#mouths}

<Ui i18n="panel.projectSettings.title" en="Project settings">项目设置</Ui> → <Ui i18n="feature.voices" en="Voices">配音</Ui> → <Ui i18n="panel.projectSettings.sectionMouths" en="Mouths">口型</Ui>。

<DocShot id="lipsync/mouths" alt="“口型”部分：字典、主题、图版的导出和导入、口型网格" />

<ShotLegend for="lipsync/mouths">

1. <Ui i18n="common.dictionary" en="Dictionary">字典</Ui>：有哪些口型，以及每个口型对应哪些音。
2. <Ui i18n="common.theme" en="Theme">主题</Ui>、线条粗细和颜色：预览的画法，不影响交付的文件。
3. 图版的<Ui i18n="mouths.exportSheet" en="Export">导出</Ui>和<Ui i18n="common.import" en="Import">导入</Ui>：在绘图软件中重新绘制图版，然后再导入。
4. 一个口型：其复选框决定保留还是移除它，其对应的音列在下方。移除的口型会把它的音转给另一个口型。

</ShotLegend>

| 字典 | 用途 |
|---|---|
| <Ui i18n="mouths.dictionaryName.prestonBlair9" en="Preston Blair · 9 shapes (2D cartoon)">Preston Blair · 9 种形状（2D 卡通）</Ui> | 2D 动画；默认选项 |
| <Ui i18n="mouths.dictionaryName.ovr15" en="Meta OVRLipSync · 15 visemes (3D rigs)">Meta OVRLipSync · 15 个视位（3D 绑定）</Ui> | Unity 和 Unreal 中的 3D 角色 |
| <Ui i18n="mouths.dictionaryName.azure22" en="Azure · 22 visemes (phonetic reference)">Azure · 22 个视位（语音学参考）</Ui> | 最精细 |

## 交付的文件 {#export}

计算出的轨道保存在项目中：重新打开项目不会重新计算。引擎有新版本时，会按需重新计算一次。

音频导出时，每条已计算的录音都会在其音频旁边得到一个 `<name>.lipsync.json` 文件。该文件包含时刻、文本以及三种约定下的口型。参见[配音](/zh/voice/voices#export)。

## 相关页面 {#related}

<PageCards pages="voice/voices scenes/blueprint-reader scenes/graph-export integration/unity integration/runtime" />
