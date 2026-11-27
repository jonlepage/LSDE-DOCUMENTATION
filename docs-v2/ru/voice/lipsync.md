---
title: "Синхронизация губ"
description: "Моменты звуков в дубле, правка по слогам, рты игры, файл .lipsync.json."
outline: [2, 3]
verified: "2.10.0"
---

# Синхронизация губ

LSDE вычисляет момент каждого звука в выбранном дубле; игра анимирует рты по готовому файлу. По умолчанию расчёт выполняется на компьютере, бесплатно.

## Панель {#panel}

<DocShot id="lipsync/panel" alt="Панель синхронизации губ: дубль, движок, анимированное лицо, временная шкала и воспроизведение" />

<ShotLegend for="lipsync/panel">

1. <Ui i18n="lipsync.take" en="Take">Дубль</Ui>: анализируемый выбранный дубль, по персонажу, языку и части.
2. <Ui i18n="lipsync.calibration.engine" en="Engine">Движок</Ui>, который размещает звуки во времени. <Ui i18n="lipsync.engineName.auto" en="Automatic (recommended)">Автоматически (рекомендуется)</Ui> берёт лучший доступный.
3. Лицо и текст, анимированные во время воспроизведения.
4. Временная шкала: уровень звука, слова, слоги, рты, вдохи. Колесо мыши меняет масштаб.
5. Воспроизведение, <Ui i18n="lipsync.repeat" en="Loop">По кругу</Ui>, скорость прослушивания (не влияет на файл) и уровень звука.

</ShotLegend>

| Движок | Источник моментов |
|---|---|
| <Ui i18n="lipsync.engineName.provider" en="ElevenLabs — included">ElevenLabs — включено</Ui> | Возвращается ElevenLabs вместе с дублем, без доплаты |
| <Ui i18n="lipsync.engineName.alignment" en="ElevenLabs — standalone">ElevenLabs — отдельно</Ui> | Платное выравнивание для импортированного звука; никогда не запускается автоматически |
| <Ui i18n="lipsync.engineName.nativeGuided" en="Local, using the text">Локальный расчёт, с текстом</Ui> | Движок LSDE, опирающийся на текст |
| <Ui i18n="lipsync.engineName.nativeFree" en="Local, without the text">Локальный расчёт, без текста</Ui> | Только сигнал: менее точно, но подходит для любого языка |

## Правки {#corrections}

<DocShot id="lipsync/syllables" alt="Список слогов: выбранный слог и действия для его правки" />

<ShotLegend for="lipsync/syllables">

1. Слог: номер, текст, момент и раскрытие рта. Щелчок выбирает его и переводит туда воспроизведение.
2. Сдвиги: на 20 мс или на 100 мс для этого и всех следующих слогов. Последняя кнопка отменяет правку.
3. Рот, если движок выбрал неверный.

</ShotLegend>

Правка привязана к тексту: она сохраняется при смене движка. <Ui i18n="lipsync.correct.clearAll" en="Undo all">Отменить всё</Ui> убирает все правки дубля.

## Калибровка {#calibration}

Калибровка настраивает показанную реплику. Значение персонажа по умолчанию задаётся в настройках проекта рядом с его голосом.

| Настройка | Действие |
|---|---|
| <Ui i18n="lipsync.calibration.blend" en="Responsiveness">Отзывчивость</Ui> | Время перехода от одной формы к другой |
| <Ui i18n="lipsync.calibration.amplitude" en="Amplitude">Амплитуда</Ui> | Насколько громкость открывает рот |
| <Ui i18n="lipsync.calibration.closeGap" en="Close after">Закрывать после</Ui> | Длительность тишины, после которой рот закрывается |
| <Ui i18n="lipsync.calibration.offset" en="Offset">Смещение</Ui> | Сдвигает всю дорожку во времени |
| <Ui i18n="lipsync.calibration.detectHeld" en="Detect held sounds">Находить протяжные звуки</Ui> | Находит аномально долгие гласные |

Тонкие настройки раскрываются в разделах <Ui i18n="lipsync.calibration.placementGroup" en="Placement">Размещение</Ui> и <Ui i18n="lipsync.calibration.blinkGroup" en="Gaze">Взгляд</Ui>.

## Рты игры {#mouths}

<Ui i18n="panel.projectSettings.title" en="Project settings">Настройки проекта</Ui> → <Ui i18n="feature.voices" en="Voices">Голоса</Ui> → <Ui i18n="panel.projectSettings.sectionMouths" en="Mouths">Рты</Ui>.

<DocShot id="lipsync/mouths" alt="Раздел ртов: словарь, тема, экспорт и импорт листа, сетка форм" />

<ShotLegend for="lipsync/mouths">

1. <Ui i18n="common.dictionary" en="Dictionary">Словарь</Ui>: какие рты существуют и какие звуки покрывает каждый.
2. <Ui i18n="common.theme" en="Theme">Тема</Ui>, толщина линии и цвета: рисунок предпросмотра, без влияния на итоговый файл.
3. <Ui i18n="mouths.exportSheet" en="Export">Экспортировать</Ui> и <Ui i18n="common.import" en="Import">Импортировать</Ui> лист: его перерисовывают в графическом редакторе и импортируют обратно.
4. Форма: её флажок оставляет или убирает её, а её звуки перечислены ниже. Убранная форма передаёт свои звуки другой.

</ShotLegend>

| Словарь | Использование |
|---|---|
| <Ui i18n="mouths.dictionaryName.prestonBlair9" en="Preston Blair · 9 shapes (2D cartoon)">Preston Blair · 9 форм (2D-мультфильм)</Ui> | 2D-анимация; по умолчанию |
| <Ui i18n="mouths.dictionaryName.ovr15" en="Meta OVRLipSync · 15 visemes (3D rigs)">Meta OVRLipSync · 15 визем (3D-риги)</Ui> | 3D-персонажи Unity и Unreal |
| <Ui i18n="mouths.dictionaryName.azure22" en="Azure · 22 visemes (phonetic reference)">Azure · 22 виземы (фонетический эталон)</Ui> | Самый детальный |

## Итоговый файл {#export}

Рассчитанные дорожки сохраняются в проекте: повторное открытие проекта их не пересчитывает. Новая версия движка пересчитывает их один раз, по запросу.

При экспорте аудио каждый рассчитанный дубль получает файл `<name>.lipsync.json` рядом со своим звуком. В нём хранятся моменты, текст и рты во всех трёх системах обозначений. См. [Озвучка](/ru/voice/voices#export).

## Связанные страницы {#related}

<PageCards pages="voice/voices scenes/blueprint-reader scenes/graph-export integration/unity integration/runtime" />
