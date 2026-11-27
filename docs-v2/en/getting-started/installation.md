---
title: "Installation"
description: "Download LSDE, install it, update it."
outline: [2, 3]
verified: "2.9.1"
---

# Installation

LSDE runs on Windows.

## Install {#install}

<Steps>

1. Download the installer from [lepasoft.com](https://lepasoft.com/en/software/ls-dialog-editor#download).
2. Run it and choose the installation folder.

</Steps>

To open `.lsde` files by double-click and accept `lsde://` links: <Ui i18n="common.help">Help</Ui> → <Ui i18n="menuItem.windowsIntegration">Windows integration</Ui>.

The first launch asks for a license or a trial. See [License](/en/getting-started/license).

## Update {#update}

When a new version exists, a badge appears in the window footer. <Ui i18n="common.help">Help</Ui> → <Ui i18n="menuItem.checkUpdates">Check for updates</Ui> opens the same screen.

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="installation/update-screen" alt="Software update screen" />
</template>

<ShotLegend for="installation/update-screen">

1. <Ui i18n="update.installedVersion">Installed version</Ui> and <Ui i18n="update.newVersion">New version</Ui>.
2. The published versions, with their notes, date and size.
3. <Ui i18n="update.option.checkAtStartup">Check on startup</Ui> and <Ui i18n="update.option.offerPrereleases">Offer prereleases</Ui>.

</ShotLegend>

</SideBySide>

| Button | Effect |
|---|---|
| <Ui i18n="update.installNow">Update now</Ui> | Downloads the version, replaces the files in a terminal and restarts LSDE. |
| <Ui i18n="update.ignoreThisVersion">Skip this version</Ui> | This version is no longer offered. |
| <Ui i18n="common.later">Later</Ui> | The version is offered again at the next startup. |

::: warning License
Only versions published during the license's update period can be installed. After that, the button becomes <Ui i18n="update.renewToUpdate">Renew to update</Ui>.
:::

## Related pages {#related}

<PageCards pages="getting-started/license getting-started/first-project getting-started/project-file integration/deep-links" />
