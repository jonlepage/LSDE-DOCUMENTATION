---
title: "Сканер кода"
description: "Сканирование кода игры: вызовы ключей, отсутствующие ключи, неиспользуемые ключи, жёстко заданный текст."
outline: [2, 3]
verified: "2.9.1"
---

# Сканер кода

Сканер читает исходный код игры с помощью регулярных выражений и сравнивает его с ключами проекта. Он никогда не меняет код. Он входит в тарифы Professional, Enterprise и Education.

## Настройки {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">Настройки проекта</Ui> → <Ui i18n="feature.codeScan" en="Code scanner">Сканер кода</Ui> → <Ui i18n="codeScanSettings.sourceTitle" en="Source folder">Папка с исходным кодом</Ui>:

| Настройка | Значение |
|---|---|
| <Ui i18n="codeScanSettings.root" en="Folder path">Путь к папке</Ui> | Корень кода игры |
| <Ui i18n="codeScanSettings.exclude" en="Excluded folders">Исключённые папки</Ui> | По умолчанию `node_modules`, `.git`, `dist` и другие |
| <Ui i18n="codeScanSettings.extensions" en="Scanned extensions">Сканируемые расширения</Ui> | Лучше ограничить языками игры |

Сканирование запускается через секунду после каждого изменения настройки. После правки кода <Ui i18n="codeScan.rescan" en="Rescan now">Пересканировать сейчас</Ui> перечитывает диск.

<DocShot id="code-scan/patterns" alt="Редактор выражений сканера: список слева, выражение i18next справа" />

<ShotLegend for="code-scan/patterns">

1. Выражения проекта. Метка `I18N` ищет ключи, `RAW` ищет жёстко заданный текст; серое выражение отключено.
2. <Ui i18n="common.regularExpression" en="Regular expression">Регулярное выражение</Ui>, раскрашенное по группам.
3. <Ui i18n="codeScanSettings.reject" en="Reject when the line">Отклонять, если строка</Ui>: отбрасывает совпадение по его строке, по умолчанию комментарии.
4. <Ui i18n="codeScanSettings.groupsTitle" en="Group assignment">Назначение групп</Ui>: какая группа содержит ключ, текст по умолчанию и пространство имён. Именованные группы `?<key>`, `?<value>` и `?<namespace>` описывают себя сами.
5. <Ui i18n="codeScanSettings.testTitle" en="Test">Проба</Ui>: вставьте код, чтобы проверить выражение.

</ShotLegend>

`+` добавляет пустое выражение или шаблон: i18next, Godot, C#, Lua, Roblox, JSX.

## Ссылки {#references}

<DocShot id="code-scan/references" alt="Панель сканера в режиме ссылок: вызовы четырёх ключей в одном файле" />

<ShotLegend for="code-scan/references">

1. Четыре режима: <Ui i18n="codeScan.modeReferences" en="References in code">Ссылки в коде</Ui>, <Ui i18n="codeScan.modeMissing" en="Keys missing from the project">Ключи, отсутствующие в проекте</Ui>, <Ui i18n="codeScan.modeOrphans" en="Keys no code calls">Ключи, которые не вызывает никакой код</Ui>, <Ui i18n="common.hardcodedText" en="Hardcoded text">Жёстко заданный текст</Ui>.
2. Охват: <Ui i18n="codeScan.scopeCurrentKey" en="Current key and its descendants">Текущий ключ и его потомки</Ui>, <Ui i18n="codeScan.scopeWholeProject" en="Whole project">Весь проект</Ui>.
3. Итог последнего сканирования и <Ui i18n="codeScan.rescan" en="Rescan now">Пересканировать сейчас</Ui>.
4. Строка кода и найденный ключ. Щелчок выбирает ключ в дереве.
5. <Ui i18n="codeScan.ignore" en="Stop showing this">Больше не показывать</Ui>: убирает ложное срабатывание.
6. <Ui i18n="codeScan.revealFile" en="Reveal file">Показать файл</Ui> в проводнике Windows.

</ShotLegend>

- Вызов без пространства имён, `t('menu.main.start')`, находит ключ `ui.menu.main.start`.
- Щелчок по строке кода открывает файл во внешнем редакторе, заданном в настройках приложения.

## Отсутствующие ключи {#missing}

<DocShot id="code-scan/missing" alt="Режим отсутствующих ключей: два ключа, вызываемых кодом, готовы к созданию в пространстве ui" />

<ShotLegend for="code-scan/missing">

1. <Ui i18n="codeScan.selectAll" en="Select all">Выбрать всё</Ui>. У каждого ключа есть и свой флажок.
2. <Ui i18n="codeScan.createUnder" en="Create under">Создать в</Ui>: пространство имён, которое ставится перед путём, найденным в коде.
3. <Ui i18n="codeScan.createSelected" en="Create 2 key(s)">Создать ключи (2)</Ui> создаёт выбранные ключи.
4. Путь, который будет создан.

</ShotLegend>

Текст по умолчанию из вызова, `t('menu.main.credits', 'Credits')`, записывается на основном языке.

::: warning Сравнение с проектом, а не с файлами игры
Если проект отстаёт от файлов перевода игры, сначала выполните повторный импорт ([Локализация](/ru/translation/localization)): иначе ключи будут созданы пустыми.
:::

Ключ, собираемый во время выполнения, `` t(`${id}.description`) ``, никогда не предлагается. Его выражение задаётся в <Ui i18n="codeScanSettings.dynamicKeyTemplate" en="Keys built at runtime">Ключи, собираемые во время выполнения</Ui>.

## Неиспользуемые ключи {#orphans}

Ключи, которые сканирование нигде не нашло. Фильтр <Ui i18n="panel.keysTree.filterDeadKeys" en="Dead keys">Мёртвые ключи</Ui> в дереве показывает тот же список.

- Реплики сцен, имена карточек и варианты вызываемого ключа туда никогда не попадают.
- Ключ, вызываемый только через сборку во время выполнения, всё равно туда попадает: проверьте перед удалением.

## Жёстко заданный текст {#hardcoded}

Текст, который показывается без ключа, например атрибут `title`. Этот режим требует активного выражения `RAW`. <Ui i18n="codeScanSettings.skipHardcodedText" en="Hardcoded text to skip">Жёстко заданный текст, который пропускать</Ui> убирает тексты, которые никогда не будут переводиться.

## Подробности {#good-to-know}

- Пределы сканирования (файлы, размер, время) задаются в настройках приложения.
- Шумный отчёт сначала исправляют, сокращая расширения и выражения.

## Связанные страницы {#related}

<PageCards pages="translation/localization writing/keys-tree writing/key-naming settings/project-settings ai/mcp" />
