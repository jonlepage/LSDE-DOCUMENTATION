---
title: "التوطين"
description: "ملفات ترجمة اللعبة: التقنية، والاستيراد الذكي، والمسارات لكل مساحة أسماء ولغة، والصيغة، والتصدير."
outline: [2, 3]
verified: "2.9.1"
---

# التوطين

تقرأ لوحة <Ui i18n="panel.localization.title">Localization</Ui> ملفات ترجمة اللعبة عند الاستيراد، وتعيد كتابتها عند التصدير. لكل مساحة أسماء ملف لكل لغة.

## التقنية والاستيراد {#import}

<DocShot id="localization/hero" alt="أعلى لوحة Localization: التقنية، والصيغة، والتوثيق، والاستيراد الذكي" />

<ShotLegend for="localization/hero">

1. تقنية اللعبة: i18next، Unity، Godot، Unreal Engine، RPG Maker، GameMaker، Roblox، SugarCube 2…
2. صيغة هذه التقنية (CSV، XLIFF، JSON…)، إن كان لها أكثر من صيغة.
3. توثيق التقنية المختارة.
4. <Ui i18n="panel.localization.smartImport">Smart import</Ui>: اختيار مجلد ملفات الترجمة.
5. <Ui i18n="panel.localization.advanced">Advanced options</Ui>: نمط المسارات وصيغة الملفات.

</ShotLegend>

قبل كتابة أي شيء، يعرض الاستيراد المفاتيح واللغات ومساحات الأسماء التي عثر عليها.

::: warning الاستيراد يستبدل
يستبدل <Ui i18n="panel.localization.importReplace">Replace and import</Ui> كل مفاتيح المشروع. تسرد الشاشة أولًا المفاتيح التي ستختفي والتي ستفقد خصائصها.
:::

## المسارات والتصدير {#export}

<DocShot id="first-project/export" alt="مساحة أسماء، ومسار ملف لكل لغة، وزر Export files" />

<ShotLegend for="first-project/export">

1. مساحة أسماء، مع عدد الملفات المعيَّنة لها.
2. مسار لكل لغة. <Ui i18n="panel.localization.pathPlaceholder">No file</Ui>: لن تُكتب هذه اللغة. النقر بالزر الأيمن يمحو المسار.
3. يكتب <Ui i18n="panel.localization.export">Export files</Ui> كل ملف في مساره.

</ShotLegend>

| الإجراء | الأثر |
|---|---|
| <Ui i18n="panel.localization.fillAll">Fill every namespace path from one folder</Ui> | يملأ كل المسارات حسب النمط، دون كتابة أي شيء. |
| <Ui i18n="common.exportAs">Export as…</Ui> | يكتب الملفات نفسها في مجلد آخر، دون تغيير المسارات. |

ملفان سيُكتبان في المكان نفسه يمنعان التصدير.

## الصيغة {#format}

يضبط <Ui i18n="panel.localization.advanced">Advanced options</Ui> الصيغة لهذا المشروع:

| الإعداد | القيم |
|---|---|
| نمط المسارات | مع الرمزين `{locale}` و`{namespace}` |
| <Ui i18n="panel.localization.flag.keyNesting">Key structure</Ui> | كائنات متداخلة أو مفاتيح بنقاط |
| الملف | <Ui i18n="panel.localization.flag.jsonIndentation">Indentation</Ui>، <Ui i18n="panel.localization.flag.lineEnding">EOL</Ui>، <Ui i18n="panel.localization.flag.finalNewline">Final newline</Ui>، <Ui i18n="panel.localization.flag.byteOrderMark">BOM (UTF-8)</Ui> |
| المحتوى | <Ui i18n="panel.localization.flag.writeKeysWithoutTranslation">Write untranslated keys</Ui>، <Ui i18n="panel.localization.flag.sortKeysAlphabetically">Sort keys</Ui> |

تعرض المعاينة جنبًا إلى جنب <Ui i18n="panel.localization.previewWrites">What LSDE will write</Ui> و<Ui i18n="panel.localization.previewReads">What it understands from it</Ui>، على ملف من المشروع أو على ملف ملصوق.

## تفاصيل {#good-to-know}

- تُرسل نصوص المشاهد تحت مساحة الأسماء `__blueprints__`.
- لعدة وجهات، أو للترجمات المعتمدة فقط، استخدم مصدِّرًا: [تصدير المشاهد](/ar/scenes/graph-export).

## صفحات ذات صلة {#related}

<PageCards pages="getting-started/first-project writing/key-naming scenes/graph-export translation/translation-status integration/unity" />
