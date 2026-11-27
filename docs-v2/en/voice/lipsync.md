---
title: "Lip sync"
description: "Timing of the sounds of a take, corrections per syllable, the game's mouths, .lipsync.json file."
outline: [2, 3]
verified: "2.10.0"
---

# Lip sync

LSDE computes the timing of each sound in a selected take; the game animates the mouths from the delivered file. By default, the computation runs on the machine, at no cost.

## Panel {#panel}

<DocShot id="lipsync/panel" alt="Lip sync panel: take, engine, animated face, timeline and playback" />

<ShotLegend for="lipsync/panel">

1. <Ui i18n="lipsync.take">Take</Ui>: the selected take being analyzed, per character, language and part.
2. <Ui i18n="lipsync.calibration.engine">Engine</Ui> that places the sounds in time. <Ui i18n="lipsync.engineName.auto">Automatic (recommended)</Ui> takes the best one available.
3. The face and the text, animated during playback.
4. The timeline: sound level, words, syllables, mouths, breaths. The mouse wheel zooms.
5. Playback, <Ui i18n="lipsync.repeat">Loop</Ui>, the listening speed (no effect on the file) and the sound level.

</ShotLegend>

| Engine | Source of the timing |
|---|---|
| <Ui i18n="lipsync.engineName.provider">ElevenLabs — included</Ui> | Returned by ElevenLabs with the take, at no extra cost |
| <Ui i18n="lipsync.engineName.alignment">ElevenLabs — standalone</Ui> | A paid alignment, for an imported sound; never automatic |
| <Ui i18n="lipsync.engineName.nativeGuided">Local, using the text</Ui> | The LSDE engine, guided by the text |
| <Ui i18n="lipsync.engineName.nativeFree">Local, without the text</Ui> | The signal alone: less precise, valid for any language |

## Corrections {#corrections}

<DocShot id="lipsync/syllables" alt="List of syllables: one targeted syllable, with its correction controls" />

<ShotLegend for="lipsync/syllables">

1. A syllable: rank, text, timing and opening. A click targets it and moves playback there.
2. The offsets: 20 ms, or 100 ms for it and the following ones. The last button undoes the correction.
3. The mouth, when the one chosen by the engine is wrong.

</ShotLegend>

A correction is attached to the text: it survives a change of engine. <Ui i18n="lipsync.correct.clearAll">Undo all</Ui> removes every correction of the take.

## Calibration {#calibration}

The calibration sets up the displayed line. A character's default is set in the project settings, next to its voice.

| Setting | Effect |
|---|---|
| <Ui i18n="lipsync.calibration.blend">Responsiveness</Ui> | The time to move from one shape to the next |
| <Ui i18n="lipsync.calibration.amplitude">Amplitude</Ui> | The opening of the mouth according to the volume |
| <Ui i18n="lipsync.calibration.closeGap">Close after</Ui> | The length of silence that closes the mouth |
| <Ui i18n="lipsync.calibration.offset">Offset</Ui> | Shifts the whole track in time |
| <Ui i18n="lipsync.calibration.detectHeld">Detect held sounds</Ui> | Spots abnormally long vowels |

The fine settings expand under <Ui i18n="lipsync.calibration.placementGroup">Placement</Ui>, <Ui i18n="lipsync.calibration.blinkGroup">Gaze</Ui>.

## The game's mouths {#mouths}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> → <Ui i18n="feature.voices">Voices</Ui> → <Ui i18n="panel.projectSettings.sectionMouths">Mouths</Ui>.

<DocShot id="lipsync/mouths" alt="Mouths section: dictionary, theme, export and import of the sheet, grid of shapes" />

<ShotLegend for="lipsync/mouths">

1. <Ui i18n="common.dictionary">Dictionary</Ui>: which mouths exist and which sounds each one covers.
2. <Ui i18n="common.theme">Theme</Ui>, stroke width and colors: the drawing of the preview, with no effect on the delivered file.
3. <Ui i18n="mouths.exportSheet">Export</Ui>, <Ui i18n="common.import">Import</Ui> the sheet: you redraw it in a drawing program, then import it back.
4. A shape: its checkbox keeps or removes it, and its sounds are listed below. A removed shape sends its sounds to another one.

</ShotLegend>

| Dictionary | Use |
|---|---|
| <Ui i18n="mouths.dictionaryName.prestonBlair9">Preston Blair · 9 shapes (2D cartoon)</Ui> | 2D cartoon animation; the default |
| <Ui i18n="mouths.dictionaryName.ovr15">Meta OVRLipSync · 15 visemes (3D rigs)</Ui> | 3D characters in Unity and Unreal |
| <Ui i18n="mouths.dictionaryName.azure22">Azure · 22 visemes (phonetic reference)</Ui> | The finest |

## Delivered file {#export}

The computed tracks are saved in the project: reopening a project does not recompute them. A new version of the engine recomputes them once, on request.

On audio export, each computed take receives a `<name>.lipsync.json` file next to its sound. It carries the timing, the text and the mouths in all three conventions. See [Voice acting](/en/voice/voices#export).

## Related pages {#related}

<PageCards pages="voice/voices scenes/blueprint-reader scenes/graph-export integration/unity integration/runtime" />
