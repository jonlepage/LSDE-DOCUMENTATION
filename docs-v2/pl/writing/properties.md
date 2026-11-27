---
title: "Właściwości"
description: "Pola klucza lub folderu: opis, notatka, ikona, kolor, zrzuty ekranu i pola projektu."
outline: [2, 3]
verified: "2.10.0"
---

# Właściwości

Panel pokazuje pola zaznaczonego klucza i jego folderów nadrzędnych, jedną kartę na poziom. Wartość ustawiona na folderze nie jest dziedziczona.

## Linia przodków {#lineage}

<DocShot id="properties/lineage" alt="Panel Właściwości: karta klucza i karta jego folderu nadrzędnego" />

<ShotLegend for="properties/lineage">

1. <Ui i18n="panel.properties.recursionLimit" en="Recursion limit">Limit rekurencji</Ui>: liczba wyświetlanych elementów nadrzędnych. `0` sięga aż do najwyższego poziomu.
2. Karta zaznaczonego klucza.
3. <Ui i18n="panel.properties.edit" en="Edit">Edytuj</Ui> przełącza kartę w tryb edycji.
4. Karta folderu nadrzędnego. Kliknięcie jego ścieżki pokazuje linię przodków tego folderu.
5. <Ui i18n="panel.properties.noValues" en="No property set">Żadna właściwość nie jest wypełniona</Ui>: na tym poziomie nie wypełniono żadnego pola.

</ShotLegend>

Poza trybem edycji karta pokazuje tylko wypełnione pola.

## Edycja {#edit}

<DocShot id="properties/edit-mode" alt="Karta klucza w trybie edycji, wszystkie pola widoczne" />

<ShotLegend for="properties/edit-mode">

1. <Ui i18n="panel.properties.done" en="Done">Zakończ</Ui> kończy edycję. W trybie edycji może być tylko jedna karta naraz.
2. <Ui i18n="common.aiTasks" en="AI tasks">Zadania AI</Ui>: korekta, przeredagowanie lub tłumaczenie długiego pola. Zobacz [Zadania LLM](/pl/ai/llm-tasks).
3. Ikona klucza w drzewie.
4. <Ui i18n="gallery.import" en="Import images">Importuj obrazy</Ui>, przeciągnij je i upuść albo wklej skrótem <kbd>Ctrl</kbd> + <kbd>V</kbd>.
5. <Ui i18n="panel.properties.summaryRun" en="Summarise">Podsumuj</Ui>: aktywny LLM pisze podsumowanie tekstu. Zobacz [Podsumowania](/pl/writing/key-summary).
6. <Ui i18n="panel.properties.newFieldPlaceholder" en="+ new field…">+ nowe pole…</Ui>: wpisz nazwę i naciśnij <kbd>Enter</kbd>, aby dodać pole do projektu.

</ShotLegend>

## Pola LSDE {#builtin}

| Pole | Typ | Działanie |
|---|---|---|
| <Ui i18n="common.description" en="Description">Opis</Ui> | Długi tekst | |
| Notatka | Długi tekst | |
| <Ui i18n="metaField.index" en="Index">Indeks</Ui> | Liczba | |
| <Ui i18n="common.icon" en="Icon">Ikona</Ui> | 16 ikon | Zastępuje ikonę wiersza w drzewie |
| <Ui i18n="common.color" en="Colour">Kolor</Ui> | Kolor | Barwi ikonę wiersza |
| <Ui i18n="metaField.captures" en="Screenshots">Zrzuty ekranu</Ui> | Obrazy | |
| <Ui i18n="metaField.sequence" en="Sequence">Sekwencja</Ui> | Pole wyboru, foldery | Folder eksportuje się jako tablica, jeśli jego elementy podrzędne to `0`, `1`, `2`… bez luk. Zaznaczane przy imporcie listy. |
| <Ui i18n="metaField.summary" en="Summary">Podsumowanie</Ui> | Długi tekst | Zobacz [Podsumowania](/pl/writing/key-summary) |
| <Ui i18n="metaField.voiceContext" en="Voice context">Kontekst głosowy</Ui> | Pole wyboru, foldery | Ujęcia kluczy z folderu wysyłają teksty wypowiedziane tuż przed nimi. Zobacz [Kontekst głosowy](/pl/voice/voices#voice-context). |

## Pola projektu {#project-fields}

<Ui i18n="panel.projectSettings.title" en="Project settings">Ustawienia projektu</Ui> → <Ui i18n="feature.properties" en="Properties">Właściwości</Ui>.

| | Pola LSDE | Dodane pola |
|---|---|---|
| Zmiana nazwy | tak | tak |
| Ukrywanie | tak | tak |
| Usuwanie | nie | tak |
| Typ, zakres | stałe | tekst, długi tekst, liczba, znacznik, ikona, kolor; klucze, foldery lub oba |

- Identyfikator pola powstaje z jego nazwy przy tworzeniu i potem się nie zmienia.
- Ukryte pole zachowuje swoje wartości.
- Odznaczony znacznik nie zapisuje w projekcie żadnej wartości.

## Powiązane strony {#related}

<PageCards pages="writing/keys-tree writing/dialog-editor writing/key-summary settings/project-settings translation/localization" />
