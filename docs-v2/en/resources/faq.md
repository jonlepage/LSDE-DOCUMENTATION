---
title: "FAQ"
description: "Short answers: project file, game files, LLMs, voices, interface, license."
outline: [2, 3]
verified: "2.9.1"
---

# FAQ

## Project {#project}

### What does a `.lsde` file contain? {#lsde-file}

The whole project: keys, texts, properties, scenes, project settings, images and voice takes. Personal preferences and API keys are never in it. See [Project file](/en/getting-started/project-file).

### Can a project be tracked with Git? {#git}

Yes. <Ui i18n="appSettings.projectFolderMirror">Unpacked copy</Ui> also writes the project as a folder of files on every save. See [Project file](/en/getting-started/project-file#git).

### Do V1 projects open? {#v1}

Yes, they are converted when opened; the original file is never modified. See [V1 projects](/en/getting-started/v1-projects).

### Does LSDE write to the game files without warning? {#game-files}

No. It writes only on export: a click, <kbd>Ctrl</kbd> + <kbd>E</kbd>, or an exporter set to run on save. See [Localization](/en/translation/localization).

## LLM {#llm}

### Which LLM providers are supported? {#providers}

OpenAI, Anthropic, Google Gemini, Mistral AI, DeepSeek and Ollama. Without an API key, a free chat service answers. See [LLM providers](/en/ai/llm-providers).

### Where do my API keys go? {#api-keys}

Into the Windows credential vault, on your machine. They never travel in a `.lsde`.

### Can an LLM response overwrite a text? {#llm-writes}

No. It becomes a proposal, which is written only after <Ui i18n="common.accept">Accept</Ui>. See [Pending changes](/en/translation/pending-changes).

### How do I protect a reviewed translation? {#protect}

Approve it: the row becomes read-only and LLM tasks skip it. See [Approval](/en/translation/translation-status).

## Voices {#voices}

### Which voice providers are supported? {#voice-providers}

ElevenLabs, and any server compatible with the OpenAI speech API. See [Voice acting](/en/voice/voices).

### Can several characters say the same line? {#cast}

Yes. Each assigned character has its own takes, and the game chooses who speaks.

## Interface {#interface}

### How do I change the interface language? {#ui-language}

The interface follows working language no. 1. <kbd>F1</kbd> swaps the two working languages.

### Where are all the shortcuts? {#shortcuts}

<Ui i18n="common.help">Help</Ui> → <Ui i18n="feature.shortcuts">Keyboard shortcuts</Ui>, or the [Shortcuts](/en/resources/shortcuts) page.

## License {#license}

### Can I try LSDE? {#trial}

Yes: a free 20-day trial, one per machine. See [License](/en/getting-started/license).

### What happens at the end of the update period? {#updates-end}

Versions published during the period stay usable for life. A newer version requires a renewal.

### Which systems does LSDE run on? {#platforms}

Windows.

## Related pages {#related}

<PageCards pages="getting-started/introduction getting-started/project-file getting-started/license resources/good-practices resources/shortcuts" />
