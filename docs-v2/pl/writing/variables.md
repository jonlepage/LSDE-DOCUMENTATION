---
title: "Karty"
description: "Postacie, przedmioty i miejsca gry: karty, tagi przywoływane w tekście, kategorie i role."
outline: [2, 3]
verified: "2.10.0"
---

# Karty

Karta opisuje postać, przedmiot lub miejsce, przywoływane w tekście za pomocą tagu. Kartami zarządza się w sekcji <Ui i18n="panel.projectSettings.title" en="Project settings">Ustawienia projektu</Ui> → <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">Zmienne</Ui>.

## Lista {#list}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="variables/list" alt="Lista kategorii i kart" />
</template>

<ShotLegend for="variables/list">

1. <Ui i18n="common.category" en="Category">Kategoria</Ui> tworzy kategorię.
2. <Ui i18n="panel.projectSettings.addCard" en="Card">Karta</Ui> tworzy kartę w zaznaczonej kategorii.
3. Kategoria z ikoną swojej roli i liczbą kart.
4. Karta. Dwukrotne kliknięcie zmienia jej nazwę; <kbd>Del</kbd> ją usuwa, bez potwierdzenia.

</ShotLegend>
</SideBySide>

| Prawy przycisk na | Menu |
|---|---|
| Karcie | <Ui i18n="panel.references.findAll" en="Find all references">Znajdź wszystkie odwołania</Ui>, <Ui i18n="common.rename" en="Rename">Zmień nazwę</Ui>, <Ui i18n="panel.projectSettings.deleteCard" en="Delete card">Usuń kartę</Ui> |
| Kategorii | <Ui i18n="panel.projectSettings.addCardHere" en="New card here">Nowa karta tutaj</Ui>, <Ui i18n="common.rename" en="Rename">Zmień nazwę</Ui>, <Ui i18n="panel.projectSettings.deleteCategory" en="Delete category">Usuń kategorię</Ui> |

Usunięcie kategorii zachowuje jej karty: trafiają do <Ui i18n="panel.projectSettings.unclassified" en="Unfiled">Nieskategoryzowane</Ui>.

## Karta {#card}

<DocShot id="variables/card" alt="Szczegóły karty: tagi, klucz nazwy, wygląd, nazwa eksportowa" />

<ShotLegend for="variables/card">

1. <Ui i18n="common.enabled" en="Active">Włączone</Ui>. Po odznaczeniu karta nie jest już rozpoznawana: jej token wyświetla się w surowej postaci, a karta znika ze scen i podpowiedzi.
2. <Ui i18n="panel.projectSettings.tagsLabel" en="Tags">Tagi</Ui>: to, co przywołuje tekst. Tag jest unikalny bez względu na wielkość liter. Zamiast nazwy używaj identyfikatora (`a1`).
3. <Ui i18n="panel.projectSettings.nameKeyLabel" en="Name key">Klucz nazwy</Ui>: klucz, który przechowuje nazwę karty w każdym języku.
4. <Ui i18n="panel.projectSettings.inlineIcon" en="Icon in text">Ikona w tekście</Ui>: emoji lub obraz, który zastępuje token w edytorze. Obraz ma pierwszeństwo przed emoji.
5. <Ui i18n="panel.projectSettings.portraitIcon" en="Card portrait">Portret karty</Ui>: obraz podglądu karty po najechaniu. Gdy pole jest puste, podgląd używa ikony z tekstu.
6. <Ui i18n="common.textColor" en="Text colour">Kolor tekstu</Ui> i <Ui i18n="common.background" en="Background">Tło</Ui> tokenu.
7. <Ui i18n="panel.projectSettings.extraLabel" en="Extra">Extra</Ui>: dowolny tekst wyświetlany w prawym górnym rogu podglądu.
8. <Ui i18n="panel.projectSettings.exportNameLabel" en="Export name">Nazwa eksportowa</Ui>: nazwa, którą otrzymuje gra. Gdy pole jest puste, jest nią pierwszy tag.

</ShotLegend>

<DocShot id="variables/card-texts" alt="Właściwości, notatka i dyrektywa dla LLM na karcie" />

<ShotLegend for="variables/card-texts">

1. <Ui i18n="common.properties" en="Properties">Właściwości</Ui>: pola zdefiniowane przez kategorię.
2. <Ui i18n="common.configure" en="Configure">Konfiguruj</Ui> otwiera kategorię, aby ustawić jej właściwości.
3. <Ui i18n="common.note" en="Note">Notatka</Ui>: tekst dla zespołu, wyświetlany w dolnej części podglądu i w szczegółach [podpowiedzi](/pl/writing/suggestions).
4. <Ui i18n="panel.projectSettings.llmDirectiveLabel" en="LLM directive">Dyrektywa dla LLM</Ui>: wskazówki dla LLM, na przykład ton postaci. Nie wyświetla się w podglądzie.

