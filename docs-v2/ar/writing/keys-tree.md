---
title: "شجرة المفاتيح"
description: "إنشاء مفاتيح المشروع وإعادة تسميتها ونقلها وتصفيتها."
outline: [2, 3]
verified: "2.9.1"
---

# شجرة المفاتيح

ترتّب الشجرة نصوص المشروع في مجلدات.

- **المفتاح** نص يُعيَّن بمسار من نقاط: `menu.options.audio`.
- المقاطع التي قبل الأخير **مجلدات**. ومجلدات المستوى الأول هي **مساحات الأسماء** (namespaces).

<DocShot id="keys-tree/in-window" dim alt="نافذة LSDE، شجرة المفاتيح على اليسار" />

## اللوحة {#anatomy}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/overview" alt="لوحة شجرة المفاتيح، إحدى عشرة منطقة مرقمة" />
</template>

<ShotLegend for="keys-tree/overview">

1. <Ui i18n="panel.keysTree.filters" icon="FILTER">Filters</Ui>
2. <Ui i18n="panel.keysTree.flatPaths" icon="FLAT_LIST">Show full paths, without folders</Ui>
3. <Ui i18n="common.newKey" icon="KEY_STANDING">New key…</Ui>
4. <Ui i18n="panel.keysTree.newFolder" icon="FOLDER_COMPACT">New folder…</Ui>
5. <Ui i18n="panel.keysTree.collapseAll" icon="COLLAPSE_ALL">Collapse around the selection</Ui>. النقر بالزر الأيمن يطوي الشجرة كلها.
6. حقل البحث.
7. <Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">Search inside key texts, not their names</Ui>
8. <Ui i18n="common.matchCase" icon="MATCH_CASE">Match case</Ui> و<Ui i18n="common.regularExpression" icon="USE_REGEX">Regular expression</Ui>
9. تميّز النجمة مساحة أسماء.
10. علامة الصح الخضراء: الترجمة معتمدة في كل اللغات. راجع [الاعتماد](/ar/translation/translation-status).
11. المفتاح المحدد.

</ShotLegend>
</SideBySide>

لا يظهر شريط الأدوات إلا عند تمرير المؤشر فوق اللوحة.

## إنشاء مفتاح أو مجلد {#create}

<DocShot id="keys-tree/create-key" alt="نافذة مفتاح جديد" />

<Steps>

1. <Ui i18n="common.newKey" icon="KEY_STANDING">New key…</Ui>، أو النقر بالزر الأيمن على سطر. تبدأ النافذة من السطر المحدد.
2. <Ui i18n="common.key">Key</Ui> أو <Ui i18n="common.folder">Folder</Ui> <Zone for="keys-tree/create-key" n="1" />.
3. <Ui i18n="modal.newKey.domain">Domain</Ui> <Zone for="keys-tree/create-key" n="2" />: مساحة الأسماء التي تستقبل المفتاح.
4. <Ui i18n="modal.newKey.path">Structure path</Ui> <Zone for="keys-tree/create-key" n="3" />. تُنشأ المجلدات الناقصة.
5. <Ui i18n="common.create">Create</Ui> <Zone for="keys-tree/create-key" n="5" /> أو <kbd>Enter</kbd>.

</Steps>

يُبقي <Ui i18n="modal.newKey.keepOpen">Keep going</Ui> <Zone for="keys-tree/create-key" n="4" /> النافذة مفتوحة لإنشاء عدة مفاتيح متتالية. قواعد المسار في [تسمية المفاتيح](/ar/writing/key-naming).

### القوالب {#templates}

يمكن أن يحتوي المسار على متغيرات `${name}` <Zone for="keys-tree/create-template" n="1" />، مع قيمها مفصولة بفواصل <Zone for="keys-tree/create-template" n="2" />. يُنشأ مفتاح لكل تركيبة <Zone for="keys-tree/create-template" n="3" />.

<DocShot id="keys-tree/create-template" alt="قالب بمتغيرين، أربعة مفاتيح للإنشاء" />

```text
ui.${screen}.${action}     screen = title,pause     action = open,close

→ ui.title.open   ui.title.close   ui.pause.open   ui.pause.close
```

## البحث {#search}

<SideBySide media="left" width="300px">
<template #media>
<DocShot id="keys-tree/search" alt="البحث بالاسم في شجرة المفاتيح" />
</template>

تُبقي الشجرة الأسطر التي عُثر عليها <Zone for="keys-tree/search" n="1" /> ومجلداتها الأم. المجلد الذي عُثر عليه يُظهر محتواه.

