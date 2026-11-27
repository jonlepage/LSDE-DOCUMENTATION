---
title: "Dubbing"
description: "Głosy postaci, obsada kwestii, generowane ujęcia, przetwarzanie dźwięku i eksport audio."
outline: [2, 3]
verified: "2.10.0"
---

# Dubbing

Każda postać przypisana do klucza wypowiada tekst własnym głosem; gra w czasie działania wybiera, kto mówi. Głosy pochodzą z ElevenLabs lub z serwera zgodnego z OpenAI, z twoimi kluczami.

## Głos postaci {#character}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ustawienia projektu</Ui> → <Ui i18n="feature.voices" en="Voices">Głosy</Ui> → <Ui i18n="panel.voiceSettings.actorVoices" en="Character voices">Głosy postaci</Ui>.

<DocShot id="voices/character-voice" alt="Głosy postaci: rozwinięta postać z głosem, prędkością i instrukcją gry aktorskiej" />

<ShotLegend for="voices/character-voice">

1. Wybrany głos lub <Ui i18n="common.noVoice" en="No voice">Brak głosu</Ui>.
2. Głos wybrany z listy dostawcy lub wpisany przez jego identyfikator.
3. <Ui i18n="panel.voices.speed" en="Speed">Prędkość</Ui>: `1` to naturalne tempo modelu.
4. <Ui i18n="panel.voices.instructions" en="Instructions">Instrukcje</Ui>: wskazówka gry aktorskiej wysyłana z tekstem, dla modeli, które ją odczytują.

</ShotLegend>

- <Ui i18n="common.processing" en="Processing">Przetwarzanie</Ui> grupuje filtry dźwięku: wysokość, korektor, pogłos, echo…
- Zakładki języków ustawiają osobny głos dla każdego języka. Nieustawiony język dziedziczy po języku głównym.
- Wiersz próbny nagrywa próbkę, zanim głos zostanie przypisany całej roli.
- Każdy dostawca zachowuje własne ustawienia; powrót do niego je przywraca.

## Panel {#panel}

<DocShot id="voices/panel" alt="Panel głosów kwestii: jedna przypisana postać, nagrany język angielski" />

<ShotLegend for="voices/panel">

1. Postacie. Kliknięcie przypisuje postać do tego klucza lub ją usuwa.
2. Język: <Ui i18n="panel.voices.localeCount" en="1 line(s) to record">Kwestie do nagrania: 1</Ui> i postęp wybranych ujęć.
3. Wiersz postaci z początkiem tekstu.
4. Jej głos tylko dla tej kwestii.
5. Jej przetwarzanie tylko dla tej kwestii.

</ShotLegend>

- W kwestii ze sceny obsada jest obsadą bloku na kanwie.
- Cienka linia w kolorze akcentu sygnalizuje ustawienie właściwe dla kwestii. <Ui i18n="panel.voices.restoreDefaults" en="Back to this character's project default">Wróć do domyślnych ustawień projektu dla tej postaci</Ui> je usuwa.
- Dla folderu panel wymienia wybrane ujęcia wszystkich jego kluczy. <Ui i18n="panel.voices.playFolder" en="Play the whole scene, in order">Odtwórz całą scenę, po kolei</Ui> odtwarza je jedno po drugim.

## Ujęcia {#takes}

<DocShot id="voices/take" alt="Część tekstu i jej ujęcie: przyciski generowania, fala dźwiękowa, receptura ujęcia" />

<ShotLegend for="voices/take">

1. <Ui i18n="panel.voices.generate" en="Generate this part">Generuj tę część</Ui>: jedno wywołanie dostawcy, płatne, jeśli dostawca pobiera opłaty.
2. <Ui i18n="panel.voices.improveForSpeech" en="Improve for TTS">Popraw pod TTS</Ui>: zadanie LLM przepisuje tekst pod kątem głosu. Tekst klucza się nie zmienia.
3. <Ui i18n="panel.voices.importTake" en="Import an audio file for this chunk">Importuj plik audio dla tego fragmentu</Ui>: nagranie wykonane gdzie indziej.
4. <Ui i18n="panel.voices.acceptTake" en="Check the take that ships to the game">Zaznacz ujęcie, które trafi do gry</Ui>. Dalej: numer, data, czas trwania, rozmiar i receptura ujęcia.
5. Odsłuchanie ujęcia z jego przetwarzaniem.

</ShotLegend>

