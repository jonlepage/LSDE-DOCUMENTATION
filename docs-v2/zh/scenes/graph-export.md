---
title: "场景导出"
description: "导出器：文件夹、内容（语言、音频、场景、类型化的键）、触发方式、场景的 JSON 格式。"
outline: [2, 3]
verified: "2.9.1"
---

# 场景导出

导出器把游戏文件写入一个文件夹：文本、音频、场景和类型化的键。一个项目可以有多个导出器，每个系统写入自己的子文件夹：`localization/`、`voices/`、`blueprints/`。

<Ui i18n="panel.projectSettings.title" en="Project settings">项目设置</Ui> → <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">导出器</Ui>。<kbd>Ctrl</kbd> + <kbd>E</kbd> 运行所有已就绪的导出器。

## 导出器 {#exporter}

<DocShot id="graph-export/exporter" alt="展开的导出器卡片：文件夹、导出的内容、导出的时机、生成的文件" />

<ShotLegend for="graph-export/exporter">

1. 绿色对勾表示导出器已就绪；复选框用于启用它。右侧：上移、下移、复制、删除。
2. 目标<Ui i18n="common.folder" en="Folder">文件夹</Ui>，位于游戏的代码仓库中。
3. <Ui i18n="panel.projectSettings.exporterApprovedOnly" en="Approved translations only">仅已审核的翻译</Ui>：只导出已审核的翻译。
4. <Ui i18n="panel.projectSettings.exporterBlueprintGraphFiles" en="Scenes">场景</Ui>：场景的图；此项可展开以显示其设置。
5. <Ui i18n="panel.projectSettings.exporterTypedKeys" en="Typed keys">类型化的键</Ui>：一个常量文件，每个键一个常量，供游戏代码使用。
6. <Ui i18n="common.onEverySave" en="On every save">每次保存时</Ui>：每次保存项目时都导出。
7. <Ui i18n="panel.projectSettings.exporterRunsWithHeaderButton" en="With the Export button">随导出按钮运行</Ui>：标题栏中的按钮会运行此导出器。
8. <Ui i18n="panel.projectSettings.exporterPreview" en="Files produced">生成的文件</Ui>：运行之前显示导出将写出的内容。
9. <Ui i18n="common.export" en="Export">导出</Ui>：写出已勾选的内容，不保存项目。<Ui i18n="common.exportAs" en="Export as…">导出为…</Ui>写入另一个文件夹，用于试验。

</ShotLegend>

其他内容以同样的方式勾选：<Ui i18n="panel.projectSettings.exporterLocalizationFiles" en="Language files">语言文件</Ui>（[本地化](/zh/translation/localization)）、<Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">音频文件</Ui>（[配音](/zh/voice/voices)）。

## 场景的设置 {#scenes}

<DocShot id="graph-export/scenes-block" alt="展开的“场景”项：文件拆分、格式、命名约定、内容、类型化接口" width="380px" />

| 设置 | 值 |
|---|---|
| <Ui i18n="panel.projectSettings.exporterFileMode" en="File split">文件拆分</Ui> | <Ui i18n="panel.projectSettings.exporterFileModeSingle" en="A single file">单个文件</Ui>、<Ui i18n="panel.projectSettings.exporterFileModePerScene" en="One file per scene">每个场景一个文件</Ui> |
| <Ui i18n="panel.projectSettings.exporterConvention" en="Naming convention">命名约定</Ui> | <Ui i18n="panel.projectSettings.exporterConventionAsIs" en="As is">原样</Ui>保留树中的路径；其他选项会强制使用某种大小写风格 |
| <Ui i18n="panel.projectSettings.exporterBpContent" en="Content">内容</Ui> | 台词文本、名称、块属性、团队备注、JSON Schema |
| 文件 | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">单独写出文本</Ui>、<Ui i18n="panel.projectSettings.exporterBpMinified" en="Minified">精简</Ui> |
| <Ui i18n="panel.projectSettings.exporterBpInterface" en="Typed interface">类型化接口</Ui> | TypeScript、C#、GDScript、C++ 或 Luau：游戏的编译器会检查引用的场景 |

## 格式 {#format}

场景文件是 `lsde-blueprints` 格式的 JSON：

```json
{
  "format": "lsde-blueprints",
  "version": 1,
  "locales": ["en", "fr"],
  "referenceLocale": "en",
  "cards": [{ "id": "var1", "name": "a1", "role": "characters" }],
  "scenes": [{
    "scene": "intro",
    "id": "sc_x1y2z3",
    "start": "DIALOG-001",
    "blocks": [{
      "id": "DIALOG-001",
      "key": "__blueprints__.intro.DIALOG-001",
      "type": "dialog",
      "actors": ["var1"],
      "text": { "en": "Hello.", "fr": "Bonjour." },
      "next": [{ "port": "out", "to": "CHOICE-001", "toPort": "in" }]
    }]
  }]
}
```

| 字段 | 内容 |
|---|---|
| `cards` | 被引用的卡片，及其导出名称和用途 |
| `scenes[].id` | 场景的标识符，重命名场景时保持不变：代码记住的就是它 |
| `blocks[]` | 每个块：键、类型、演员表、各语言的文本以及 `next` 出口 |

场景的文本也会写入语言文件，位于 `__blueprints__` 命名空间下。

## 相关页面 {#related}

<PageCards pages="scenes/blueprints translation/localization voice/voices settings/project-settings integration/runtime" />
