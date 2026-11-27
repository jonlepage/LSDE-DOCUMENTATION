---
title: "安装"
description: "下载、安装和更新 LSDE。"
outline: [2, 3]
verified: "2.9.1"
---

# 安装

LSDE 在 Windows 上运行。

## 安装 {#install}

<Steps>

1. 从 [lepasoft.com](https://lepasoft.com/zh/software/ls-dialog-editor#download) 下载安装程序。
2. 运行安装程序，选择安装文件夹。

</Steps>

要通过双击打开 `.lsde` 文件并接受 `lsde://` 链接：<Ui i18n="common.help" en="Help">帮助</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Windows 集成</Ui>。

首次启动时需要许可证或试用。参见[许可证](/zh/getting-started/license)。

## 更新 {#update}

有新版本时，窗口底部会出现一个徽章。<Ui i18n="common.help" en="Help">帮助</Ui> → <Ui i18n="menuItem.checkUpdates" en="Check for updates">检查更新</Ui> 打开同一界面。

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="installation/update-screen" alt="软件更新界面" />
</template>

<ShotLegend for="installation/update-screen">

1. <Ui i18n="update.installedVersion" en="Installed version">已安装的版本</Ui>和<Ui i18n="update.newVersion" en="New version">新版本</Ui>。
2. 已发布的版本，及其说明、日期和大小。
3. <Ui i18n="update.option.checkAtStartup" en="Check on startup">启动时检查</Ui>和<Ui i18n="update.option.offerPrereleases" en="Offer prereleases">提供预发布版本</Ui>。

</ShotLegend>

</SideBySide>

| 按钮 | 作用 |
|---|---|
| <Ui i18n="update.installNow" en="Update now">立即更新</Ui> | 下载该版本，在终端中替换文件，然后重新启动 LSDE。 |
| <Ui i18n="update.ignoreThisVersion" en="Skip this version">跳过此版本</Ui> | 不再提供此版本。 |
| <Ui i18n="common.later" en="Later">稍后</Ui> | 下次启动时再次提供此版本。 |

::: warning 许可证
只有在许可证的更新期内发布的版本才能安装。超出此期限后，按钮变为<Ui i18n="update.renewToUpdate" en="Renew to update">续期以更新</Ui>。
:::

## 相关页面 {#related}

<PageCards pages="getting-started/license getting-started/first-project getting-started/project-file integration/deep-links" />