- Ujęcia nigdy się nie modyfikuje: generuje się kolejne.
- Pierwsze ujęcie jest wybierane automatycznie.
- Kilka zaznaczonych ujęć to warianty: gra losuje jedno z nich.
- Długi tekst dzieli się na części przy znacznikach, każda z własnymi ujęciami. Tokeny kategorii, która [nie jest wypowiadana](/pl/writing/variables#category), nie dzielą tekstu: znikają z wypowiadanego tekstu.

Wybrane ujęcie staje się <Ui i18n="panel.voices.outdated" en="outdated">nieaktualne</Ui>, gdy nie mówi już tego, co usłyszelibyśmy po ponownym wygenerowaniu. Etykietka nagłówka postaci podaje powody:

| Powód | Przyczyna |
|---|---|
| <Ui i18n="panel.voices.stale" en="text changed">tekst zmieniony</Ui> | Tekst kwestii zmienił się od czasu ujęcia. |
| `Lise → Harry` | Postać nie ma już tego samego głosu u tego dostawcy. |
| <Ui i18n="panel.voices.pronunciationOutdated" en="pronunciation changed">wymowa zmieniona</Ui> | Wymowa ustawiona dla języka jest sprzeczna z ujęciem. |

- Dla folderu nieaktualny klucz zostaje oznaczony ostrzeżeniem, a nagłówek języka podaje liczbę nieaktualnych ujęć.
- W recepturze wybranego ujęcia głos, którego postać już nie ma, jest zapisany na pomarańczowo.
- Zmiana dostawcy, modelu lub suwaka nie dezaktualizuje żadnego ujęcia. Zaimportowane ujęcie nigdy nie staje się nieaktualne z powodu głosu.

## Kontekst głosowy {#voice-context}

Scena podzielona na klucze daje niespójną intonację: każda kwestia trafia do dostawcy osobno. Kontekst głosowy wysyła z każdym ujęciem teksty wypowiedziane tuż przed nim. Głos odczytuje je dla intonacji, nie wymawiając ich.

Zaznacz właściwość <Ui i18n="metaField.voiceContext" en="Voice context">Kontekst głosowy</Ui> folderu w panelu [Właściwości](/pl/writing/properties). Obowiązuje dla wszystkich kluczy folderu; każdy klucz zachowuje własne ujęcie.

| Gdzie | Co jest „przed” |
|---|---|
| W folderze | Poprzednie klucze w kolejności drzewa kluczy. |
| W scenie | Kwestie wcześniejsze, idąc wstecz po połączeniach. Po opcji przejście wstecz zaczyna się od bloku wyboru. |
| Dla części 2 lub dalszej | Wcześniejsze teksty, a potem poprzednie części tego samego klucza. |

- Kontekst sięga wstecz, aż zbierze co najmniej 15 znaków, zaczynając od najbliższej kwestii.
- Tokeny są usuwane: kontekst to tekst w postaci, w jakiej wypowiada go głos.
- Gwiazdka pod częścią sygnalizuje, że zostanie wysłany kontekst; jej etykietka go pokazuje. Gwiazdka zmienia kolor na pomarańczowy, gdy wybrany model odrzuca kontekst.

::: warning Modele, które odrzucają kontekst
W ElevenLabs `eleven_v3` i `eleven_v3_conversational` odrzucają kontekst; serwer zgodny z OpenAI nigdy go nie otrzymuje. Ujęcie jest wtedy generowane bez kontekstu, po ostrzeżeniu z opcją <Ui i18n="panel.voices.precedingContextWarningSilence" en="Don't warn again in this project">Nie ostrzegaj więcej w tym projekcie</Ui>.
:::

## Wymowa {#pronunciations}

Kliknięcie słowa prawym przyciskiem uczy głos innej wymowy dla całego języka; zapisany tekst się nie zmienia. Pełna lista: <Ui i18n="panel.voices.pronunciations" en="Pronunciations of this language">Wymowa w tym języku</Ui>.

## Eksport audio {#export}

Wybrane ujęcia trafiają do gry przez eksporter z zaznaczoną opcją <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">Pliki audio</Ui>. <Ui i18n="panel.projectSettings.exporterVoiceNaming" en="File naming">Nazewnictwo plików</Ui> tworzy nazwę każdego pliku. Zobacz [Eksport scen](/pl/scenes/graph-export).

- Dźwięk jest eksportowany z przetwarzaniem.
- Plik już zapisany i niezmieniony nie jest zapisywany ponownie.
- Eksport audio wchodzi w skład planów Profesjonalny, Firmowy i Edukacyjny.

Ujęcia są zapisywane w pliku `.lsde`. Dostawcę wybiera się na stronie [Dostawcy LLM](/pl/ai/llm-providers).

## Powiązane strony {#related}

<PageCards pages="voice/lipsync writing/variables scenes/blueprints scenes/graph-export ai/llm-providers" />
