---
title: "البحث"
description: "البحث في محرر الحوار: حالة الأحرف، والكلمة الكاملة، والتعبير النمطي، والاستبدالات المقترحة."
outline: [2, 3]
verified: "2.9.1"
---

# البحث

يشمل البحث ما يعرضه المحرر: المجلد المحدد واللغات الظاهرة. للبحث في المشروع كله، استخدم بحث [شجرة المفاتيح](/ar/writing/keys-tree).

يفتح <kbd>Ctrl</kbd> + <kbd>F</kbd> البحث، ويفتحه <kbd>Alt</kbd> + <kbd>F</kbd> على الاستبدال.

## مربع البحث {#hud}

<DocShot id="search-replace/hud" alt="مربع البحث مفتوح على المحرر، والنتائج مظللة في النصوص" />

<ShotLegend for="search-replace/hud">

1. <Ui i18n="common.search">Search…</Ui>: تُظلَّل النتائج في سطور الحوار.
2. موضع النتيجة الحالية من المجموع.
3. <Ui i18n="common.matchCase">Match case</Ui>، <Ui i18n="panel.search.wholeWord">Whole word</Ui>، <Ui i18n="common.regularExpression">Regular expression</Ui>.
4. <Ui i18n="panel.search.previous">Previous match</Ui>، <Ui i18n="panel.search.next">Next match</Ui>، <Ui i18n="panel.search.close">Close search</Ui>.
5. يفتح <Ui i18n="panel.search.toggleReplace">Show replace</Ui> سطر الاستبدال.
6. <Ui i18n="panel.search.replacePlaceholder">Replace with…</Ui>: نص الاستبدال.
7. <Ui i18n="panel.search.replace">Propose replacing this match</Ui>، <Ui i18n="panel.search.replaceAll">Propose replacing every match</Ui>.

</ShotLegend>

| المفتاح | الأثر |
|---|---|
| <kbd>Enter</kbd> | النتيجة التالية |
| <kbd>Shift</kbd> + <kbd>Enter</kbd> | النتيجة السابقة |
| <kbd>Esc</kbd> | يغلق البحث |

## الاستبدال {#proposal}

لا يُكتب الاستبدال مباشرة: يتلقى كل نص معنيّ اقتراحًا، لغةً بلغة.

<DocShot id="search-replace/proposal" alt="اقتراح استبدال: النص الحالي، والاستبدال المقترح، وزرا الرفض والقبول" />

<ShotLegend for="search-replace/proposal">

1. <Ui i18n="panel.dialogEditor.taskSource">Current text</Ui>: النص كما هو في المشروع.
2. <Ui i18n="panel.dialogEditor.replaceProposal">Proposed replacement</Ui>: بالأحمر ما يُحذف، وبالأخضر ما يُضاف.
3. <Ui i18n="common.refuse">Refuse</Ui>: يبقى النص دون تغيير.
4. <Ui i18n="common.accept">Accept</Ui>: يُكتب الاستبدال في المشروع.

</ShotLegend>

راجع [التغييرات المعلّقة](/ar/translation/pending-changes).

## الحدود {#good-to-know}

- يؤخذ الاستبدال حرفيًا، حتى مع التعبير النمطي: `$1` يُكتب `$1`.
- يُتخطى المفتاح الذي تشغله مهمة LLM، ويُحسب على حدة.
- بعد 2000 نتيجة يحمل العدد علامة `+`، لكنها تُستبدل كلها.

## صفحات ذات صلة {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/pending-changes writing/text-history" />
