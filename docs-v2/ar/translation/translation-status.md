---
title: "الاعتماد"
description: "اعتماد ترجمة وتجميدها، وتعليم خانة فارغة مقصودة، ورصد الترجمات القديمة."
outline: [2, 3]
verified: "2.9.1"
---

# الاعتماد

يبيّن كل صف ما إذا اعتُمدت ترجمته، وما إذا كانت لا تزال تطابق نص اللغة الرئيسية.

## في المحرر {#row}

<DocShot id="translation-status/row" alt="كتلة في المحرر: الصف الفرنسي معتمد، وثلاث ترجمات معلّمة كقديمة" />

<ShotLegend for="translation-status/row">

1. <Ui i18n="panel.dialogEditor.approve">Mark this translation as approved</Ui>: يصبح الصف للقراءة فقط. ونقرة ثانية تعيد فتحه.
2. <Ui i18n="panel.dialogEditor.translationOutdated">The source text changed after this translation</Ui>: الساعة الكهرمانية لترجمة قديمة.
3. رمز اللغة. يعطي تلميحه تاريخ آخر تعديل.

</ShotLegend>

## الاعتماد {#reset}

- يُرفع الاعتماد عند أي تغيير في النص: الكتابة، أو مهمة مقبولة، أو استبدال، أو استيراد، أو وكيل MCP.
- إعادة كتابة النص نفسه تمامًا لا ترفعه.
- على صف معتمد يبقى <Ui i18n="panel.notes.addNote">Add a note</Ui> مسموحًا.
- يمكن للمصدِّر ألا يكتب إلا الترجمات المعتمدة. راجع [تصدير المشاهد](/ar/scenes/graph-export).

## خانة فارغة مقصودة {#empty}

علامة الصح على صف فارغ تعني <Ui i18n="panel.dialogEditor.approveEmpty">Nothing to translate in this language</Ui>: لا تعود الخانة تُحسب ترجمة ناقصة.

## الترجمات القديمة {#outdated}

تشير الساعة الكهرمانية إلى ترجمة أُنجزت على نص من اللغة الرئيسية تغيّر منذ ذلك الحين.

- العودة إلى النص الأصلي تطفئها.
- تصحيح حالة الأحرف أو الترقيم أو المسافات لا يجعل شيئًا قديمًا.
- تصفّي شجرة المفاتيح هذه المفاتيح: <Ui i18n="panel.keysTree.filterOutdated">Outdated translations</Ui>.
- عند أول فتح لمشروع، تُعدّ كل الترجمات محدَّثة.

## صفحات ذات صلة {#related}

<PageCards pages="writing/dialog-editor translation/cross-language-checks translation/pending-changes writing/keys-tree scenes/graph-export" />
