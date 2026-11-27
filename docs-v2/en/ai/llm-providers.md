---
title: "LLM providers"
description: "API keys, models, active provider for text and voice, default LLM without a key."
outline: [2, 3]
verified: "2.9.1"
---

# LLM providers

Your API keys apply to every project. They are set in <Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="panel.appSettings.sectionProviders">AI providers</Ui>.

| Use | Providers |
|---|---|
| Text | OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek, Ollama |
| Voice | ElevenLabs, any OpenAI-compatible server |

The keys are encrypted in the Windows credential vault, outside the projects, and are never shown again after saving.

## Providers {#providers}

<DocShot id="llm-providers/providers" alt="AI providers screen: the list of text and voice providers, then the active provider for each use" />

<ShotLegend for="llm-providers/providers">

1. The text providers. <Ui i18n="common.byDefault">Default</Ui> marks the one that answers.
2. The voice providers.
3. <Ui i18n="panel.appSettings.activeTitle">Active provider</Ui> for text: it answers the tasks and the Assistant. The line below says what is missing.
4. The active provider for voices.

</ShotLegend>

## Card {#card}

<DocShot id="llm-providers/card" alt="OpenAI card expanded: API keys, key rotation, model, usage" />

<ShotLegend for="llm-providers/card">

1. <Ui i18n="panel.appSettings.keysTitle">API keys</Ui>: paste the key then <kbd>Enter</kbd>. A card can hold several keys.
2. <Ui i18n="panel.appSettings.rotationEnable">Switch to the next key on error</Ui>, with <Ui i18n="panel.appSettings.rotationCycles">Maximum passes</Ui> and <Ui i18n="panel.appSettings.rotationDelay">Wait between passes</Ui>.
3. <Ui i18n="panel.appSettings.model">Model</Ui>: the list comes from the provider once the key is verified. The heart marks a model as a favorite.
4. <Ui i18n="panel.appSettings.checkUsage">Check my usage</Ui> opens the provider's usage page.

</ShotLegend>

- Ollama and the compatible voice server require an address; the key is optional.
- LSDE does not total any cost: check usage at the provider.

## Window footer {#footer}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="llm-providers/footer" alt="Provider badges in the window footer" />
</template>

<ShotLegend for="llm-providers/footer">

1. The badge of a text provider.
2. The badge of a voice provider.

</ShotLegend>

</SideBySide>

| Input | Effect |
|---|---|
| Click | Selects or deselects the provider. Without a key, opens its settings. |
| Right-click | Lists the favorite models. |

The <Ui i18n="menu.llm">LLM</Ui> menu in the title bar does the same.

## Default LLM {#fallback}

Without an active key for text, LSDE hands the requests to the free version of a chat service, in a window of the software.

<DocShot id="llm-providers/fallback" alt="Default LLM block: service, window, Open and Test the fallback buttons" />

<ShotLegend for="llm-providers/fallback">

1. <Ui i18n="panel.appSettings.fallbackService">Service</Ui>: ChatGPT, Google Gemini, Mistral Le Chat, DeepSeek.
2. <Ui i18n="panel.appSettings.fallbackVisibleHint">Show the window while it works</Ui>, <Ui i18n="panel.appSettings.fallbackFreshHint">Start each request in a fresh conversation</Ui>.
3. <Ui i18n="panel.appSettings.fallbackOpen">Open</Ui> the window to sign in; <Ui i18n="common.reset">Reset</Ui> clears its session.
4. <Ui i18n="panel.appSettings.fallbackTest">Test the fallback</Ui>: a full round trip with the service.

</ShotLegend>

A free version keeps the limits of its provider, including an hourly quota.

<Ui i18n="appSettings.aiFeaturesHidden">Hide AI</Ui>, in the <Ui i18n="panel.appSettings.sectionGeneral">General</Ui> section, removes everything that leads to LLMs.

## Related pages {#related}

<PageCards pages="translation/translate-with-llm ai/llm-tasks ai/assistant voice/voices ai/mcp" />
