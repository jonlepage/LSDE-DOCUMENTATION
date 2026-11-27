---
title: "تصدير المشاهد"
description: "المصدِّرات: المجلد، والمحتوى (اللغات، والصوت، والمشاهد، والمفاتيح المنمّطة)، والتشغيل، وصيغة JSON للمشاهد."
outline: [2, 3]
verified: "2.9.1"
---

# تصدير المشاهد

يكتب المصدِّر (exporter) ملفات اللعبة في مجلد: النصوص، والصوت، والمشاهد، والمفاتيح المنمّطة. يمكن أن يكون للمشروع أكثر من مصدِّر، ويكتب كل نظام في مجلده الفرعي: `localization/`، `voices/`، `blueprints/`.

<Ui i18n="panel.projectSettings.title">Project settings</Ui> ← <Ui i18n="panel.projectSettings.sectionExporters">Exporters</Ui>. يطلق <kbd>Ctrl</kbd> + <kbd>E</kbd> كل المصدِّرات الجاهزة.

## المصدِّر {#exporter}

<DocShot id="graph-export/exporter" alt="بطاقة مصدِّر مفتوحة: المجلد، وما يُصدَّر، ومتى يُصدَّر، والملفات الناتجة" />

<ShotLegend for="graph-export/exporter">

1. تشير علامة الصح الخضراء إلى أن المصدِّر جاهز، وخانة الاختيار تفعّله. على اليمين: رفع، وإنزال، وتكرار، وحذف.
2. <Ui i18n="common.folder">Folder</Ui> الوجهة، في مستودع اللعبة.
3. <Ui i18n="panel.projectSettings.exporterApprovedOnly">Approved translations only</Ui>: لا يصدّر إلا الترجمات المعتمدة.
4. <Ui i18n="panel.projectSettings.exporterBlueprintGraphFiles">Scenes</Ui>: مخطط المشاهد، وتنفتح الكتلة على إعداداتها.
5. <Ui i18n="panel.projectSettings.exporterTypedKeys">Typed keys</Ui>: ملف ثوابت، ثابت لكل مفتاح، لكود اللعبة.
6. <Ui i18n="common.onEverySave">On every save</Ui>: يصدّر عند كل حفظ للمشروع.
7. <Ui i18n="panel.projectSettings.exporterRunsWithHeaderButton">With the Export button</Ui>: يطلق زر الترويسة هذا المصدِّر.
8. <Ui i18n="panel.projectSettings.exporterPreview">Files produced</Ui>: ما سيكتبه التصدير، قبل إطلاقه.
9. يكتب <Ui i18n="common.export">Export</Ui> ما هو محدد، دون حفظ المشروع. ويكتب <Ui i18n="common.exportAs">Export as…</Ui> في مجلد آخر، للتجربة.

</ShotLegend>

تُحدَّد المحتويات الأخرى بالطريقة نفسها: <Ui i18n="panel.projectSettings.exporterLocalizationFiles">Language files</Ui> ([التوطين](/ar/translation/localization))، <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles">Audio files</Ui> ([الدبلجة](/ar/voice/voices)).

## إعدادات المشاهد {#scenes}

<DocShot id="graph-export/scenes-block" alt="كتلة المشاهد مفتوحة: التقسيم، والصيغة، وعرف التسمية، والمحتوى، والواجهة المنمّطة" width="380px" />

| الإعداد | القيم |
|---|---|
| <Ui i18n="panel.projectSettings.exporterFileMode">File split</Ui> | <Ui i18n="panel.projectSettings.exporterFileModeSingle">A single file</Ui>، <Ui i18n="panel.projectSettings.exporterFileModePerScene">One file per scene</Ui> |
| <Ui i18n="panel.projectSettings.exporterConvention">Naming convention</Ui> | يحتفظ <Ui i18n="panel.projectSettings.exporterConventionAsIs">As is</Ui> بمسارات الشجرة، والأخرى تفرض حالة أحرف |
| <Ui i18n="panel.projectSettings.exporterBpContent">Content</Ui> | نصوص سطور الحوار، والأسماء، وخصائص الكتل، وملاحظات الفريق، وJSON Schema |
| الملفات | <Ui i18n="panel.projectSettings.exporterBpTextFiles">Write texts separately</Ui>، <Ui i18n="panel.projectSettings.exporterBpMinified">Minified</Ui> |
| <Ui i18n="panel.projectSettings.exporterBpInterface">Typed interface</Ui> | TypeScript أو C# أو GDScript أو C++ أو Luau: يتحقق مترجم اللعبة من المشاهد المذكورة |

## الصيغة {#format}

ملف المشاهد JSON بصيغة `lsde-blueprints`:

```json
{
  "format": "lsde-blueprints",
  "version": 1,
  "locales": ["en", "fr"],
  "referenceLocale": "en",
  "cards": [{ "id": "var1", "name": "a1", "role": "characters" }],
  "scenes": [{
    "scene": "intro",
    "id": "sc_x1y2z3",
    "start": "DIALOG-001",
    "blocks": [{
      "id": "DIALOG-001",
      "key": "__blueprints__.intro.DIALOG-001",
      "type": "dialog",
      "actors": ["var1"],
      "text": { "en": "Hello.", "fr": "Bonjour." },
      "next": [{ "port": "out", "to": "CHOICE-001", "toPort": "in" }]
    }]
  }]
}
```

| الحقل | المحتوى |
|---|---|
| `cards` | البطاقات المذكورة، مع اسم تصديرها ودورها |
| `scenes[].id` | معرّف المشهد، لا يتغير عند إعادة تسميته: هو ما يحتفظ به الكود |
| `blocks[]` | كل كتلة: المفتاح، والنوع، وتوزيع الأدوار، والنص لكل لغة، والمخارج `next` |

تُرسل نصوص المشاهد أيضًا إلى ملفات اللغات، تحت مساحة الأسماء `__blueprints__`.

## صفحات ذات صلة {#related}

<PageCards pages="scenes/blueprints translation/localization voice/voices settings/project-settings integration/runtime" />
