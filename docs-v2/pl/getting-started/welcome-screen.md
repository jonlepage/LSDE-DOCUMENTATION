---
title: "Ekran powitalny"
description: "Tworzenie lub otwieranie projektu, ostatnie projekty, język interfejsu i projekty demonstracyjne."
outline: [2, 3]
verified: "2.9.1"
---

# Ekran powitalny

Ekran wyświetlany, gdy żaden projekt nie jest otwarty.

<DocShot id="welcome-screen/welcome" alt="Ekran powitalny LSDE" />

<ShotLegend for="welcome-screen/welcome">

1. Dwa języki robocze. Język nr 1 to język interfejsu; <kbd>F1</kbd> zamienia je miejscami.
2. <Ui i18n="welcome.card.loadProject.title" en="Load a project">Wczytaj projekt</Ui>: otwiera plik `.lsde`.
3. <Ui i18n="welcome.card.newProject.title" en="New project">Nowy projekt</Ui>. Zobacz [Pierwszy projekt](/pl/getting-started/first-project).
4. <Ui i18n="welcome.card.demoProject.title" en="Demo project">Projekt demonstracyjny</Ui>
5. <Ui i18n="welcome.recent.title" en="Recent projects">Ostatnie projekty</Ui>
6. <Ui i18n="welcome.whatsNew" en="What's new">Co nowego</Ui>, <Ui i18n="feature.documentation" en="Documentation">Dokumentacja</Ui>, <Ui i18n="welcome.support" en="Support">Wsparcie</Ui>.

</ShotLegend>

## Ostatnie projekty {#recent}

| Akcja | Działanie |
|---|---|
| <Ui i18n="welcome.recent.pin" en="Pin">Przypnij</Ui> | Chroni wpis przed <Ui i18n="welcome.recent.clear" en="Clear history (keeps pinned)">Wyczyść historię</Ui>. |
| <Ui i18n="welcome.recent.reveal" en="Show in folder">Pokaż w folderze</Ui> | Pokazuje plik w eksploratorze. |
| <Ui i18n="welcome.recent.forget" en="Remove from list">Usuń z listy</Ui> | Usuwa wpis. |

Lista nie ma limitu. Wpis, którego plik zniknął, usuwa się po kliknięciu. Kolumna wersji podaje wersję LSDE, która zapisała plik.

## Demonstracje {#demo-projects}

<SideBySide media="right" width="360px">
<template #media>
<DocShot id="welcome-screen/demo-projects" alt="Okno projektów demonstracyjnych" />
</template>

1. Wyszukiwanie <Zone for="welcome-screen/demo-projects" n="1" /> w nazwie i opisie.
2. Filtry według technologii <Zone for="welcome-screen/demo-projects" n="2" />, które można łączyć.
3. Karta projektu <Zone for="welcome-screen/demo-projects" n="3" />: technologia, zawartość, języki i wersja.

Dostarczony projekt nigdy nie jest modyfikowany: pierwszy zapis pyta, gdzie umieścić twoją kopię.

</SideBySide>

Aby dodać demonstrację, umieść plik `.lsde` w folderze wskazanym w stopce okna (<Ui i18n="common.revealFolder" en="Show folder">Pokaż folder</Ui>).

## Powiązane strony {#related}

<PageCards pages="getting-started/first-project getting-started/project-file getting-started/license settings/app-settings" />
