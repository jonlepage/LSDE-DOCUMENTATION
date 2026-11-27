---
title: "روابط lsde://"
description: "فتح مشهد أو مفتاح أو قارئ LSDE من محرك أو صفحة ويب أو طرفية."
outline: [2, 3]
verified: "2.9.1"
---

# روابط lsde://

العنوان `lsde://` يُظهر LSDE في المقدمة على مشهد أو مفتاح، على مبدأ `vscode://`. تعمل الروابط على Windows.

تُسجَّل مرة واحدة: <Ui i18n="common.help">Help</Ui> ← <Ui i18n="menuItem.windowsIntegration">Windows integration</Ui> ← <Ui i18n="menuItem.registerDeepLinkProtocol">Register links</Ui>. يجري التسجيل في سجل المستخدم، دون صلاحيات المسؤول.

## الشكل {#shape}

| الرابط | الأثر |
|---|---|
| `lsde://scene/sc_7f3a9k2m` | يفتح المشهد |
| `lsde://scene/sc_7f3a9k2m/DIALOG-002` | يفتح المشهد، ويحدد الكتلة ويؤطّرها |
| `lsde://play/sc_7f3a9k2m` | يطلق القارئ من نقطة البداية |
| `lsde://play/sc_7f3a9k2m/DIALOG-002` | يطلق القارئ من هذه الكتلة |
| `lsde://create/act1/forest/entrance` | ينشئ المشهد فارغًا مع مجلداته، أو يفتحه إن كان موجودًا |
| `lsde://key/common.menu.play` | يحدد المفتاح، وينشئه فارغًا إن كان ناقصًا |
| `lsde://key/common/menu/play` | الشيء نفسه: الشرطة المائلة تساوي نقطة |
| `lsde://export` | يطلق المصدِّرات الجاهزة، مثل <kbd>Ctrl</kbd> + <kbd>E</kbd> |

- لا يفرّق المخطط والإجراء بين حالات الأحرف.
- يُكتب معرّف المشهد `sc_` متبوعًا بـ 8 أحرف من `0-9` و`a-z`.
- اسم الكتلة اختياري، ويُقارن حرفيًا، ويُرمَّز كعنوان: `DIALOGUE%20A`.
- يتبع المفتاح الجديد قواعد [التسمية](/ar/writing/key-naming).
- تُتجاهل المعاملات `?…` والمرساة `#…`. لا يتجاوز الرابط 512 حرفًا.

## المعرّفات {#ids}

لا يتغير معرّف المشهد أبدًا، حتى عند إعادة تسميته أو نقله.

| المصدر | الوصول |
|---|---|
| شجرة المفاتيح | النقر بالزر الأيمن على المشهد ← <Ui i18n="keyMenu.copySceneId">Scene id</Ui> |
| كود اللعبة | ثابت لكل مشهد، يكتبه [التصدير](/ar/scenes/graph-export) |
| وكيل MCP | الحقل `sceneId` لكل مشهد |

اسم الكتلة (`DIALOG-002`) لا يتغير ولا يُعاد استخدامه أبدًا.

## الحالات {#states}

| الوضع | النتيجة |
|---|---|
| روابط غير مسجّلة | يجيب Windows بأنه لا يوجد تطبيق يفتح هذا الرابط |
| LSDE مغلق | يشغّل Windows برنامج LSDE، وينتظر الرابط فتح مشروع |
| لا مشروع مفتوح | يُطبَّق الرابط على المشروع التالي الذي يُفتح |
| مشهد غير موجود | تحذير، ولا يتحرك شيء |
| كتلة غير موجودة | ينفتح المشهد مع تحذير، ولا تنطلق أي قراءة |
| رابط مشوّه | تحذير، ويُتجاهل الرابط |
| عدة روابط في الانتظار | لا يُطبَّق إلا الأخير |

يترك كل رابط سطرًا في سجل الأحداث. الرابط لا يفتح مشروعًا ولا يغلقه ولا يعيد تحميله أبدًا.

## إرسال رابط {#send}

::: code-group

```csharp [Unity]
#if UNITY_EDITOR
using System;
using UnityEngine;

public static class LsdeLinks
{
    public static void Reveal(string sceneId, string blockName = null) =>
        Application.OpenURL(Build("scene", sceneId, blockName));

    public static void Play(string sceneId, string blockName = null) =>
        Application.OpenURL(Build("play", sceneId, blockName));

    static string Build(string action, string sceneId, string blockName) =>
        string.IsNullOrEmpty(blockName)
            ? $"lsde://{action}/{sceneId}"
            : $"lsde://{action}/{sceneId}/{Uri.EscapeDataString(blockName)}";
}
#endif
```

```gdscript [Godot]
func reveal_in_lsde(scene_id: String, block_name := "") -> void:
    var url := "lsde://scene/" + scene_id
    if block_name != "":
        url += "/" + block_name.uri_encode()
    OS.shell_open(url)
```

```cpp [Unreal Engine]
void RevealInLsde(const FString& SceneId, const FString& BlockName)
{
    FString Url = TEXT("lsde://scene/") + SceneId;
    if (!BlockName.IsEmpty())
    {
        Url += TEXT("/") + FGenericPlatformHttp::UrlEncode(BlockName);
    }
    FPlatformProcess::LaunchURL(*Url, nullptr, nullptr);
}
```

```powershell [Terminal]
Start-Process "lsde://play/sc_7f3a9k2m/DIALOG-002"
Start-Process "lsde://key/common.menu.play"
# cmd: start "" "lsde://play/sc_7f3a9k2m/DIALOG-002"
```

```html [صفحة ويب]
<a href="lsde://scene/sc_7f3a9k2m/DIALOG-002">View in LSDE</a>
```

:::

لإنشاء مشهد لمكان في اللعبة، يرسل المحرك `create`، ثم `export` للحصول على ثابت المشهد الجديد.

## الأمان {#security}

- يُظهر `scene` و`play`. ويضيف `create` و`key` مشهدًا أو مفتاحًا فارغًا، ولا يضيفان نصًا أبدًا. ويكتب `export` ما كان <kbd>Ctrl</kbd> + <kbd>E</kbd> سيكتبه.
- لا يحمل الرابط مسار ملف أبدًا، ولا يستمع أي منفذ.
- من دون مشروع مفتوح لا يحدث شيء.
- التعديل أو الحذف يمرّ عبر [MCP](/ar/ai/mcp)، المحمي برمز.

إن توقفت الروابط عن الاستجابة، أو نُقل LSDE، فأعد تسجيلها. ومع وجود عدة نسخ، تتلقى آخر نسخة مسجّلة الروابط.

## صفحات ذات صلة {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader scenes/graph-export integration/unity ai/mcp" />
