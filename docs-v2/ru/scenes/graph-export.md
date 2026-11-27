---
title: "Экспорт сцен"
description: "Экспортёры: папка, содержимое (языки, аудио, сцены, типизированные ключи), запуск, формат JSON сцен."
outline: [2, 3]
verified: "2.9.1"
---

# Экспорт сцен

Экспортёр записывает файлы игры в папку: тексты, аудио, сцены и типизированные ключи. В проекте их может быть несколько, и каждая система пишет в свою подпапку: `localization/`, `voices/`, `blueprints/`.

<Ui i18n="panel.projectSettings.title" en="Project settings">Настройки проекта</Ui> → <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">Экспортёры</Ui>. <kbd>Ctrl</kbd> + <kbd>E</kbd> запускает все готовые экспортёры.

## Экспортёр {#exporter}

<DocShot id="graph-export/exporter" alt="Раскрытая карточка экспортёра: папка, что экспортируется, когда, создаваемые файлы" />

<ShotLegend for="graph-export/exporter">

1. Зелёная галочка означает, что экспортёр готов; флажок включает его. Справа: вверх, вниз, дублировать, удалить.
2. <Ui i18n="common.folder" en="Folder">Папка</Ui> назначения в репозитории игры.
3. <Ui i18n="panel.projectSettings.exporterApprovedOnly" en="Approved translations only">Только утверждённые переводы</Ui>: экспортирует только утверждённые переводы.
4. <Ui i18n="panel.projectSettings.exporterBlueprintGraphFiles" en="Scenes">Сцены</Ui>: граф сцен; блок раскрывается на свои настройки.
5. <Ui i18n="panel.projectSettings.exporterTypedKeys" en="Typed keys">Типизированные ключи</Ui>: файл констант, по одной на ключ, для кода игры.
6. <Ui i18n="common.onEverySave" en="On every save">При каждом сохранении</Ui>: экспорт при каждом сохранении проекта.
7. <Ui i18n="panel.projectSettings.exporterRunsWithHeaderButton" en="With the Export button">С кнопкой «Экспорт»</Ui>: кнопка в заголовке запускает этот экспортёр.
8. <Ui i18n="panel.projectSettings.exporterPreview" en="Files produced">Создаваемые файлы</Ui>: что запишет экспорт, ещё до запуска.
9. <Ui i18n="common.export" en="Export">Экспортировать</Ui> записывает отмеченное, не сохраняя проект. <Ui i18n="common.exportAs" en="Export as…">Экспортировать как…</Ui> пишет в другую папку, для пробы.

</ShotLegend>

Остальное содержимое отмечается так же: <Ui i18n="panel.projectSettings.exporterLocalizationFiles" en="Language files">Файлы языков</Ui> ([Локализация](/ru/translation/localization)), <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">Аудиофайлы</Ui> ([Озвучка](/ru/voice/voices)).

## Настройки сцен {#scenes}

<DocShot id="graph-export/scenes-block" alt="Раскрытый блок сцен: разбиение, формат, соглашение об именовании, содержимое, типизированный интерфейс" width="380px" />

| Настройка | Значения |
|---|---|
| <Ui i18n="panel.projectSettings.exporterFileMode" en="File split">Разбиение</Ui> | <Ui i18n="panel.projectSettings.exporterFileModeSingle" en="A single file">Один файл</Ui>, <Ui i18n="panel.projectSettings.exporterFileModePerScene" en="One file per scene">По файлу на сцену</Ui> |
| <Ui i18n="panel.projectSettings.exporterConvention" en="Naming convention">Соглашение об именовании</Ui> | <Ui i18n="panel.projectSettings.exporterConventionAsIs" en="As is">Как есть</Ui> сохраняет пути дерева; остальные задают регистр |
| <Ui i18n="panel.projectSettings.exporterBpContent" en="Content">Содержимое</Ui> | Тексты реплик, имена, свойства блоков, заметки команды, JSON Schema |
| Файлы | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">Записывать тексты отдельно</Ui>, <Ui i18n="panel.projectSettings.exporterBpMinified" en="Minified">Минифицировано</Ui> |
| <Ui i18n="panel.projectSettings.exporterBpInterface" en="Typed interface">Типизированный интерфейс</Ui> | TypeScript, C#, GDScript, C++ или Luau: компилятор игры проверяет упомянутые сцены |

## Формат {#format}

Файл сцен представляет собой JSON в формате `lsde-blueprints`:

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

| Поле | Содержимое |
|---|---|
| `cards` | Упомянутые карточки с именем экспорта и ролью |
| `scenes[].id` | Идентификатор сцены, не меняется при переименовании: именно его хранит код |
| `blocks[]` | Каждый блок: ключ, тип, состав, текст по языкам и выходы `next` |

Тексты сцен попадают и в файлы языков, в пространство имён `__blueprints__`.

## Связанные страницы {#related}

<PageCards pages="scenes/blueprints translation/localization voice/voices settings/project-settings integration/runtime" />
