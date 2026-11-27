---
title: "MCP"
description: "ربط Claude Code أو Cursor أو أي وكيل MCP آخر بالمشروع المفتوح: التثبيت، والكتابة، والأمان."
outline: [2, 3]
verified: "2.9.1"
---

# MCP

يعمل وكيل MCP، مثل Claude Code أو Cursor، داخل المشروع المفتوح: يقرأ، وينشئ، ويضبط، ويترجم.

## التثبيت {#setup}

أضف الخادم إلى ملف `.mcp.json`، في جذر مشروع اللعبة:

```json
{
  "mcpServers": {
    "lsde": {
      "command": "npx",
      "args": ["-y", "@lsde/mcp-server@2"]
    }
  }
}
```

أعد تشغيل الوكيل وLSDE مفتوح. يستهدف `@2` الإصدار LSDE 2، ويبقى `@1` لـ LSDE 1.

| الأداة | الدور |
|---|---|
| `lsde_describe_capabilities` | تسرد الأدوات؛ تأتي القائمة من LSDE المفتوح، لا من الحزمة |
| `lsde_connection_status` | تقول لماذا لا تظهر أي أداة: LSDE مغلق، أو الجسر مطفأ، أو الترخيص |

## الكتابة {#writes}

| إجراء الوكيل | الأثر |
|---|---|
| القراءة | لا يتغير شيء |
| البنية: المفاتيح، والبطاقات، والمشاهد، والإعدادات | يكتب في المشروع المفتوح، ويتغير القرص عند الحفظ |
| نص اللعبة | يصبح اقتراحًا ينتظر القبول. راجع [التغييرات المعلّقة](/ar/translation/pending-changes) |
| التصدير، وتوليد صوت | يكتب على القرص، أو يستهلك استدعاءً مدفوعًا |

يُعلَن كل استدعاء برسالة في الأسفل على اليمين: <Ui i18n="toast.mcpReads">Assistant — read</Ui>، <Ui i18n="toast.mcpWritesProject">Assistant — project changed</Ui>، <Ui i18n="toast.mcpProposes">Assistant — changes to review</Ui>، <Ui i18n="toast.mcpSpends">Assistant — paid generation</Ui>.

إغلاق المشروع دون حفظه يلغي كل ما كتبه الوكيل منذ آخر حفظ.

لمشهد كامل، راجع [توليد المشهد](/ar/scenes/sequence-generation).

## إعدادات الجسر {#settings}

<Ui i18n="panel.appSettings.title">App settings</Ui> ← <Ui i18n="panel.appSettings.sectionGeneral">General</Ui>:

| الإعداد | الافتراضي | الأثر |
|---|---|---|
| <Ui i18n="appSettings.mcpBridgeOpen">Open the bridge port</Ui> | محدد | عند إلغاء التحديد لا يصل أي وكيل إلى المشروع |
| <Ui i18n="appSettings.mcpBridgePort">Port</Ui> | 9225 | يكتشفه الوكيل وحده |
| <Ui i18n="appSettings.mcpBridgeFollow">Follow the agent</Ui> | | يفتح كل تعديل الشاشة التي يمسّها، إلا أثناء الكتابة |

## الأمان {#security}

- لا يستمع الجسر إلا إلى الجهاز نفسه.
- يُكتب رمز من 32 بايت، يُولَّد عند كل تشغيل، في `~/.lsde/mcp-bridge.json`.
- يُرفض الطلب القادم من متصفح.
- الجسر جزء من خطط Professional وEnterprise وEducation، ومن الفترة التجريبية. راجع [الترخيص](/ar/getting-started/license).

## صفحات ذات صلة {#related}

<PageCards pages="translation/pending-changes scenes/sequence-generation integration/deep-links ai/llm-providers getting-started/license" />
