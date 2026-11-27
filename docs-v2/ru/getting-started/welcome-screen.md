---
title: "Экран приветствия"
description: "Создание и открытие проекта, недавние проекты, язык интерфейса, демонстрационные проекты."
outline: [2, 3]
verified: "2.9.1"
---

# Экран приветствия

Экран, который показывается, когда ни один проект не открыт.

<DocShot id="welcome-screen/welcome" alt="Экран приветствия LSDE" />

<ShotLegend for="welcome-screen/welcome">

1. Два рабочих языка. Язык № 1 задаёт язык интерфейса; <kbd>F1</kbd> меняет их местами.
2. <Ui i18n="welcome.card.loadProject.title" en="Load a project">Загрузить проект</Ui>: открывает файл `.lsde`.
3. <Ui i18n="welcome.card.newProject.title" en="New project">Новый проект</Ui>. См. [Первый проект](/ru/getting-started/first-project).
4. <Ui i18n="welcome.card.demoProject.title" en="Demo project">Демонстрационный проект</Ui>
5. <Ui i18n="welcome.recent.title" en="Recent projects">Недавние проекты</Ui>
6. <Ui i18n="welcome.whatsNew" en="What's new">Что нового</Ui>, <Ui i18n="feature.documentation" en="Documentation">Документация</Ui>, <Ui i18n="welcome.support" en="Support">Поддержка</Ui>.

</ShotLegend>

## Недавние проекты {#recent}

| Действие | Результат |
|---|---|
| <Ui i18n="welcome.recent.pin" en="Pin">Закрепить</Ui> | Защищает запись от <Ui i18n="welcome.recent.clear" en="Clear history (keeps pinned)">Очистить историю</Ui>. |
| <Ui i18n="welcome.recent.reveal" en="Show in folder">Открыть расположение</Ui> | Показывает файл в проводнике. |
| <Ui i18n="welcome.recent.forget" en="Remove from list">Убрать из списка</Ui> | Удаляет запись. |

У списка нет ограничения. Запись, файл которой исчез, удаляется при щелчке. Столбец версии показывает версию LSDE, записавшую файл.

## Демонстрации {#demo-projects}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="welcome-screen/demo-projects" alt="Окно демонстрационных проектов" />
</template>

1. Поиск <Zone for="welcome-screen/demo-projects" n="1" /> по названию и описанию.
2. Фильтры по технологии <Zone for="welcome-screen/demo-projects" n="2" />, которые можно сочетать.
3. Карточка проекта <Zone for="welcome-screen/demo-projects" n="3" />: технология, содержимое, языки и версия.

Поставляемый проект никогда не изменяется: при первом сохранении LSDE спрашивает, куда положить вашу копию.

</SideBySide>

Чтобы добавить демонстрацию, положите файл `.lsde` в папку, указанную внизу окна (<Ui i18n="common.revealFolder" en="Show folder">Показать папку</Ui>).

## Связанные страницы {#related}

<PageCards pages="getting-started/first-project getting-started/project-file getting-started/license settings/app-settings" />
