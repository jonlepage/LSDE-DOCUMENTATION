---
title: "Welcome screen"
description: "Create or open a project, recent projects, interface language, demo projects."
outline: [2, 3]
verified: "2.9.1"
---

# Welcome screen

The screen shown when no project is open.

<DocShot id="welcome-screen/welcome" alt="LSDE welcome screen" />

<ShotLegend for="welcome-screen/welcome">

1. The two working languages. No. 1 is the interface language; <kbd>F1</kbd> swaps the two.
2. <Ui i18n="welcome.card.loadProject.title">Load a project</Ui>: opens a `.lsde` file.
3. <Ui i18n="welcome.card.newProject.title">New project</Ui>. See [First project](/en/getting-started/first-project).
4. <Ui i18n="welcome.card.demoProject.title">Demo project</Ui>
5. <Ui i18n="welcome.recent.title">Recent projects</Ui>
6. <Ui i18n="welcome.whatsNew">What's new</Ui>, <Ui i18n="feature.documentation">Documentation</Ui>, <Ui i18n="welcome.support">Support</Ui>.

</ShotLegend>

## Recent projects {#recent}

| Action | Effect |
|---|---|
| <Ui i18n="welcome.recent.pin">Pin</Ui> | Protects the entry from <Ui i18n="welcome.recent.clear">Clear history (keeps pinned)</Ui>. |
| <Ui i18n="welcome.recent.reveal">Show in folder</Ui> | Shows the file in the file explorer. |
| <Ui i18n="welcome.recent.forget">Remove from list</Ui> | Removes the entry. |

The list has no limit. An entry whose file has disappeared is removed when clicked. The version column shows the LSDE version that wrote the file.

## Demos {#demo-projects}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="welcome-screen/demo-projects" alt="Demo projects window" />
</template>

1. The search <Zone for="welcome-screen/demo-projects" n="1" />, in the name and the description.
2. The technology filters <Zone for="welcome-screen/demo-projects" n="2" />, which combine.
3. A project card <Zone for="welcome-screen/demo-projects" n="3" />: technology, content, languages and version.

The shipped project is never modified: the first save asks where to store your copy.

</SideBySide>

To add a demo, drop a `.lsde` into the folder shown at the bottom of the window (<Ui i18n="common.revealFolder">Show folder</Ui>).

## Related pages {#related}

<PageCards pages="getting-started/first-project getting-started/project-file getting-started/license settings/app-settings" />
