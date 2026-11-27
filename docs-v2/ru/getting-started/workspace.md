---
title: "Рабочая область"
description: "Панели, вкладки, отдельные окна, сохранённые раскладки, меню «Вид»."
outline: [2, 3]
verified: "2.9.1"
---

# Рабочая область

Рабочая область состоит из панелей, расположенных в ячейках, у каждой своя вкладка.

<DocShot id="workspace/window" alt="Окно LSDE, раскладка для работы с текстом" />

<ShotLegend for="workspace/window">

1. Меню приложения.
2. Точка означает несохранённые изменения.
3. Сохранённые раскладки.
4. Кнопки панелей: щелчок открывает или закрывает панель.
5. Вкладки ячейки.
6. Нижняя панель окна: счётчики, ожидающие изменения, провайдеры LLM.

</ShotLegend>

## Панели {#panels}

- Вкладка, перетащенная на другую полосу вкладок, встаёт в её стопку.
- Разделители меняют размер ячеек.
- Закрытая панель ничего не теряет: её содержимое хранится в проекте.
- Полный список панелей: Вид → <Ui i18n="viewMenu.panels" en="Panels">Панели</Ui>.

<SideBySide media="right" width="220px">
<template #media>
<DocShot id="workspace/tab-bar" alt="Кнопки в конце полосы вкладок" />
</template>

При наведении в конце полосы вкладок появляются три кнопки:

<ShotLegend for="workspace/tab-bar">

1. <Ui i18n="dock.detachView" en="Detach view into a window">Отсоединить панель в отдельное окно</Ui>
2. <Ui i18n="dock.maximize" en="Maximize panel">Развернуть панель</Ui>
3. <Ui i18n="common.advancedActions" en="Advanced actions">Дополнительные действия</Ui>

</ShotLegend>
</SideBySide>

## Отдельное окно {#detach}

Выделение остаётся общим с главным окном.

| Кнопка | Действие |
|---|---|
| <Ui i18n="dock.reattachView">Вернуть панель в раскладку</Ui> | Панель возвращается на своё место. |
| <Ui i18n="dock.detachedWindow.pinOnTop">Держать поверх других окон</Ui> | Окно остаётся на переднем плане. |
| Крестик | Закрывает панель. При повторном открытии она возвращается в своё окно. |

Окно, оставшееся на отключённом мониторе, при запуске переносится на видимый экран.

## Меню панели {#system-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/system-menu" alt="Меню дополнительных действий панели" />
</template>

<Ui i18n="common.advancedActions">Дополнительные действия</Ui> перечисляет действия панели, а затем:

<ShotLegend for="workspace/system-menu">

1. Вопрос об этой панели, подготовленный в [Помощнике](/ru/ai/assistant) без отправки.
2. <Ui i18n="feature.documentation" en="Documentation">Документация</Ui>
3. <Ui i18n="viewMenu.panels" en="Panels">Панели</Ui>

</ShotLegend>

<Ui i18n="common.restoreDefaults" en="Restore defaults">Восстановить значения по умолчанию</Ui> перед действием показывает, что будет сброшено.

</SideBySide>

## Раскладки {#layouts}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="workspace/layouts-menu" alt="Меню сохранённых раскладок" />
</template>

Каждый значок вызывает раскладку. Поставляются четыре: тексты, блупринт, голоса, настройки. Раскладка включает отдельные окна.

<ShotLegend for="workspace/layouts-menu">

1. <Ui i18n="layouts.new" en="New layout">Новая раскладка</Ui>: сохраняет текущее расположение под именем.
2. <Ui i18n="layouts.load" en="Load a layout">Загрузить раскладку</Ui>, изменить или удалить её.
3. <Ui i18n="layouts.compact" en="Compact display">Компактный вид</Ui>: в заголовке остаётся только это меню.
4. <Ui i18n="layouts.lockOrder" en="Lock the order">Закрепить порядок</Ui>: значки больше не перетаскиваются мышью.
5. <Ui i18n="viewMenu.restoreLayout" en="Restore the original layout">Восстановить исходную раскладку</Ui>: возвращает панели и четыре поставляемые раскладки после подтверждения.

</ShotLegend>
</SideBySide>

## Меню «Вид» {#view-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/view-menu" alt="Меню «Вид»" />
</template>

<ShotLegend for="workspace/view-menu">

1. <Ui i18n="viewMenu.panels" en="Panels">Панели</Ui>
2. <Ui i18n="feature.zenMode" en="Focus mode">Режим концентрации</Ui>: <Ui i18n="viewMenu.zenOff">Показать всё</Ui>, <Ui i18n="viewMenu.zenPanels">Без заголовков панелей</Ui>, <Ui i18n="viewMenu.zenFull">Только содержимое</Ui>. <kbd>F11</kbd> переключает режимы по кругу.
3. <Ui i18n="common.theme" en="Theme">Тема</Ui>
4. <Ui i18n="viewMenu.layouts" en="Layouts">Раскладки</Ui>

</ShotLegend>
</SideBySide>

При закрытии LSDE запоминает раскладку, отдельные окна и вашу позицию в проекте.

## Связанные страницы {#related}

<PageCards pages="getting-started/project-file settings/app-settings ai/assistant resources/shortcuts" />
