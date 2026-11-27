---
title: "Instalacja"
description: "Pobieranie LSDE, instalacja i aktualizacja."
outline: [2, 3]
verified: "2.9.1"
---

# Instalacja

LSDE działa w systemie Windows.

## Instalowanie {#install}

<Steps>

1. Pobierz instalator ze strony [lepasoft.com](https://lepasoft.com/pl/software/ls-dialog-editor#download).
2. Uruchom go i wybierz folder instalacji.

</Steps>

Aby otwierać pliki `.lsde` dwukrotnym kliknięciem i przyjmować linki `lsde://`: <Ui i18n="common.help" en="Help">Pomoc</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Integracja z Windows</Ui>.

Pierwsze uruchomienie wymaga licencji lub okresu próbnego. Zobacz [Licencja](/pl/getting-started/license).

## Aktualizowanie {#update}

Gdy dostępna jest nowa wersja, w stopce okna pojawia się plakietka. <Ui i18n="common.help" en="Help">Pomoc</Ui> → <Ui i18n="menuItem.checkUpdates" en="Check for updates">Sprawdź aktualizacje</Ui> otwiera ten sam ekran.

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="installation/update-screen" alt="Ekran aktualizacji programu" />
</template>

<ShotLegend for="installation/update-screen">

1. <Ui i18n="update.installedVersion" en="Installed version">Zainstalowana wersja</Ui> i <Ui i18n="update.newVersion" en="New version">Nowa wersja</Ui>.
2. Opublikowane wersje z informacjami o wersji, datą i rozmiarem.
3. <Ui i18n="update.option.checkAtStartup" en="Check on startup">Sprawdzaj przy uruchomieniu</Ui> i <Ui i18n="update.option.offerPrereleases" en="Offer prereleases">Proponuj wersje przedpremierowe</Ui>.

</ShotLegend>

</SideBySide>

| Przycisk | Działanie |
|---|---|
| <Ui i18n="update.installNow" en="Update now">Zaktualizuj</Ui> | Pobiera wersję, podmienia pliki w terminalu i ponownie uruchamia LSDE. |
| <Ui i18n="update.ignoreThisVersion" en="Skip this version">Pomiń tę wersję</Ui> | Ta wersja nie będzie już proponowana. |
| <Ui i18n="common.later" en="Later">Później</Ui> | Wersja zostanie zaproponowana przy następnym uruchomieniu. |

::: warning Licencja
Instalują się tylko wersje opublikowane w okresie aktualizacji licencji. Po jego upływie przycisk zmienia się w <Ui i18n="update.renewToUpdate" en="Renew to update">Odnów, aby zaktualizować</Ui>.
:::

## Powiązane strony {#related}

<PageCards pages="getting-started/license getting-started/first-project getting-started/project-file integration/deep-links" />
