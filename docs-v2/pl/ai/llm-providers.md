---
title: "Dostawcy LLM"
description: "Klucze API, modele, dostawca wybrany dla tekstu i głosu oraz domyślny LLM bez klucza."
outline: [2, 3]
verified: "2.9.1"
---

# Dostawcy LLM

Twoje klucze API obowiązują we wszystkich projektach. Ustawia się je w sekcji <Ui i18n="panel.appSettings.title" en="App settings">Ustawienia aplikacji</Ui> → <Ui i18n="panel.appSettings.sectionProviders" en="AI providers">Dostawcy AI</Ui>.

| Zastosowanie | Dostawcy |
|---|---|
| Tekst | OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek, Ollama |
| Głos | ElevenLabs, dowolny serwer zgodny z OpenAI |

Klucze są szyfrowane w sejfie systemu Windows, poza projektami, i po zapisaniu nie są już wyświetlane.

## Dostawcy {#providers}

<DocShot id="llm-providers/providers" alt="Ekran Dostawcy AI: lista dostawców tekstu i głosu, a pod nią dostawca wybrany dla każdego zastosowania" />

<ShotLegend for="llm-providers/providers">

1. Dostawcy tekstu. <Ui i18n="common.byDefault" en="Default">Domyślnie</Ui> oznacza tego, który odpowiada.
2. Dostawcy głosu.
3. <Ui i18n="panel.appSettings.activeTitle" en="Active provider">Wybrany dostawca</Ui> dla tekstu: odpowiada na zadania i w Asystencie. Wiersz pod spodem mówi, czego brakuje.
4. Dostawca wybrany dla głosów.

</ShotLegend>

## Karta {#card}

<DocShot id="llm-providers/card" alt="Rozwinięta karta OpenAI: klucze API, rotacja kluczy, model, zużycie" />

<ShotLegend for="llm-providers/card">

1. <Ui i18n="panel.appSettings.keysTitle" en="API keys">Klucze API</Ui>: wklej klucz i naciśnij <kbd>Enter</kbd>. Karta może zawierać kilka kluczy.
2. <Ui i18n="panel.appSettings.rotationEnable" en="Switch to the next key on error">Przełącz na następny klucz w razie błędu</Ui>, z opcjami <Ui i18n="panel.appSettings.rotationCycles" en="Maximum passes">Maksymalna liczba przebiegów</Ui> i <Ui i18n="panel.appSettings.rotationDelay" en="Wait between passes">Odstęp między przebiegami</Ui>.
3. <Ui i18n="panel.appSettings.model" en="Model">Model</Ui>: lista pochodzi od dostawcy po zweryfikowaniu klucza. Serce dodaje model do ulubionych.
4. <Ui i18n="panel.appSettings.checkUsage" en="Check my usage">Sprawdź moje zużycie</Ui> otwiera stronę zużycia u dostawcy.

</ShotLegend>

- Ollama i zgodny serwer głosu wymagają adresu; klucz jest opcjonalny.
- LSDE nie sumuje kosztów: zużycie sprawdza się u dostawcy.

## Stopka okna {#footer}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="llm-providers/footer" alt="Plakietki dostawców w stopce okna" />
</template>

<ShotLegend for="llm-providers/footer">

1. Plakietka dostawcy tekstu.
2. Plakietka dostawcy głosu.

</ShotLegend>

</SideBySide>

| Gest | Działanie |
|---|---|
| Kliknięcie | Wybiera dostawcę lub cofa wybór. Bez klucza otwiera jego ustawienia. |
| Prawy przycisk | Wyświetla ulubione modele. |

Menu <Ui i18n="menu.llm" en="LLM">LLM</Ui> na pasku tytułu robi to samo.

## Domyślny LLM {#fallback}

Bez aktywnego klucza dla tekstu LSDE przekazuje żądania do darmowej wersji usługi czatu, w oknie programu.

<DocShot id="llm-providers/fallback" alt="Blok domyślnego LLM: usługa, okno, przyciski Otwórz i Przetestuj rezerwę" />

<ShotLegend for="llm-providers/fallback">

1. <Ui i18n="panel.appSettings.fallbackService" en="Service">Usługa</Ui>: ChatGPT, Google Gemini, Mistral Le Chat, DeepSeek.
2. <Ui i18n="panel.appSettings.fallbackVisibleHint" en="Show the window while it works">Pokazuj okno podczas pracy</Ui>, <Ui i18n="panel.appSettings.fallbackFreshHint" en="Start each request in a fresh conversation">Zaczynaj każde żądanie w nowej rozmowie</Ui>.
3. <Ui i18n="panel.appSettings.fallbackOpen" en="Open">Otwórz</Ui> okno, aby się w nim zalogować; <Ui i18n="common.reset" en="Reset">Resetuj</Ui> czyści jego sesję.
4. <Ui i18n="panel.appSettings.fallbackTest" en="Test the fallback">Przetestuj rezerwę</Ui>: pełna wymiana z usługą w obie strony.

</ShotLegend>

Darmowa wersja ma limity swojego dostawcy, w tym limit godzinowy.

<Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">Ukryj AI</Ui> w sekcji <Ui i18n="panel.appSettings.sectionGeneral" en="General">Ogólne</Ui> usuwa wszystko, co prowadzi do LLM.

## Powiązane strony {#related}

<PageCards pages="translation/translate-with-llm ai/llm-tasks ai/assistant voice/voices ai/mcp" />
