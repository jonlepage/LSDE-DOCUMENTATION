---
title: "Установка"
description: "Скачать LSDE, установить и обновить."
outline: [2, 3]
verified: "2.9.1"
---

# Установка

LSDE работает в Windows.

## Установить {#install}

<Steps>

1. Скачайте установщик на [lepasoft.com](https://lepasoft.com/ru/software/ls-dialog-editor#download).
2. Запустите его и выберите папку установки.

</Steps>

Чтобы открывать файлы `.lsde` двойным щелчком и принимать ссылки `lsde://`: <Ui i18n="common.help" en="Help">Справка</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Интеграция с Windows</Ui>.

При первом запуске нужна лицензия или пробный период. См. [Лицензия](/ru/getting-started/license).

## Обновить {#update}

Когда выходит новая версия, в нижней панели окна появляется значок. <Ui i18n="common.help" en="Help">Справка</Ui> → <Ui i18n="menuItem.checkUpdates" en="Check for updates">Проверить обновления</Ui> открывает тот же экран.

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="installation/update-screen" alt="Экран обновления программы" />
</template>

<ShotLegend for="installation/update-screen">

1. <Ui i18n="update.installedVersion" en="Installed version">Установленная версия</Ui> и <Ui i18n="update.newVersion" en="New version">Новая версия</Ui>.
2. Опубликованные версии с примечаниями, датой и размером.
3. <Ui i18n="update.option.checkAtStartup" en="Check on startup">Проверять при запуске</Ui> и <Ui i18n="update.option.offerPrereleases" en="Offer prereleases">Предлагать предварительные версии</Ui>.

</ShotLegend>

</SideBySide>

| Кнопка | Действие |
|---|---|
| <Ui i18n="update.installNow" en="Update now">Обновить</Ui> | Скачивает версию, заменяет файлы в терминале и перезапускает LSDE. |
| <Ui i18n="update.ignoreThisVersion" en="Skip this version">Пропустить эту версию</Ui> | Эта версия больше не будет предлагаться. |
| <Ui i18n="common.later" en="Later">Позже</Ui> | Версия будет предложена при следующем запуске. |

::: warning Лицензия
Устанавливаются только версии, вышедшие в период обновлений лицензии. После него кнопка меняется на <Ui i18n="update.renewToUpdate" en="Renew to update">Продлить, чтобы обновить</Ui>.
:::

## Связанные страницы {#related}

<PageCards pages="getting-started/license getting-started/first-project getting-started/project-file integration/deep-links" />
