---
title: "Generowanie scen"
description: "Żądanie sekwencji pisanej przez LLM lub agenta MCP, przeglądanej w trybie różnic przed akceptacją."
outline: [2, 3]
verified: "2.9.1"
---

# Generowanie scen

LLM lub agent MCP proponuje bloki, a scena przechodzi w tryb różnic. Nic nie zostaje zachowane bez kliknięcia <Ui i18n="common.accept" en="Accept">Akceptuj</Ui>.

<Ui i18n="panel.blueprints.actionAi" en="Generate with AI">Generuj z AI</Ui> w kolumnie akcji kanwy otwiera żądanie. Używany model to domyślny LLM dla tekstów; bez LLM żądanie czeka na agenta MCP. Scena pozostaje zablokowana podczas sesji.

## Żądanie {#window}

<DocShot id="sequence-generation/window" alt="Okno Generuj sekwencję: zakres, dyrektywa, zakończenia, bariery i ustawienia" />

<ShotLegend for="sequence-generation/window">

1. Zakres: <Ui i18n="sequence.window.scopeExtendTitle" en="Extend">Przedłuż</Ui>, <Ui i18n="sequence.window.scopeRewriteTitle" en="Rewrite the texts">Przepisz teksty</Ui> i <Ui i18n="sequence.window.scopeReplaceTitle" en="Replace everything">Zastąp wszystko</Ui>; ta ostatnia opcja proponuje usunięcie wszystkich bloków.
2. <Ui i18n="sequence.window.directive" en="Directive">Dyrektywa</Ui>: co sekwencja ma opowiedzieć. <kbd>↑</kbd> przywołuje poprzednie dyrektywy.
3. <Ui i18n="sequence.window.issues" en="Outcomes">Zakończenia</Ui> i <Ui i18n="sequence.window.guardrails" en="Guardrails">Bariery</Ui>: co scena ma osiągnąć i czego tekst nigdy nie może zdradzić.
4. <Ui i18n="sequence.window.sectionPath" en="Path">Przebieg</Ui>: <Ui i18n="sequence.window.anchor" en="Starting block">Blok początkowy</Ui>, <Ui i18n="sequence.window.blocksRange" en="Blocks">Bloki</Ui>, <Ui i18n="sequence.window.wordsRange" en="Words per line">Słowa na kwestię</Ui>. Granica ustawiona na `0` jest dowolna.
5. Tony. Kliknięcie dodaje ton, a kolejne zwiększają jego intensywność w trzech stopniach; kliknięcie prawym przyciskiem go usuwa.
6. <Ui i18n="sequence.window.kinds" en="Allowed blocks">Dozwolone bloki</Ui> w propozycji.
7. <Ui i18n="sequence.window.shuffle" en="Random">Losowo</Ui> losuje ustawienia, <Ui i18n="common.clear" en="Clear">Wyczyść</Ui> je resetuje, a <Ui i18n="sequence.window.generate" en="Generate">Generuj</Ui> otwiera sesję.

</ShotLegend>

Sekcja <Ui i18n="sequence.window.sectionContext" en="Context">Kontekst</Ui> zawiera ustawienia <Ui i18n="sequence.window.cast" en="Cast">Obsada</Ui>, <Ui i18n="sequence.window.cited" en="Mentioned only">Tylko wspomniani</Ui> (postacie) i <Ui i18n="sequence.window.variables" en="Game data">Dane gry</Ui>.

## Tryb różnic {#diff}

<DocShot id="sequence-generation/diff" alt="Scena w trybie różnic: dodany blok z zieloną ramką, pozostałe przygaszone, oraz HUD generowania" />

<ShotLegend for="sequence-generation/diff">

1. HUD: czas, który upłynął, liczba przebiegów oraz liczba bloków dodanych, zmienionych i usuniętych.
2. <Ui i18n="sequence.hud.retry" en="Retry">Ponów</Ui>: komentarz, po którym propozycja rusza od nowa z bieżącej sceny.
3. <Ui i18n="common.refuse" en="Refuse">Odrzuć</Ui>: scena wraca dokładnie do poprzedniego stanu.
4. <Ui i18n="common.accept" en="Accept">Akceptuj</Ui>: propozycja staje się sceną, jako jeden krok cofania.

</ShotLegend>

| Ramka | Stan |
|---|---|
| Zielona | Blok dodany |
| Żółta | Blok zmieniony: tekst, obsada, właściwości, opcje lub przypadki |
| Czerwona, półprzezroczysta | Blok usunięty |
| Przygaszony | Blok nienaruszony |

Zaproponowany blok można przesuwać, ale nie edytować. Przed ponowieniem dwukrotne kliknięcie oznacza bloki do przerobienia.

## Niepowodzenie {#failed}

HUD wyświetla powód, a następnie <Ui i18n="sequence.hud.resume" en="Resume">Wznów</Ui>, <Ui i18n="sequence.hud.acceptPartial" en="Accept what is there">Przyjmij to, co jest</Ui> i <Ui i18n="common.refuse" en="Refuse">Odrzuć</Ui>. <Ui i18n="sequence.hud.transcript" en="See what was sent to the model">Zobacz, co wysłano do modelu</Ui> pokazuje dokładne żądanie.

## Agent MCP {#agent}

Agent MCP może pełnić rolę LLM: odczytuje żądanie i wysyła bloki w kolejnych przebiegach. W tym czasie HUD wyświetla <Ui i18n="sequence.hud.waitingForAgent" en="Waiting for your agent">Czekam na twojego agenta</Ui>. Agent może też sam otworzyć sesję ([MCP](/pl/ai/mcp)).

## Powiązane strony {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader ai/llm-providers ai/mcp writing/variables" />