</ShotLegend>

## Kategoria {#category}

<DocShot id="variables/category" alt="Szczegóły kategorii: rola, właściwości kart, nazwy eksportowe" />

<ShotLegend for="variables/category">

1. <Ui i18n="panel.projectSettings.categoryRole" en="Role in the software">Rola w programie</Ui>: określa, gdzie karty są używane (tabela poniżej).
2. Pole wyboru pokazuje właściwość w podglądach kart. Po odznaczeniu wartości pozostają.
3. Typ właściwości: <Ui i18n="common.text" en="Text">Tekst</Ui>, <Ui i18n="common.longText" en="Long text">Długi tekst</Ui>, <Ui i18n="common.number" en="Number">Liczba</Ui>, <Ui i18n="panel.projectSettings.fieldTypeBoolean" en="Boolean">Boolean</Ui>, <Ui i18n="common.color" en="Colour">Kolor</Ui>.
4. Liczba kart, które mają wypełnioną tę właściwość.
5. Przenieś wyżej, przenieś niżej, usuń. Właściwość utworzona ponownie pod tą samą nazwą odzyskuje swoje wartości.
6. <Ui i18n="panel.projectSettings.addFieldButton" en="Property">Właściwość</Ui> dodaje właściwość do wszystkich kart kategorii.
7. <Ui i18n="panel.projectSettings.exportNamesLabel" en="Export names">Nazwy eksportowe</Ui> kart, używane, jeśli kategoria ma rolę.

</ShotLegend>

| Rola | Zastosowanie |
|---|---|
| <Ui i18n="common.none" en="None">Brak</Ui> | Tylko porządkowanie |
| <Ui i18n="panel.projectSettings.roleCharacters" en="Characters">Postacie</Ui> | Obsada bloków sceny i głosów |
| <Ui i18n="panel.projectSettings.roleEmotions" en="Emotions">Emocje</Ui> | Słownictwo bloków sceny |
| <Ui i18n="panel.projectSettings.rolePlaces" en="Places">Miejsca</Ui> | Sceneria proponowana przy [generowaniu scen](/pl/scenes/sequence-generation) |

Pod rolą opcja <Ui i18n="panel.projectSettings.categoryUnspoken" en="Not spoken">Nie jest wypowiadane</Ui> służy znacznikom przeznaczonym dla silnika, takim jak `{{eye10:800}}`. Ich tokeny nie dzielą już kwestii i znikają z tekstu wysyłanego do głosu; pozostają w tekście gry.

Zaznaczenie tej opcji dezaktualizuje ujęcia, które zawierały te tokeny. Zobacz [Dubbing](/pl/voice/voices#takes).

## W tekście {#in-text}

<DocShot id="variables/hover" alt="Podgląd karty otwarty po najechaniu na token w edytorze" />

<ShotLegend for="variables/hover">

1. Token wyświetlany z ikoną karty.
2. Tagi karty.
3. Wypełnione właściwości.
4. Notatka karty.
5. <Ui i18n="variableCard.usageCount" en="references in the project">odwołań w projekcie</Ui>: kliknięcie otwiera panel odwołań.

</ShotLegend>

Po najechaniu na token podgląd się otwiera, a potem zamyka. Gdy kursor tekstowy jest w tokenie, podgląd pozostaje otwarty i można go klikać.

Nowy projekt przywołuje kartę za pomocą trzech dekoratorów: `{{@a1}}`, `{{a1}}` i `{:a1}`. Zobacz <Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">Dekoratory</Ui>.

## Odwołania {#references}

Panel <Ui i18n="panel.references.title" en="References">Odwołania</Ui> wymienia miejsca, w których karta jest przywoływana, jeden wiersz na cytowanie: klucz, język i fragment tekstu. Kliknięcie wiersza przenosi klucz do edytora.

Otwiera się go przez kliknięcie karty prawym przyciskiem → <Ui i18n="panel.references.findAll" en="Find all references">Znajdź wszystkie odwołania</Ui> albo przez liczbę odwołań w dolnej części jej podglądu. Lista aktualizuje się w trakcie pisania i ma tyle wierszy, ile cytowań podaje podgląd.

Odczytywane są tylko teksty kluczy: notatki, właściwości i pola bloków sceny nie są uwzględniane.

## Powiązane strony {#related}

<PageCards pages="writing/dialog-editor writing/suggestions scenes/blueprints scenes/sequence-generation voice/voices settings/project-settings" />
