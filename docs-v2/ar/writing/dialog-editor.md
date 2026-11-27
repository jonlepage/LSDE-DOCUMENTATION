---
title: "محرر الحوار"
description: "كتابة سطر حوار وترجمته في كل اللغات: الكتل، والرموز، والمزخرفات، والأدوات."
outline: [2, 3]
verified: "2.9.1"
---

# محرر الحوار

يعرض المحرر كتلة لكل مفتاح محدد وسطرًا لكل لغة. المجلد المحدد يفتح كل مفاتيحه.

## اللوحة {#panel}

<DocShot id="dialog-editor/panel" alt="محرر الحوار مع كتلتين" />

<ShotLegend for="dialog-editor/panel">

1. مستوى العرض: <Ui i18n="panel.dialogEditor.renderDecorated">Full rendering</Ui>، <Ui i18n="panel.dialogEditor.renderTokens">Readable tokens, coloured decorators</Ui>، <Ui i18n="panel.dialogEditor.renderPlain">Plain text, no decoration</Ui>.
2. عوامل تصفية السياقات، التي لا تعرض إلا متغيرات مجموعة واحدة. راجع [السياقات](/ar/writing/contexts).
3. اللغات المعروضة. النقرة تُظهر لغة أو تخفيها، والنقر بالزر الأيمن لا يعرض إلا هي.
4. كتلة: مفتاح ولغاته.

</ShotLegend>

## الكتلة {#block}

<DocShot id="dialog-editor/block" alt="كتلة مفتاح وأدواتها" />

<ShotLegend for="dialog-editor/block">

1. <Ui i18n="panel.dialogEditor.selectKey">Work on this key</Ui>: يحدد هذا المفتاح في الشجرة.
2. [سجل](/ar/writing/text-history) النص.
3. <Ui i18n="panel.dialogEditor.openMirror">Open this block in the block mirror</Ui>: الكتلة وحدها، في نافذتها الخاصة.
4. <Ui i18n="panel.dialogEditor.padlock">Keep this block on screen</Ui>: تبقى الكتلة معروضة حين يتغير التحديد.
5. <Ui i18n="panel.dialogEditor.summarize">Summarise this text into the key properties</Ui>. راجع [الملخصات](/ar/writing/key-summary).
6. <Ui i18n="panel.dialogEditor.tasks">AI tasks on this key</Ui>. راجع [مهام LLM](/ar/ai/llm-tasks).
7. [ملاحظة](/ar/writing/notes) على المفتاح.
8. رمز اللغة. يعطي تلميحه تاريخ آخر تعديل.
9. <Ui i18n="panel.dialogEditor.approve">Mark this translation as approved</Ui>: يصبح السطر للقراءة فقط. راجع [الاعتماد](/ar/translation/translation-status).

</ShotLegend>

## الرموز والمزخرفات {#tokens}

| العنصر | الدور |
|---|---|
| الرمز (token) | الجزء المتغير من سطر الحوار، مثل `{{count}}`. لا ينكسر عند تصحيح الجملة. |
| المزخرف (decorator) | نمط خاص بالمشروع، مثل وسم من المحرك، يُعرَّف في [إعدادات المشروع](/ar/settings/project-settings). |

يُظهر <Ui i18n="panel.dialogEditor.renderPlain">Plain text, no decoration</Ui> النص الدقيق الذي ستتلقاه اللعبة.

## النقر بالزر الأيمن في نص {#text-menu}

<SideBySide media="right" width="320px">
<template #media>
<DocShot id="dialog-editor/text-menu" alt="قائمة النقر بالزر الأيمن في نص" />
</template>

<ShotLegend for="dialog-editor/text-menu">

1. <Ui i18n="panel.notes.addNote">Add a note</Ui> على المفتاح، مع المقطع المحدد كاقتباس.
2. <Ui i18n="common.aiTasks">AI tasks</Ui>: ترجمة النص، أو تصحيحه، أو إعادة صياغته. راجع [مهام LLM](/ar/ai/llm-tasks).

</ShotLegend>
</SideBySide>

## قبل وبعد {#diff}

يظهر الاقتراح (مهمة LLM، أو وكيل MCP، أو استبدال) كلمةً بكلمة على سطره. يُقبل مقطع أو يُرفض، أو السطر كله. راجع [التغييرات المعلّقة](/ar/translation/pending-changes).

## صفحات ذات صلة {#related}

<PageCards pages="writing/keys-tree writing/properties writing/notes translation/translation-status translation/pending-changes ai/llm-tasks" />
