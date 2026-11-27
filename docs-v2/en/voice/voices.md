---
title: "Voice acting"
description: "Character voices, cast of the lines, generated takes, sound processing, audio export."
outline: [2, 3]
verified: "2.10.0"
---

# Voice acting

Each character assigned to a key says the text with its own voice; the game chooses who speaks at runtime. Voices come from ElevenLabs or from an OpenAI-compatible server, with your keys.

## Character voice {#character}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="feature.voices">Voices</Ui> → <Ui i18n="panel.voiceSettings.actorVoices">Character voices</Ui>.

<DocShot id="voices/character-voice" alt="Character voices: one character expanded, with its voice, speed and acting instruction" />

<ShotLegend for="voices/character-voice">

1. The selected voice, or <Ui i18n="common.noVoice">No voice</Ui>.
2. The voice, chosen from the provider's list or typed in by its identifier.
3. <Ui i18n="panel.voices.speed">Speed</Ui>: `1` is the model's natural pace.
4. <Ui i18n="panel.voices.instructions">Instructions</Ui>: the acting instruction sent with the text, for the models that read it.

</ShotLegend>

- <Ui i18n="common.processing">Processing</Ui> groups the sound filters: pitch, equalizer, reverb, echo…
- The language tabs set one voice per language. A language without settings inherits from the main language.
- The test row records a sample before you give the voice to the whole role.
- Each provider keeps its own settings; switching back to one restores them.

## Panel {#panel}

<DocShot id="voices/panel" alt="Voices panel of a line: one character assigned, the English language recorded" />

<ShotLegend for="voices/panel">

1. The characters. A click assigns a character to this key or removes it.
2. A language: <Ui i18n="panel.voices.localeCount">1 line(s) to record</Ui>, and the progress of the selected takes.
3. A character's row, with the start of the text.
4. Its voice for this line only.
5. Its processing for this line only.

</ShotLegend>

- On a scene line, the cast is that of the block on the canvas.
- An accent-colored bar marks a setting specific to the line. <Ui i18n="panel.voices.restoreDefaults">Back to this character's project default</Ui> clears it.
- On a folder, the panel lists the selected takes of all its keys. <Ui i18n="panel.voices.playFolder">Play the whole scene, in order</Ui> plays them one after the other.

## Takes {#takes}

<DocShot id="voices/take" alt="A part of the text and its take: generation buttons, waveform, take recipe" />

<ShotLegend for="voices/take">

1. <Ui i18n="panel.voices.generate">Generate this part</Ui>: one call to the provider, billed if the provider bills.
2. <Ui i18n="panel.voices.improveForSpeech">Improve for TTS</Ui>: an LLM task rewrites the text for the voice. The key's text does not change.
3. <Ui i18n="panel.voices.importTake">Import an audio file for this chunk</Ui>: a recording made elsewhere.
4. <Ui i18n="panel.voices.acceptTake">Check the take that ships to the game</Ui>. Then come the take's number, date, duration, size and recipe.
5. Play the take, with its processing.

</ShotLegend>

- A take is never modified: you generate another one.
- The first take is selected automatically.
- Several checked takes are variants: the game picks one at random.
- A long text is split into parts at the markers, each with its own takes. The tokens of a [Not spoken](/en/writing/variables#category) category do not split it: they are left out of the spoken text.

A selected take becomes <Ui i18n="panel.voices.outdated">outdated</Ui> when it no longer says what you would hear by regenerating. The tooltip of the character header gives the reasons:

| Reason | Cause |
|---|---|
| <Ui i18n="panel.voices.stale">text changed</Ui> | The line's text has changed since the take. |
| `Lise → Harry` | The character no longer has the same voice with this provider. |
| <Ui i18n="panel.voices.pronunciationOutdated">pronunciation changed</Ui> | A pronunciation of the language contradicts the take. |

- On a folder, an outdated key shows an alert, and the language header counts the outdated takes.
- In the recipe of a selected take, a voice the character no longer has is written in orange.
- Changing the provider, the model or a slider makes no take outdated. An imported take is never outdated because of its voice.

## Voice context {#voice-context}

A scene split into keys gives disjointed intonations: each line goes to the provider on its own. Voice context sends, with each take, the texts spoken just before. The voice reads them for its intonation, without saying them.

Check the <Ui i18n="metaField.voiceContext">Voice context</Ui> property of a folder, in the [Properties](/en/writing/properties) panel. It applies to every key of the folder; each key keeps its own take.

| Where | What counts as “before” |
|---|---|
| In a folder | The previous keys, in keys tree order. |
| In a scene | The upstream lines, following the connections backwards. After an option, it goes back from the choice block. |
| For part 2 or later | The earlier texts, then the previous parts of the same key. |

- The context goes back until it gathers at least 15 characters, the nearest line first.
- Tokens are removed: the context is the text as the voice says it.
- An asterisk at the bottom of a part signals that a context will be sent; its tooltip shows it. It turns orange when the chosen model refuses the context.

::: warning Models that refuse the context
At ElevenLabs, `eleven_v3` and `eleven_v3_conversational` refuse the context; an OpenAI-compatible server never receives one. The take is then generated without context, after a warning that offers <Ui i18n="panel.voices.precedingContextWarningSilence">Don't warn again in this project</Ui>.
:::

## Pronunciations {#pronunciations}

A right-click on a word teaches the voice another pronunciation, for the whole language; the written text does not change. The full list: <Ui i18n="panel.voices.pronunciations">Pronunciations of this language</Ui>.

## Audio export {#export}

The selected takes go out with an exporter that checks <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles">Audio files</Ui>. <Ui i18n="panel.projectSettings.exporterVoiceNaming">File naming</Ui> builds the name of each file. See [Scene export](/en/scenes/graph-export).

- The sound goes out with its processing.
- A file already written and unchanged is not rewritten.
- Audio export is part of the Professional, Enterprise and Education plans.

Takes are saved in the `.lsde`. The provider is chosen in [LLM providers](/en/ai/llm-providers).

## Related pages {#related}

<PageCards pages="voice/lipsync writing/variables scenes/blueprints scenes/graph-export ai/llm-providers" />
