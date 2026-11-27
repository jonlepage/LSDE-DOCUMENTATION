---
title: "توليد المشهد"
description: "طلب تسلسل يكتبه LLM أو وكيل MCP، ويُراجع في وضع الفروق قبل القبول."
outline: [2, 3]
verified: "2.9.1"
---

# توليد المشهد

يقترح LLM أو وكيل MCP كتلًا، وينتقل المشهد إلى وضع الفروق. لا يُحتفظ بشيء دون نقرة على <Ui i18n="common.accept">Accept</Ui>.

يفتح <Ui i18n="panel.blueprints.actionAi">Generate with AI</Ui>، في عمود إجراءات اللوحة، الطلب. النموذج المستخدم هو LLM الافتراضي للنصوص، ومن دون LLM ينتظر الطلب وكيل MCP. يبقى المشهد مقفلًا طوال الجلسة.

## الطلب {#window}

<DocShot id="sequence-generation/window" alt="نافذة توليد تسلسل: النطاق، والتوجيه، والنتائج، والضوابط، والإعدادات" />

<ShotLegend for="sequence-generation/window">

1. النطاق: <Ui i18n="sequence.window.scopeExtendTitle">Extend</Ui>، <Ui i18n="sequence.window.scopeRewriteTitle">Rewrite the texts</Ui>، <Ui i18n="sequence.window.scopeReplaceTitle">Replace everything</Ui>، الذي يقترح حذف كل الكتل.
2. <Ui i18n="sequence.window.directive">Directive</Ui>: ما يجب أن يرويه التسلسل. يستعيد <kbd>↑</kbd> التوجيهات السابقة.
3. <Ui i18n="sequence.window.issues">Outcomes</Ui> و<Ui i18n="sequence.window.guardrails">Guardrails</Ui>: ما يجب أن يبلغه المشهد، وما يجب ألا يكشفه النص أبدًا.
4. <Ui i18n="sequence.window.sectionPath">Path</Ui>: <Ui i18n="sequence.window.anchor">Starting block</Ui>، <Ui i18n="sequence.window.blocksRange">Blocks</Ui>، <Ui i18n="sequence.window.wordsRange">Words per line</Ui>. الحد الذي قيمته `0` حر.
5. النبرات. النقرة تضيف نبرة ثم ترفع شدتها، على ثلاث درجات، والنقر بالزر الأيمن يزيلها.
6. <Ui i18n="sequence.window.kinds">Allowed blocks</Ui> في الاقتراح.
7. يسحب <Ui i18n="sequence.window.shuffle">Random</Ui> إعدادات عشوائية، ويعيد <Ui i18n="common.clear">Clear</Ui> ضبطها، ويفتح <Ui i18n="sequence.window.generate">Generate</Ui> الجلسة.

</ShotLegend>

يضبط قسم <Ui i18n="sequence.window.sectionContext">Context</Ui> كلًّا من <Ui i18n="sequence.window.cast">Cast</Ui>، والشخصيات <Ui i18n="sequence.window.cited">Mentioned only</Ui>، و<Ui i18n="sequence.window.variables">Game data</Ui>.

## وضع الفروق {#diff}

<DocShot id="sequence-generation/diff" alt="مشهد في وضع الفروق: كتلة مضافة بإطار أخضر، والكتل الأخرى باهتة، وشريط التوليد" />

<ShotLegend for="sequence-generation/diff">

1. الشريط (HUD): الوقت المنقضي، وعدد الجولات، وعدد الكتل المضافة والمعدَّلة والمحذوفة.
2. <Ui i18n="sequence.hud.retry">Retry</Ui>: تعليق، ويعيد الاقتراح الانطلاق من المشهد الحالي.
3. <Ui i18n="common.refuse">Refuse</Ui>: يعود المشهد تمامًا إلى حالته السابقة.
4. <Ui i18n="common.accept">Accept</Ui>: يصبح الاقتراح هو المشهد، في خطوة تراجع واحدة.

</ShotLegend>

| الإطار | الحالة |
|---|---|
| أخضر | كتلة مضافة |
| أصفر | كتلة معدَّلة: النص، أو توزيع الأدوار، أو الخصائص، أو الخيارات، أو الحالات |
| أحمر، شبحي | كتلة محذوفة |
| باهت | كتلة لم تُمسّ |

الكتلة المقترحة تُحرَّك لكنها لا تُحرَّر. قبل إعادة المحاولة، يعلّم النقر المزدوج الكتل التي يجب إعادة كتابتها.

## الفشل {#failed}

يعرض الشريط السبب، ثم <Ui i18n="sequence.hud.resume">Resume</Ui>، <Ui i18n="sequence.hud.acceptPartial">Accept what is there</Ui>، <Ui i18n="common.refuse">Refuse</Ui>. يُظهر <Ui i18n="sequence.hud.transcript">See what was sent to the model</Ui> الطلب الدقيق.

## وكيل MCP {#agent}

يمكن لوكيل MCP أن يؤدي دور LLM: يقرأ الطلب ويرسل كتله على جولات. وفي الانتظار يعرض الشريط <Ui i18n="sequence.hud.waitingForAgent">Waiting for your agent</Ui>. ويمكنه أيضًا فتح الجلسة بنفسه ([MCP](/ar/ai/mcp)).

## صفحات ذات صلة {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader ai/llm-providers ai/mcp writing/variables" />
