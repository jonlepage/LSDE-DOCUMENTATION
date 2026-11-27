---
title: "البطاقات"
description: "شخصيات اللعبة وأغراضها وأماكنها: البطاقات، والوسوم المذكورة في النص، والفئات والأدوار."
outline: [2, 3]
verified: "2.10.0"
---

# البطاقات

تصف البطاقة شخصية أو غرضًا أو مكانًا، ويُذكر في النص بوسم (tag). تُدار البطاقات في <Ui i18n="panel.projectSettings.title">Project settings</Ui> ← <Ui i18n="panel.projectSettings.sectionVariables">Variables</Ui>.

## القائمة {#list}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="variables/list" alt="قائمة الفئات والبطاقات" />
</template>

<ShotLegend for="variables/list">

1. ينشئ <Ui i18n="common.category">Category</Ui> فئة.
2. ينشئ <Ui i18n="panel.projectSettings.addCard">Card</Ui> بطاقة في الفئة المحددة.
3. فئة، مع أيقونة دورها وعدد بطاقاتها.
4. بطاقة. النقر المزدوج يعيد تسميتها، و<kbd>Delete</kbd> يحذفها دون تأكيد.

</ShotLegend>
</SideBySide>

| النقر بالزر الأيمن على | القائمة |
|---|---|
| بطاقة | <Ui i18n="panel.references.findAll">Find all references</Ui>، <Ui i18n="common.rename">Rename</Ui>، <Ui i18n="panel.projectSettings.deleteCard">Delete card</Ui> |
| فئة | <Ui i18n="panel.projectSettings.addCardHere">New card here</Ui>، <Ui i18n="common.rename">Rename</Ui>، <Ui i18n="panel.projectSettings.deleteCategory">Delete category</Ui> |

حذف فئة يُبقي بطاقاتها: تنتقل إلى <Ui i18n="panel.projectSettings.unclassified">Unfiled</Ui>.

## البطاقة {#card}

<DocShot id="variables/card" alt="تفاصيل بطاقة: الوسوم، ومفتاح الاسم، والمظهر، واسم التصدير" />

<ShotLegend for="variables/card">

1. <Ui i18n="common.enabled">Active</Ui>. عند إلغاء التحديد لا تعود البطاقة معروفة: يظهر رمزها خامًا، وتخرج من المشاهد والاقتراحات.
2. <Ui i18n="panel.projectSettings.tagsLabel">Tags</Ui>: ما يذكره النص. الوسم فريد، مع مراعاة حالة الأحرف. فضّل معرّفًا (`a1`) على الاسم.
3. <Ui i18n="panel.projectSettings.nameKeyLabel">Name key</Ui>: المفتاح الذي يحمل اسم البطاقة في كل لغة.
4. <Ui i18n="panel.projectSettings.inlineIcon">Icon in text</Ui>: رمز تعبيري أو صورة تحل محل الرمز في المحرر. الصورة تتقدم على الرمز التعبيري.
5. <Ui i18n="panel.projectSettings.portraitIcon">Card portrait</Ui>: صورة البطاقة عند التمرير. إن كانت فارغة، تأخذ البطاقة أيقونة النص.
6. <Ui i18n="common.textColor">Text colour</Ui> و<Ui i18n="common.background">Background</Ui> الرمز.
7. <Ui i18n="panel.projectSettings.extraLabel">Extra</Ui>: نص حر، يظهر في الزاوية العليا اليمنى من البطاقة.
8. <Ui i18n="panel.projectSettings.exportNameLabel">Export name</Ui>: الاسم الذي تتلقاه اللعبة. إن كان فارغًا فهو الوسم الأول.

</ShotLegend>

<DocShot id="variables/card-texts" alt="خصائص بطاقة، وملاحظتها، وتوجيهها إلى LLM" />

<ShotLegend for="variables/card-texts">

1. <Ui i18n="common.properties">Properties</Ui>: الحقول التي تعرّفها الفئة.
2. يفتح <Ui i18n="common.configure">Configure</Ui> الفئة لضبط خصائصها.
3. <Ui i18n="common.note">Note</Ui>: نص للفريق، يظهر أسفل البطاقة وفي تفاصيل [الاقتراحات](/ar/writing/suggestions).
4. <Ui i18n="panel.projectSettings.llmDirectiveLabel">LLM directive</Ui>: تعليمات لـ LLM، مثل نبرة الشخصية. لا تظهر على البطاقة.

