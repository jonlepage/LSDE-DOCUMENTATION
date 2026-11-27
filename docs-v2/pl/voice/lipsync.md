---
title: "Synchronizacja ust"
description: "Momenty dźwięków ujęcia, poprawki według sylab, usta w grze i plik .lipsync.json."
outline: [2, 3]
verified: "2.10.0"
---

# Synchronizacja ust

LSDE oblicza moment każdego dźwięku wybranego ujęcia; gra animuje usta na podstawie dostarczonego pliku. Domyślnie obliczenia odbywają się na komputerze, bez opłat.

## Panel {#panel}

<DocShot id="lipsync/panel" alt="Panel synchronizacji ust: ujęcie, silnik, animowana twarz, oś czasu i odtwarzanie" />

<ShotLegend for="lipsync/panel">

1. <Ui i18n="lipsync.take" en="Take">Ujęcie</Ui>: analizowane wybrane ujęcie, według postaci, języka i części.
2. <Ui i18n="lipsync.calibration.engine" en="Engine">Silnik</Ui>, który rozmieszcza dźwięki w czasie. <Ui i18n="lipsync.engineName.auto" en="Automatic (recommended)">Automatycznie (zalecane)</Ui> wybiera najlepszy dostępny.
3. Twarz i tekst, animowane podczas odtwarzania.
4. Oś czasu: poziom dźwięku, słowa, sylaby, usta, oddechy. Kółko myszy powiększa.
5. Odtwarzanie, <Ui i18n="lipsync.repeat" en="Loop">W pętli</Ui>, prędkość odsłuchu (bez wpływu na plik) i poziom dźwięku.

</ShotLegend>

| Silnik | Źródło momentów |
|---|---|
| <Ui i18n="lipsync.engineName.provider" en="ElevenLabs — included">ElevenLabs — w komplecie</Ui> | Zwracane przez ElevenLabs razem z ujęciem, bez dodatkowych opłat |
| <Ui i18n="lipsync.engineName.alignment" en="ElevenLabs — standalone">ElevenLabs — osobne</Ui> | Płatne dopasowanie dla zaimportowanego dźwięku; nigdy automatyczne |
| <Ui i18n="lipsync.engineName.nativeGuided" en="Local, using the text">Obliczenia lokalne, z tekstem</Ui> | Silnik LSDE prowadzony przez tekst |
| <Ui i18n="lipsync.engineName.nativeFree" en="Local, without the text">Obliczenia lokalne, bez tekstu</Ui> | Sam sygnał: mniej precyzyjny, działa dla każdego języka |

## Poprawki {#corrections}

<DocShot id="lipsync/syllables" alt="Lista sylab: wskazana sylaba z gestami poprawek" />

<ShotLegend for="lipsync/syllables">

1. Sylaba: pozycja, tekst, moment i otwarcie. Kliknięcie ją wskazuje i przenosi do niej odtwarzanie.
2. Przesunięcia: 20 ms albo 100 ms dla niej i kolejnych. Ostatni przycisk cofa poprawkę.
3. Usta, gdy kształt wybrany przez silnik jest niewłaściwy.

</ShotLegend>

Poprawka jest przypisana do tekstu: przetrwa zmianę silnika. <Ui i18n="lipsync.correct.clearAll" en="Undo all">Cofnij wszystko</Ui> usuwa wszystkie poprawki ujęcia.

## Kalibracja {#calibration}

Kalibracja dotyczy wyświetlanej kwestii. Ustawienie domyślne postaci ustawia się w ustawieniach projektu, obok jej głosu.

| Ustawienie | Działanie |
|---|---|
| <Ui i18n="lipsync.calibration.blend" en="Responsiveness">Reaktywność</Ui> | Czas przejścia z jednego kształtu do drugiego |
| <Ui i18n="lipsync.calibration.amplitude" en="Amplitude">Amplituda</Ui> | Otwarcie ust zależne od głośności |
| <Ui i18n="lipsync.calibration.closeGap" en="Close after">Zamknij po</Ui> | Długość ciszy, po której usta się zamykają |
| <Ui i18n="lipsync.calibration.offset" en="Offset">Przesunięcie</Ui> | Przesuwa całą ścieżkę w czasie |
| <Ui i18n="lipsync.calibration.detectHeld" en="Detect held sounds">Wykrywaj dźwięki przeciągnięte</Ui> | Wykrywa nienaturalnie długie samogłoski |

Szczegółowe ustawienia rozwijają się w grupach <Ui i18n="lipsync.calibration.placementGroup" en="Placement">Rozmieszczenie</Ui> i <Ui i18n="lipsync.calibration.blinkGroup" en="Gaze">Spojrzenie</Ui>.

## Usta w grze {#mouths}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ustawienia projektu</Ui> → <Ui i18n="feature.voices" en="Voices">Głosy</Ui> → <Ui i18n="panel.projectSettings.sectionMouths" en="Mouths">Usta</Ui>.

<DocShot id="lipsync/mouths" alt="Sekcja Usta: słownik, motyw, eksport i import planszy, siatka kształtów" />

<ShotLegend for="lipsync/mouths">

1. <Ui i18n="common.dictionary" en="Dictionary">Słownik</Ui>: jakie usta istnieją i jakie dźwięki obejmuje każde z nich.
2. <Ui i18n="common.theme" en="Theme">Motyw</Ui>, grubość kreski i kolory: rysunek podglądu, bez wpływu na dostarczany plik.
3. <Ui i18n="mouths.exportSheet" en="Export">Eksportuj</Ui> i <Ui i18n="common.import" en="Import">Importuj</Ui> planszę: przerysowuje się ją w programie graficznym, a potem importuje ponownie.
4. Kształt: pole wyboru go zachowuje lub usuwa, a jego dźwięki są wymienione pod nim. Usunięty kształt przekazuje swoje dźwięki innemu.

</ShotLegend>

| Słownik | Zastosowanie |
|---|---|
| <Ui i18n="mouths.dictionaryName.prestonBlair9" en="Preston Blair · 9 shapes (2D cartoon)">Preston Blair · 9 kształtów (kreskówka 2D)</Ui> | Animacja 2D; ustawienie domyślne |
| <Ui i18n="mouths.dictionaryName.ovr15" en="Meta OVRLipSync · 15 visemes (3D rigs)">Meta OVRLipSync · 15 wizemów (rigi 3D)</Ui> | Postacie 3D w Unity i Unreal |
| <Ui i18n="mouths.dictionaryName.azure22" en="Azure · 22 visemes (phonetic reference)">Azure · 22 wizemy (odniesienie fonetyczne)</Ui> | Najdokładniejszy |

## Dostarczany plik {#export}

Obliczone ścieżki są zapisywane w projekcie: ponowne otwarcie projektu ich nie przelicza. Nowa wersja silnika przelicza je jednorazowo, na żądanie.

Przy eksporcie audio każde obliczone ujęcie otrzymuje plik `<nazwa>.lipsync.json` obok swojego dźwięku. Zawiera momenty, tekst i usta we wszystkich trzech konwencjach. Zobacz [Dubbing](/pl/voice/voices#export).

## Powiązane strony {#related}

<PageCards pages="voice/voices scenes/blueprint-reader scenes/graph-export integration/unity integration/runtime" />
