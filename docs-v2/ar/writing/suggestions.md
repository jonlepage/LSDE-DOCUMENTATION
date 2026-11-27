---
title: "الاقتراحات"
description: "قائمة خيارات عند مؤشر الكتابة بمفتاح تشغيل: المفاتيح، والبطاقات، والوسوم الصوتية، والنص المُدرج حولها."
outline: [2, 3]
verified: "2.9.1"
---

# الاقتراحات

يفتح مفتاح التشغيل قائمة خيارات عند مؤشر الكتابة، ويحل الخيار المختار محل الحرف المكتوب. تنفتح القائمة في محرر الحوار، والأصوات، وكتل المشاهد.

## القائمة {#list}

<DocShot id="suggestions/list" alt="قائمة فتحها المفتاح $ في آخر سطر حوار، مع كتلة التفاصيل" />

<ShotLegend for="suggestions/list">

1. <Ui i18n="suggest.search">Filter…</Ui>: البحث بالتسلسل الجزئي، حيث يجد `mnt` المفتاح `menu.title`.
2. القيمة المُدرجة: مسار مفتاح، أو الوسم الأول لبطاقة.
3. تفاصيل الخيار: نص المفتاح بلغة المرجع، أو ملاحظة البطاقة. يعرضها <kbd>Ctrl</kbd> + <kbd>Space</kbd> أو يخفيها.

</ShotLegend>

| المفتاح | الأثر |
|---|---|
| <kbd>Enter</kbd> | يُدرج الخيار. |
| <kbd>Esc</kbd> | يغلق القائمة، ويبقى الحرف المكتوب. |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | بعد الإدراج، يزيل الخيار ويعيد الحرف. |

## مفاتيح التشغيل {#settings}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> ← <Ui i18n="panel.projectSettings.sectionSuggestions">Suggestions</Ui>.

<DocShot id="suggestions/settings" alt="قسم الاقتراحات في إعدادات المشروع، أول مفتاح تشغيل مفتوح" />

<ShotLegend for="suggestions/settings">

1. <Ui i18n="panel.projectSettings.suggestEnabledHint">Active</Ui>: عند إلغاء التحديد لا يعود المفتاح يفتح شيئًا.
2. اسم مفتاح التشغيل.
3. <Ui i18n="panel.projectSettings.suggestRowKeystroke">Keystroke</Ui>: الحرف، ومفاتيح التعديل المطلوبة.
4. <Ui i18n="panel.projectSettings.suggestRowInsert">Insertion</Ui>: النص المكتوب قبل الخيار وبعده.
5. <Ui i18n="panel.projectSettings.suggestRowSources">Sources</Ui>: <Ui i18n="suggest.groupProjectKeys">Project keys</Ui>، أو <Ui i18n="suggest.audioTagsToken">Audio tags</Ui>، أو فئة بطاقات. ترتيب الشارات هو ترتيب المجموعات في القائمة.
6. <Ui i18n="panel.projectSettings.suggestRowLocales">Languages</Ui> التي يفتح فيها المفتاح القائمة. النقر بالزر الأيمن لا يُبقي إلا هذه اللغة.
7. مقبض إعادة الترتيب، والحذف.
8. <Ui i18n="common.trigger">Trigger</Ui>: يضيف مفتاح تشغيل فارغًا.

</ShotLegend>

## قاعدة الضغط {#matching}

- مفتاح التعديل المحدد مطلوب.
- عند إلغاء تحديدهما يبقى <kbd>Shift</kbd> و<kbd>AltGr</kbd> مقبولَين: بهما يُكتب `$` و`{` حسب لوحة المفاتيح.
- لا يفتح <kbd>Ctrl</kbd> أو <kbd>Alt</kbd> وحده القائمة أبدًا: يبقى <kbd>Ctrl</kbd> + <kbd>V</kbd> لصقًا.
- حين يتطابق أكثر من مفتاح تشغيل، يفوز الأكثر تشددًا، ثم الأول في القائمة.

## مشروع جديد {#defaults}

| المفتاح | المصادر | الإدراج |
|---|---|---|
| `$` | <Ui i18n="suggest.groupProjectKeys">Project keys</Ui> | `$t(…)` |
| `<` | لا شيء | `<…/>` |
| `#` | لا شيء | الخيار وحده |

يعيد <Ui i18n="common.restoreDefaults">Restore defaults</Ui>، في القائمة «…»، مفاتيح التشغيل الثلاثة هذه.

## تفاصيل {#good-to-know}

- البطاقة التي بلا وسم أو المعطّلة لا تظهر في القائمة.
- حين تكون كل اللغات محددة، تُحدَّد أيضًا اللغات المضافة لاحقًا.
- تُحفظ مفاتيح التشغيل في المشروع. أما عرض التفاصيل فإعداد شخصي: <Ui i18n="appSettings.suggestionDetails">Details during a suggestion</Ui>، في إعدادات التطبيق.

## صفحات ذات صلة {#related}

<PageCards pages="writing/dialog-editor writing/variables writing/keys-tree voice/voices settings/project-settings settings/app-settings" />
