---
title: "التغييرات المعلّقة"
description: "قبول اقتراحات LLM والاستبدالات ووكلاء MCP أو رفضها، واحدًا واحدًا أو دفعة واحدة."
outline: [2, 3]
verified: "2.9.1"
---

# التغييرات المعلّقة

رد LLM، أو الاستبدال، أو كتابة وكيل MCP لا يُكتب مباشرة: يصبح اقتراحًا على صفه، مقفلًا حتى صدور القرار.

## على الصف {#row}

<DocShot id="pending-changes/row" alt="اقتراح على الصف الياباني: النص الأصلي، والنص المقترح، وزرا الرفض والقبول" />

<ShotLegend for="pending-changes/row">

1. <Ui i18n="common.refuse">Refuse</Ui>: يحتفظ الصف بنصه.
2. <Ui i18n="common.accept">Accept</Ui>: يُكتب النص المقترح في المشروع.

</ShotLegend>

على اليسار النص الأصلي، وعلى صف فارغ نص لغة المصدر. وعلى اليمين الاقتراح، كلمةً بكلمة. النقر على تغيير يستبعده قبل قبول الباقي.

## تذييل النافذة {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="pending-changes/footer" alt="عدّاد التغييرات المعلّقة في تذييل النافذة" />
</template>

<ShotLegend for="pending-changes/footer">

1. يعتمد كل التغييرات المعلّقة، كما هي.
2. يرفض كل التغييرات المعلّقة، بعد التأكيد.
3. عدد التغييرات الجاهزة من المجموع.

</ShotLegend>

</SideBySide>

- الاعتماد دفعة واحدة يكتب كل اقتراح كاملًا، حتى التغييرات المستبعدة يدويًا.
- تلغي علامة ✕ أولًا المهام غير المكتملة: <Ui i18n="status.tasksCancelUnfinished">Cancel the 3 running or failed task(s)</Ui>.
- نقرة ثانية على ✕ ترفض ما عاد.
- الاقتراح الذي تغيّر نصه الأصلي في الأثناء لا يكتبه الاعتماد دفعة واحدة.
- [لتوليد المشهد](/ar/scenes/sequence-generation) مساره الخاص، في اللوحة.

## صفحات ذات صلة {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/translate-with-llm ai/llm-tasks ai/mcp" />
