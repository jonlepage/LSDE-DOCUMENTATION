---
title: "Obszar roboczy"
description: "Panele, zakładki, odłączone okna, zapisane układy i menu Widok."
outline: [2, 3]
verified: "2.9.1"
---

# Obszar roboczy

Obszar roboczy składa się z paneli ułożonych w komórkach, każdy z własną zakładką.

<DocShot id="workspace/window" alt="Okno LSDE, układ PISANIE" />

<ShotLegend for="workspace/window">

1. Menu aplikacji.
2. Kropka sygnalizuje niezapisane zmiany.
3. Zapisane układy.
4. Skróty paneli: kliknięcie otwiera lub zamyka panel.
5. Zakładki komórki.
6. Stopka okna: liczniki, oczekujące zmiany, dostawcy LLM.

</ShotLegend>

## Panele {#panels}

- Zakładka przeciągnięta na inny pasek zakładek dołącza do niego.
- Separatory zmieniają rozmiar komórek.
- Zamknięcie panelu niczego nie traci: jego zawartość jest w projekcie.
- Pełna lista paneli jest w menu Widok → <Ui i18n="viewMenu.panels" en="Panels">Panele</Ui>.

<SideBySide media="right" width="220px">
<template #media>
<DocShot id="workspace/tab-bar" alt="Przyciski na końcu paska zakładek" />
</template>

Po najechaniu kursorem na końcu paska zakładek pojawiają się trzy przyciski:

<ShotLegend for="workspace/tab-bar">

1. <Ui i18n="dock.detachView" en="Detach view into a window">Odłącz widok do osobnego okna</Ui>
2. <Ui i18n="dock.maximize" en="Maximize panel">Maksymalizuj panel</Ui>
3. <Ui i18n="common.advancedActions" en="Advanced actions">Akcje zaawansowane</Ui>

</ShotLegend>
</SideBySide>

## Odłączone okno {#detach}

Zaznaczenie pozostaje wspólne z oknem głównym.

| Przycisk | Działanie |
|---|---|
| <Ui i18n="dock.reattachView">Przywróć widok do układu</Ui> | Panel wraca na swoje miejsce. |
| <Ui i18n="dock.detachedWindow.pinOnTop">Trzymaj przed innymi oknami</Ui> | Okno pozostaje na wierzchu. |
| Krzyżyk | Zamyka panel. Po ponownym otwarciu wraca do swojego okna. |

Okno pozostawione na odłączonym ekranie wraca przy uruchomieniu na widoczny ekran.

## Menu panelu {#system-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/system-menu" alt="Menu akcji zaawansowanych panelu" />
</template>

<Ui i18n="common.advancedActions">Akcje zaawansowane</Ui> wymienia operacje panelu, a następnie:

<ShotLegend for="workspace/system-menu">

1. Pytanie o ten panel, przygotowane w panelu [Asystent](/pl/ai/assistant), ale niewysłane.
2. <Ui i18n="feature.documentation" en="Documentation">Dokumentacja</Ui>
3. <Ui i18n="viewMenu.panels" en="Panels">Panele</Ui>

</ShotLegend>

<Ui i18n="common.restoreDefaults" en="Restore defaults">Przywróć wartości domyślne</Ui> przed wykonaniem pokazuje, co zostanie przywrócone.

</SideBySide>

## Układy {#layouts}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="workspace/layouts-menu" alt="Menu zapisanych układów" />
</template>

Każda plakietka przywołuje układ. Dostarczane są cztery: pisanie, blueprint, głosy i ustawienia. Układ obejmuje odłączone okna.

<ShotLegend for="workspace/layouts-menu">

1. <Ui i18n="layouts.new" en="New layout">Nowy układ</Ui>: zapisuje bieżące rozmieszczenie pod nazwą.
2. <Ui i18n="layouts.load" en="Load a layout">Wczytaj układ</Ui>, edytuj go lub usuń.
3. <Ui i18n="layouts.compact" en="Compact display">Widok kompaktowy</Ui>: w nagłówku zostaje tylko to menu.
4. <Ui i18n="layouts.lockOrder" en="Lock the order">Zablokuj kolejność</Ui>: plakietek nie da się już przesuwać myszą.
5. <Ui i18n="viewMenu.restoreLayout" en="Restore the original layout">Przywróć pierwotny układ</Ui>: po potwierdzeniu przywraca panele i cztery dostarczone układy.

</ShotLegend>
</SideBySide>

## Menu Widok {#view-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="workspace/view-menu" alt="Menu Widok" />
</template>

<ShotLegend for="workspace/view-menu">

1. <Ui i18n="viewMenu.panels" en="Panels">Panele</Ui>
2. <Ui i18n="feature.zenMode" en="Focus mode">Tryb skupienia</Ui>: <Ui i18n="viewMenu.zenOff">Pokaż wszystko</Ui>, <Ui i18n="viewMenu.zenPanels">Bez nagłówków paneli</Ui>, <Ui i18n="viewMenu.zenFull">Bez niczego dookoła</Ui>. <kbd>F11</kbd> przełącza między nimi.
3. <Ui i18n="common.theme" en="Theme">Motyw</Ui>
4. <Ui i18n="viewMenu.layouts" en="Layouts">Układy</Ui>

</ShotLegend>
</SideBySide>

Przy zamknięciu LSDE zapamiętuje układ, odłączone okna i twoje miejsce w projekcie.

## Powiązane strony {#related}

<PageCards pages="getting-started/project-file settings/app-settings ai/assistant resources/shortcuts" />
