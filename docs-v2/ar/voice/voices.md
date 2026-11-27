---
title: "الدبلجة"
description: "أصوات الشخصيات، وتوزيع سطور الحوار، والتسجيلات المولَّدة، ومعالجة الصوت، وتصدير الملفات الصوتية."
outline: [2, 3]
verified: "2.10.0"
---

# الدبلجة

كل شخصية مسندة إلى مفتاح تقول النص بصوتها الخاص، واللعبة تختار من يتكلم وقت التنفيذ. تأتي الأصوات من ElevenLabs أو من خادم متوافق مع OpenAI، بمفاتيحك.

## صوت الشخصية {#character}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> ← <Ui i18n="feature.voices">Voices</Ui> ← <Ui i18n="panel.voiceSettings.actorVoices">Character voices</Ui>.

<DocShot id="voices/character-voice" alt="أصوات الشخصيات: شخصية مفتوحة، مع صوتها وسرعتها وتعليمات الأداء" />

<ShotLegend for="voices/character-voice">

1. الصوت المختار، أو <Ui i18n="common.noVoice">No voice</Ui>.
2. الصوت، يُختار من قائمة المزوّد أو يُكتب بمعرّفه.
3. <Ui i18n="panel.voices.speed">Speed</Ui>: القيمة `1` هي السرعة الطبيعية للنموذج.
4. <Ui i18n="panel.voices.instructions">Instructions</Ui>: تعليمات الأداء المرسلة مع النص، للنماذج التي تقرؤها.

</ShotLegend>

- يجمع <Ui i18n="common.processing">Processing</Ui> مرشحات الصوت: طبقة الصوت، والمعادل، والصدى…
- تضبط تبويبات اللغات صوتًا لكل لغة. اللغة غير المضبوطة ترث من اللغة الرئيسية.
- يسجّل سطر التجربة عيّنة قبل إعطاء الصوت للدور كله.
- يحتفظ كل مزوّد بإعداداته، والعودة إليه تستعيدها.

## اللوحة {#panel}

<DocShot id="voices/panel" alt="لوحة أصوات سطر حوار: شخصية مسندة، واللغة الإنجليزية مسجّلة" />

<ShotLegend for="voices/panel">

1. الشخصيات. النقرة تسند شخصية إلى هذا المفتاح أو تزيلها.
2. لغة: <Ui i18n="panel.voices.localeCount">1 line(s) to record</Ui>، وتقدّم التسجيلات المختارة.
3. سطر شخصية، مع بداية النص.
4. صوتها لهذا السطر فقط.
5. معالجتها لهذا السطر فقط.

</ShotLegend>

- على سطر حوار من مشهد، توزيع الأدوار هو توزيع الكتلة في اللوحة.
- يشير خط ملوّن إلى إعداد خاص بالسطر. يمحوه <Ui i18n="panel.voices.restoreDefaults">Back to this character's project default</Ui>.
- على مجلد، تسرد اللوحة التسجيلات المختارة لكل مفاتيحه. ويسلسلها <Ui i18n="panel.voices.playFolder">Play the whole scene, in order</Ui>.

## التسجيلات {#takes}

<DocShot id="voices/take" alt="جزء من النص وتسجيله: أزرار التوليد، والموجة، ووصفة التسجيل" />

<ShotLegend for="voices/take">

1. <Ui i18n="panel.voices.generate">Generate this part</Ui>: استدعاء للمزوّد، مدفوع إن كان يتقاضى رسومًا.
2. <Ui i18n="panel.voices.improveForSpeech">Improve for TTS</Ui>: مهمة LLM تعيد كتابة النص للصوت. لا يتغير نص المفتاح.
3. <Ui i18n="panel.voices.importTake">Import an audio file for this chunk</Ui>: تسجيل أُنجز في مكان آخر.
4. <Ui i18n="panel.voices.acceptTake">Check the take that ships to the game</Ui>. يليه الرقم، والتاريخ، والمدة، والحجم، ووصفة التسجيل.
5. الاستماع إلى التسجيل، مع معالجته.

</ShotLegend>

