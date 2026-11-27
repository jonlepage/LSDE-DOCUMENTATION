---
title: "Просмотр сцены"
description: "Воспроизведение сцены как в игре: окно диалога, выборы, свойства выполнения, журнал."
outline: [2, 3]
verified: "2.9.1"
---

# Просмотр сцены

Проигрыватель воспроизводит открытую сцену так, как это сделал бы движок игры. Он никогда ничего не записывает в проект.

<Ui i18n="panel.blueprints.actionOpenReader" en="Open the reader">Открыть проигрыватель</Ui> в столбце действий холста открывает его. Воспроизведение начинается с выбранного блока, иначе с начальной точки сцены (звёздочка).

## Реплика {#line}

<DocShot id="blueprint-reader/line" alt="Просмотр сцены: реплика с лицом и именем персонажа, журнал ниже" />

<ShotLegend for="blueprint-reader/line">

1. Воспроизвести и остановить. <Ui i18n="panel.blueprintReader.pause" en="Pause">Пауза</Ui> находится рядом.
2. <Ui i18n="panel.blueprintReader.back" en="Back to the previous line">Вернуться к предыдущей строке</Ui>.
3. <Ui i18n="panel.blueprintReader.music" en="Load background music">Загрузить фоновую музыку</Ui>. Она не попадает в проект.
4. <Ui i18n="panel.blueprintReader.auto" en="Auto-advance">Автопереход</Ui>: переходит к следующему блоку без щелчка, кроме блоков `waitInput`.
5. <Ui i18n="panel.blueprintReader.natives" en="Native props">Нативные props</Ui>: применяет `delay`, `timeout`, `waitInput`, `isAsync`, `debug` и `waitForBlocks`. Если флажок снят, воспроизведение идёт по шагам.
6. <Ui i18n="panel.blueprintReader.speed" en="Reading speed, in characters per second">Скорость чтения, символов в секунду</Ui>.
7. <Ui i18n="panel.blueprintReader.language" en="Language played, in the reader only">Воспроизводимый язык, только здесь</Ui>.
8. Переменные сцены: состояние игры, которое читают условия и маршрутизаторы.
9. Окно диалога: лицо, имя персонажа и реплика.
10. Журнал: строка на каждый пройденный блок с прошедшим временем. Щелчок ведёт к блоку на холсте.

</ShotLegend>

| Действие | Результат |
|---|---|
| Щелчок во время вывода | Показывает всю реплику сразу |
| Щелчок по полной реплике | Переходит к следующему блоку |
| Правый щелчок | Возвращается к предыдущей строке |

## Выбор {#choice}

<DocShot id="blueprint-reader/choice" alt="Просмотр сцены на блоке выбора: игроку предложены два варианта" />

<ShotLegend for="blueprint-reader/choice">

1. Вариант на воспроизводимом языке. Щелчок идёт по его выходу.
2. Другой вариант.
3. Текущий блок выбора в журнале.

</ShotLegend>

## Конец и голос {#good-to-know}

- На блоке без подключённого выхода воспроизведение останавливается: <Ui i18n="panel.blueprintReader.hintEnd" en="No wired exit: the run stops here.">Нет подключённого выхода: проход заканчивается здесь.</Ui>
- Сцена без начальной точки не запускается: отметьте блок как вход на холсте.
- Озвученная реплика проигрывает свой дубль; лицо двигается, если у дубля есть [синхронизация губ](/ru/voice/lipsync). Без дубля: <Ui i18n="panel.blueprintReader.voiceMissing" en="No voice in fr">Нет голоса на ru</Ui>.

## Связанные страницы {#related}

<PageCards pages="scenes/blueprints scenes/graph-export voice/voices voice/lipsync" />
