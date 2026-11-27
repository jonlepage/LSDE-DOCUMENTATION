---
title: "السجل"
description: "النسخ السابقة لنص، لكل لغة: المقارنة، واستعادة النص كله أو جزء منه."
outline: [2, 3]
verified: "2.9.1"
---

# السجل

يحتفظ كل نص بنسخه السابقة، لغةً بلغة. وتُحفظ في المشروع.

## المقارنة والاستعادة {#compare}

<DocShot id="text-history/compare" alt="مقارنة بين النص الحالي ونسخة سابقة، وزرا الإغلاق والاستعادة" />

<ShotLegend for="text-history/compare">

1. الشارة: لغة النص الذي فيه مؤشر الكتابة وعدد نسخه. كل نقرة ترجع نسخة واحدة.
2. يغادر <Ui i18n="common.close">Close</Ui> المقارنة دون كتابة شيء.
3. يعيد <Ui i18n="common.restore">Restore</Ui> النسخة المقارَنة.

</ShotLegend>

بالأخضر ما ستضيفه الاستعادة، وبالأحمر ما ستحذفه. النقر على تغيير يستبعده: عندها لا يُستعاد إلا جزء من النسخة.

| الشارة | الحالة |
|---|---|
| مطفأة | <Ui i18n="panel.dialogEditor.historyNone">No earlier version for this text</Ui> |
| `en 3` | للنص الإنجليزي ثلاث نسخ سابقة |
| `en 2/3` | المقارنة مفتوحة على الثانية |

## حفظ نسخة {#when}

- عند مغادرة نص معدَّل: يشكّل كل ما كُتب نسخة واحدة.
- للكتابة من خارج لوحة المفاتيح (اقتراح مقبول، مشهد): بعد دقيقة دون تغيير.
- النص المطابق لنسخة محفوظة من قبل لا يُحفظ مرتين.
- تنشئ الاستعادة أيضًا نسخة، يمكن التراجع عنها كغيرها.

## الإعدادات {#settings}

<Ui i18n="panel.projectSettings.title">Project settings</Ui> ← <Ui i18n="panel.projectSettings.sectionHistory">History</Ui>.

<DocShot id="text-history/settings" alt="قسم السجل في إعدادات المشروع" />

<ShotLegend for="text-history/settings">

1. <Ui i18n="historySettings.keep">Keep text history</Ui>: عند إطفائه لا يُحفظ شيء بعد ذلك، ويبقى الموجود.
2. <Ui i18n="historySettings.maxPerText">Versions per text</Ui>: 20 افتراضيًا، لكل مفتاح ولكل لغة. خفض هذا العدد يحذف الأقدم فورًا.
3. <Ui i18n="historySettings.weightTitle">Weight</Ui>، و<Ui i18n="historySettings.clearAll">Forget everything</Ui>، الذي يفرغ سجل المشروع دون تأكيد.

</ShotLegend>

## صفحات ذات صلة {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/pending-changes settings/project-settings" />