</ShotLegend>

## الفئة {#category}

<DocShot id="variables/category" alt="تفاصيل فئة: الدور، وخصائص البطاقات، وأسماء التصدير" />

<ShotLegend for="variables/category">

1. <Ui i18n="panel.projectSettings.categoryRole">Role in the software</Ui>: يحدد أين تُستخدم البطاقات (الجدول أدناه).
2. تعرض خانة الاختيار الخاصية على البطاقات. عند إلغاء التحديد تبقى القيم.
3. نوع الخاصية: <Ui i18n="common.text">Text</Ui>، <Ui i18n="common.longText">Long text</Ui>، <Ui i18n="common.number">Number</Ui>، <Ui i18n="panel.projectSettings.fieldTypeBoolean">Boolean</Ui>، <Ui i18n="common.color">Colour</Ui>.
4. عدد البطاقات التي تملأ الخاصية.
5. رفع، وإنزال، وحذف. الخاصية التي يُعاد إنشاؤها بالاسم نفسه تستعيد قيمها.
6. يضيف <Ui i18n="panel.projectSettings.addFieldButton">Property</Ui> خاصية إلى كل بطاقات الفئة.
7. <Ui i18n="panel.projectSettings.exportNamesLabel">Export names</Ui> للبطاقات، تُستخدم إن كان للفئة دور.

</ShotLegend>

| الدور | الاستخدام |
|---|---|
| <Ui i18n="common.none">None</Ui> | للترتيب فقط |
| <Ui i18n="panel.projectSettings.roleCharacters">Characters</Ui> | توزيع أدوار كتل المشهد والأصوات |
| <Ui i18n="panel.projectSettings.roleEmotions">Emotions</Ui> | مفردات كتل المشهد |
| <Ui i18n="panel.projectSettings.rolePlaces">Places</Ui> | الديكور المقترح عند [توليد المشهد](/ar/scenes/sequence-generation) |

تحت الدور، يُستخدم <Ui i18n="panel.projectSettings.categoryUnspoken">Not spoken</Ui> للعلامات الموجهة إلى المحرك، مثل `{{eye10:800}}`. لا تعود رموزها تقطع سطور الحوار، وتخرج من النص المرسل إلى الصوت، لكنها تبقى في نص اللعبة.

تحديد هذه الخانة يجعل التسجيلات التي تحتوي هذه الرموز قديمة. راجع [الدبلجة](/ar/voice/voices#takes).

## في النص {#in-text}

<DocShot id="variables/hover" alt="بطاقة مفتوحة عند تمرير المؤشر فوق رمز في المحرر" />

<ShotLegend for="variables/hover">

1. الرمز، معروضًا مع أيقونة البطاقة.
2. وسوم البطاقة.
3. الخصائص المملوءة.
4. ملاحظة البطاقة.
5. <Ui i18n="variableCard.usageCount">references in the project</Ui>: النقرة تفتح لوحة المراجع.

</ShotLegend>

عند تمرير المؤشر فوق الرمز تنفتح البطاقة ثم تنغلق. ومع وجود مؤشر الكتابة داخل الرمز تبقى مفتوحة ويمكن النقر عليها.

يذكر المشروع الجديد البطاقة بثلاثة مزخرفات: `{{@a1}}`، و`{{a1}}`، و`{:a1}`. راجع <Ui i18n="panel.projectSettings.sectionDecorators">Decorators</Ui>.

## المراجع {#references}

تسرد لوحة <Ui i18n="panel.references.title">References</Ui> المواضع التي تُذكر فيها البطاقة، سطرًا لكل ذكر: المفتاح، واللغة، ومقطع النص. النقر على سطر يجلب المفتاح إلى المحرر.

تُفتح بالنقر بالزر الأيمن على بطاقة ← <Ui i18n="panel.references.findAll">Find all references</Ui>، أو بعدد المراجع أسفل بطاقتها. تتحدث القائمة أثناء الكتابة، وتحوي من الأسطر بقدر ما تعلنه البطاقة من مرات الذكر.

لا تُقرأ إلا نصوص المفاتيح: الملاحظات والخصائص وحقول كتل المشهد غير مشمولة.

## صفحات ذات صلة {#related}

<PageCards pages="writing/dialog-editor writing/suggestions scenes/blueprints scenes/sequence-generation voice/voices settings/project-settings" />