يبحث <Ui i18n="panel.keysTree.searchInText" icon="TEXT_LINES">Search inside key texts, not their names</Ui> في كل لغات المشروع.

</SideBySide>

## التصفية {#filters}

<SideBySide media="right" width="330px">
<template #media>
<DocShot id="keys-tree/filters" alt="قائمة عوامل تصفية شجرة المفاتيح" />
</template>

تُجمع عوامل التصفية المحددة. النقر بالزر الأيمن على القمع <Zone for="keys-tree/filters" n="1" /> يطفئها كلها، ونقرة ثانية تعيد تشغيلها.

</SideBySide>

| عامل التصفية | المفاتيح المُبقاة |
|---|---|
| <Ui i18n="panel.keysTree.filterMissing" icon="GLOBE">Missing translation</Ui> | لغة فارغة. تظهر رموز اللغات الفارغة في طرف السطر. |
| <Ui i18n="panel.keysTree.filterTasks" icon="RUNNING">Pending task</Ui> | مهمة LLM تستهدفها: في الانتظار، أو قيد التنفيذ، أو عائدة. |
| <Ui i18n="panel.keysTree.filterDeadKeys" icon="KEY_UNUSED">Dead keys</Ui> | لا يستدعيها كود اللعبة، حسب آخر [فحص](/ar/translation/code-scan). |
| <Ui i18n="panel.keysTree.filterOutdated" icon="HISTORY">Outdated translations</Ui> | تغيّر النص المرجعي منذ الترجمة. |
| <Ui i18n="panel.keysTree.filterDivergent" icon="WARNING">Language mismatch</Ui> | لا تحمل اللغات الرموز (tokens) نفسها. |
| <Ui i18n="panel.keysTree.filterDuplicateNames" icon="BLUEPRINT_NAMING">Duplicate names</Ui> | المقطع الأخير موجود في مكان آخر من الشجرة. |

## لوحة المفاتيح {#keyboard}

| المفتاح | الأثر |
|---|---|
| <kbd>→</kbd> | يفتح المجلد، ثم ينزل داخله |
| <kbd>←</kbd> | يطوي المجلد، أو يصعد إلى المجلد الأم |
| <kbd>F2</kbd> | يعيد تسمية السطر |
| <kbd>Delete</kbd> | يحذف التحديد، بعد التأكيد |
| <kbd>Ctrl</kbd> + <kbd>C</kbd> | ينسخ مسار المفتاح |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> | يحدد المفاتيح المعروضة، دون المجلدات |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> · <kbd>Ctrl</kbd> + <kbd>Y</kbd> | يتراجع عن إجراء على الشجرة أو يعيده |
| <kbd>Shift</kbd> + نقرة | يحدد نطاقًا من الأسطر |

## النقل {#move}

| عند الإفلات على | يذهب المفتاح |
|---|---|
| وسط مجلد | إلى داخل هذا المجلد، في آخره |
| الحافة العليا أو السفلى لسطر | إلى هذا الموضع، في المجلد نفسه |
| وسط مفتاح | بعده مباشرة |
| الفراغ تحت الشجرة | إلى الجذر |

إن كان الاسم موجودًا في الوجهة، يُعاد تسمية المفتاح المنقول.

## القائمة السياقية {#context-menu}

<SideBySide media="left" width="380px">
<template #media>
<DocShot id="keys-tree/context-menu" alt="القائمة السياقية لمفتاح" />
</template>

<ShotLegend for="keys-tree/context-menu">

1. <Ui i18n="common.rename">Rename</Ui>. على مجلد، يعيد تسمية مسار كل محتواه.
2. <Ui i18n="keyMenu.createVariants">Create contexts…</Ui> راجع [السياقات](/ar/writing/contexts).
3. <Ui i18n="common.copyKey">Copy key</Ui>: ينسخ المسار الكامل.
4. <Ui i18n="keyMenu.batchTasks">Batch tasks</Ui>: ترجمة التحديد، أو تصحيحه، أو تلخيصه. راجع [مهام LLM](/ar/ai/llm-tasks).
5. <Ui i18n="common.delete">Delete</Ui>، بعد التأكيد. يتراجع <kbd>Ctrl</kbd> + <kbd>Z</kbd>.

</ShotLegend>
</SideBySide>

::: warning إعادة التسمية لا تمسّ كود اللعبة
يحتفظ الكود بالمسار القديم. يُظهر [ماسح الكود](/ar/translation/code-scan) أين يُستدعى المفتاح.
:::

## صفحات ذات صلة {#related}

<PageCards pages="writing/key-naming writing/dialog-editor writing/contexts translation/translation-status translation/code-scan ai/llm-tasks" />
