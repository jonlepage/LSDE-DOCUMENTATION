---
title: "Podsumowania"
description: "Krótka wersja tekstu lub sceny, pisana przez aktywny LLM i oznaczana jako nieaktualna, gdy tekst się zmienia."
outline: [2, 3]
verified: "2.9.1"
---

# Podsumowania

Podsumowanie to krótka wersja długiego tekstu, zapisana we właściwości <Ui i18n="metaField.summary" en="Summary">Podsumowanie</Ui>. Aktywny LLM pisze je jednym kliknięciem, z pominięciem oczekujących zmian; można je też poprawić ręcznie.

## W edytorze {#editor}

<DocShot id="key-summary/editor" alt="Blok edytora z podsumowaniem pod nagłówkiem" />

<ShotLegend for="key-summary/editor">

1. <Ui i18n="panel.dialogEditor.summarize" en="Summarise this text into the key properties">Podsumuj ten tekst we właściwościach klucza</Ui>, a potem <Ui i18n="panel.dialogEditor.summaryRedo" en="Redo the summary">Sporządź podsumowanie ponownie</Ui>.
2. Podsumowanie pod nagłówkiem bloku.

</ShotLegend>

Przycisk nie pojawia się, gdy tekst ma mniej niż 30 znaków ani gdy żaden LLM nie jest dostępny.

| Przycisk | Stan |
|---|---|
| Animowane paski | Trwa tworzenie podsumowania. |
| Przygaszony | Podsumowanie odpowiada bieżącemu tekstowi. |
| Bursztynowy, trójkąt | Tekst zmienił się od czasu podsumowania. Kliknięcie tworzy je ponownie. |
| Czerwony | Ostatnie żądanie nie powiodło się; nic nie zostało zapisane. |

## Folder {#folder}

<DocShot id="key-summary/folder" alt="Pole Podsumowanie folderu w panelu Właściwości, w trybie edycji" />

<ShotLegend for="key-summary/folder">

1. <Ui i18n="panel.properties.summaryRun" en="Summarise">Podsumuj</Ui>: aktywny LLM podsumowuje klucz lub folder.
2. <Ui i18n="panel.properties.summaryClear" en="Clear the summary">Wyczyść podsumowanie</Ui>.

</ShotLegend>

Dla folderu LLM otrzymuje teksty wszystkich jego elementów podrzędnych w kolejności drzewa. W ten sposób uzyskuje się podsumowanie sceny.

## Zasady {#source}

- Do LLM trafia tylko tekst w języku głównym.
- Podsumowanie ma najwyżej 30% słów tekstu i co najmniej 8 słów.
- Pusta odpowiedź lub odpowiedź identyczna z tekstem jest odrzucana.
- Podsumowanie staje się nieaktualne tylko wtedy, gdy tekst zmienia znaczenie: wielkość liter, interpunkcja i spacje się nie liczą.
- Podsumowanie napisane ręcznie lub przez agenta MCP uznaje się za aktualne.
- [Zadanie własne](/pl/ai/llm-tasks) może otrzymać podsumowanie jako kontekst.
- Pasek ukrywa się w ustawieniach aplikacji: <Ui i18n="appSettings.summariesInBlocks" en="Summaries under block headers">Podsumowania pod nagłówkiem bloków</Ui>.

## Powiązane strony {#related}

<PageCards pages="writing/properties writing/dialog-editor ai/llm-providers ai/llm-tasks settings/app-settings" />