- التسجيل لا يُعدَّل أبدًا: يُولَّد تسجيل آخر.
- يُختار التسجيل الأول تلقائيًا.
- التسجيلات المحددة المتعددة متغيرات: تختار اللعبة واحدًا منها عشوائيًا.
- النص الطويل يُقسَّم إلى أجزاء عند العلامات، لكل جزء تسجيلاته. رموز الفئة التي [لا تُنطق](/ar/writing/variables#category) لا تقطع: تخرج من النص المنطوق.

يصبح التسجيل المختار <Ui i18n="panel.voices.outdated">outdated</Ui> حين لا يعود يقول ما سيُسمع عند إعادة التوليد. يعطي تلميح ترويسة الشخصية الأسباب:

| السبب | العلة |
|---|---|
| <Ui i18n="panel.voices.stale">text changed</Ui> | تغيّر نص السطر منذ التسجيل. |
| `Lise → Harry` | لم يعد للشخصية الصوت نفسه لدى هذا المزوّد. |
| <Ui i18n="panel.voices.pronunciationOutdated">pronunciation changed</Ui> | نطقٌ في اللغة يخالف التسجيل. |

- على مجلد، يتحول المفتاح القديم إلى تنبيه، وتحسب ترويسة اللغة التسجيلات القديمة.
- في وصفة تسجيل مختار، يُكتب بالبرتقالي الصوت الذي لم يعد للشخصية.
- تغيير المزوّد أو النموذج أو منزلق لا يجعل أي تسجيل قديمًا. والتسجيل المستورد لا يصبح قديمًا أبدًا بسبب صوته.

## السياق الصوتي {#voice-context}

المشهد المقسَّم إلى مفاتيح يعطي نبرات مفككة: كل سطر يُرسل وحده إلى المزوّد. يرسل السياق الصوتي مع كل تسجيل النصوص المنطوقة قبله مباشرة. يقرؤها الصوت ليضبط نبرته، دون أن ينطقها.

حدّد الخاصية <Ui i18n="metaField.voiceContext">Voice context</Ui> لمجلد، في لوحة [الخصائص](/ar/writing/properties). تسري على كل مفاتيح المجلد، ويحتفظ كل مفتاح بتسجيله الخاص.

| أين | ما هو «قبل» |
|---|---|
| في مجلد | المفاتيح السابقة، بترتيب شجرة المفاتيح. |
| في مشهد | سطور الحوار السابقة، بالصعود عبر الوصلات. بعد خيار، يُصعد من كتلة الاختيار. |
| للجزء 2 فما بعده | النصوص السابقة، ثم الأجزاء السابقة من المفتاح نفسه. |

- يصعد السياق حتى يجمع 15 حرفًا على الأقل، بدءًا بأقرب سطر.
- تُزال الرموز: السياق هو النص كما ينطقه الصوت.
- تشير نجمة أسفل جزء إلى أن سياقًا سيُرسل، ويُظهره تلميحها. وتتحول إلى البرتقالي حين يرفض النموذج المختار السياق.

::: warning نماذج ترفض السياق
لدى ElevenLabs، يرفض `eleven_v3` و`eleven_v3_conversational` السياق، والخادم المتوافق مع OpenAI لا يتلقى سياقًا أبدًا. عندها يُولَّد التسجيل بلا سياق، بعد تحذير يقترح <Ui i18n="panel.voices.precedingContextWarningSilence">Don't warn again in this project</Ui>.
:::

## النطق {#pronunciations}

النقر بالزر الأيمن على كلمة يعلّم الصوت نطقًا آخر، للغة كلها، ولا يتغير النص المكتوب. القائمة الكاملة: <Ui i18n="panel.voices.pronunciations">Pronunciations of this language</Ui>.

## تصدير الصوت {#export}

تُرسل التسجيلات المختارة مع مصدِّر يحدد <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles">Audio files</Ui>. يركّب <Ui i18n="panel.projectSettings.exporterVoiceNaming">File naming</Ui> اسم كل ملف. راجع [تصدير المشاهد](/ar/scenes/graph-export).

- يُرسل الصوت مع معالجته.
- الملف المكتوب من قبل وغير المتغير لا يُعاد كتابته.
- تصدير الصوت جزء من خطط Professional وEnterprise وEducation.

تُحفظ التسجيلات في ملف `.lsde`. ويُختار المزوّد في [مزوّدو LLM](/ar/ai/llm-providers).

## صفحات ذات صلة {#related}

<PageCards pages="voice/lipsync writing/variables scenes/blueprints scenes/graph-export ai/llm-providers" />
