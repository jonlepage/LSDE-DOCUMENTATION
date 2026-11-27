---
title: "Workspace"
description: "Panels, tabs, detached windows, saved layouts, View menu."
outline: [2, 3]
verified: "2.9.1"
---

# Workspace

The workspace is made of panels arranged in cells, each with its own tab.

<DocShot id="workspace/window" alt="LSDE window, WRITE layout" />

<ShotLegend for="workspace/window">

1. The application menus.
2. The dot signals unsaved changes.
3. The saved layouts.
4. The panel shortcuts: a click opens or closes the panel.
5. The tabs of a cell.
6. The window footer: counters, pending changes, LLM providers.

</ShotLegend>

## Panels {#panels}

- A tab dragged onto another tab bar stacks there.
- The separators resize the cells.
- Closing a panel loses nothing: its content is in the project.
- The full list of panels is in View → <Ui i18n="viewMenu.panels">Panels</Ui>.

<SideBySide media="right" width="220px">
<template #media>
<DocShot id="workspace/tab-bar" alt="Buttons at the end of a tab bar" />
</template>

On hover, three buttons at the end of the tab bar:

<ShotLegend for="workspace/tab-bar">

1. <Ui i18n="dock.detachView">Detach view into a window</Ui>
2. <Ui i18n="dock.maximize">Maximize panel</Ui>
3. <Ui i18n="common.advancedActions">Advanced actions</Ui>

</ShotLegend>
</SideBySide>

## Detached window {#detach}

The selection stays shared with the main window.

| Button | Effect |
|---|---|
| <Ui i18n="dock.reattachView">Bring the view back into the layout</Ui> | The panel returns to its place. |
| <Ui i18n="dock.detachedWindow.pinOnTop">Keep in front of other windows</Ui> | The window stays in the foreground. |
| The cross | Closes the panel. Reopened, it comes back in its own window. |

A window left on a disconnected screen comes back to a visible screen at startup.

## Panel menu {#system-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/system-menu" alt="Advanced actions menu of a panel" />
</template>

<Ui i18n="common.advancedActions">Advanced actions</Ui> lists the panel's actions, then:

<ShotLegend for="workspace/system-menu">

1. A question about this panel, prepared in the [Assistant](/en/ai/assistant) without being sent.
2. <Ui i18n="feature.documentation">Documentation</Ui>
3. <Ui i18n="viewMenu.panels">Panels</Ui>

</ShotLegend>

<Ui i18n="common.restoreDefaults">Restore defaults</Ui> lists what will be reset before acting.

</SideBySide>

## Layouts {#layouts}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="workspace/layouts-menu" alt="Saved layouts menu" />
</template>

Each badge recalls a layout. Four ship with LSDE: WRITE, BLUEPRINT, VOICE, SETTINGS. A layout includes the detached windows.

<ShotLegend for="workspace/layouts-menu">

1. <Ui i18n="layouts.new">New layout</Ui>: saves the current arrangement under a name.
2. <Ui i18n="layouts.load">Load a layout</Ui>, edit it or delete it.
3. <Ui i18n="layouts.compact">Compact display</Ui>: only this menu stays in the header.
4. <Ui i18n="layouts.lockOrder">Lock the order</Ui>: the badges can no longer be moved with the mouse.
5. <Ui i18n="viewMenu.restoreLayout">Restore the original layout</Ui>: resets the panels and the four shipped layouts, after confirmation.

</ShotLegend>
</SideBySide>

## View menu {#view-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/view-menu" alt="View menu" />
</template>

<ShotLegend for="workspace/view-menu">

1. <Ui i18n="viewMenu.panels">Panels</Ui>
2. <Ui i18n="feature.zenMode">Focus mode</Ui>: <Ui i18n="viewMenu.zenOff">Show everything</Ui>, <Ui i18n="viewMenu.zenPanels">Without panel headers</Ui>, <Ui i18n="viewMenu.zenFull">Nothing around</Ui>. <kbd>F11</kbd> cycles through them.
3. <Ui i18n="common.theme">Theme</Ui>
4. <Ui i18n="viewMenu.layouts">Layouts</Ui>

</ShotLegend>
</SideBySide>

On closing, LSDE remembers the layout, the detached windows and your position in the project.

## Related pages {#related}

<PageCards pages="getting-started/project-file settings/app-settings ai/assistant resources/shortcuts" />
