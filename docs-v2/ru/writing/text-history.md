---
title: "История"
description: "Предыдущие версии текста по языкам: сравнить, восстановить целиком или частично."
outline: [2, 3]
verified: "2.9.1"
---

# История

Каждый текст хранит свои предыдущие версии, по каждому языку отдельно. Они сохраняются в проекте.

## Сравнить и восстановить {#compare}

<DocShot id="text-history/compare" alt="Сравнение текущего текста с предыдущей версией, кнопки «Закрыть» и «Восстановить»" />

<ShotLegend for="text-history/compare">

1. Значок: язык текста, в котором стоит курсор, и число его версий. Каждый щелчок отступает на одну версию назад.
2. <Ui i18n="common.close" en="Close">Закрыть</Ui> выходит из сравнения, ничего не записывая.
3. <Ui i18n="common.restore" en="Restore">Восстановить</Ui> возвращает сравниваемую версию.

</ShotLegend>

Зелёным показано то, что восстановление добавит, красным то, что оно уберёт. Щелчок по изменению исключает его: тогда версия восстанавливается частично.

| Значок | Состояние |
|---|---|
| Погашен | <Ui i18n="panel.dialogEditor.historyNone" en="No earlier version for this text">У этого текста нет предыдущих версий</Ui> |
| `en 3` | У английского текста три предыдущие версии |
| `en 2/3` | Сравнение открыто на второй версии |

## Когда сохраняется версия {#when}

- При выходе из изменённого текста: весь ввод образует одну версию.
- Для записи не с клавиатуры (принятое предложение, сцена): через минуту без изменений.
- Текст, совпадающий с уже сохранённой версией, второй раз не сохраняется.
- Восстановление тоже создаёт версию, которую можно отменить, как любую другую.

## Настройки {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">Настройки проекта</Ui> → <Ui i18n="panel.projectSettings.sectionHistory" en="History">История</Ui>.

<DocShot id="text-history/settings" alt="Раздел истории в настройках проекта" />

<ShotLegend for="text-history/settings">

1. <Ui i18n="historySettings.keep" en="Keep text history">Хранить историю текстов</Ui>: если выключено, ничего нового не запоминается; уже сохранённое остаётся.
2. <Ui i18n="historySettings.maxPerText" en="Versions per text">Версий на текст</Ui>: по умолчанию 20, на ключ и язык. Уменьшение числа сразу удаляет самые старые версии.
3. <Ui i18n="historySettings.weightTitle" en="Weight">Сколько это весит</Ui> и <Ui i18n="historySettings.clearAll" en="Forget everything">Забыть всё</Ui>, которая очищает историю проекта без подтверждения.

</ShotLegend>

## Связанные страницы {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/pending-changes settings/project-settings" />
