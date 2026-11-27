---
title: "lsde:// लिंक"
description: "किसी इंजन, वेब पेज या टर्मिनल से LSDE में दृश्य, key या रीडर खोलें।"
outline: [2, 3]
verified: "2.9.1"
---

# lsde:// लिंक

`lsde://` पता LSDE को किसी दृश्य या key पर सामने ले आता है, `vscode://` की तरह। लिंक Windows पर काम करते हैं।

इन्हें एक बार रजिस्टर करना होता है: <Ui i18n="common.help">Help</Ui> → <Ui i18n="menuItem.windowsIntegration">Windows integration</Ui> → <Ui i18n="menuItem.registerDeepLinkProtocol">Register links</Ui>। रजिस्ट्रेशन यूज़र की रजिस्ट्री में होता है, एडमिन अधिकारों के बिना।

## रूप {#shape}

| लिंक | असर |
|---|---|
| `lsde://scene/sc_7f3a9k2m` | दृश्य खोलता है |
| `lsde://scene/sc_7f3a9k2m/DIALOG-002` | दृश्य खोलता है, ब्लॉक चुनता है और उस पर फ़्रेम करता है |
| `lsde://play/sc_7f3a9k2m` | शुरुआती बिंदु से रीडर चलाता है |
| `lsde://play/sc_7f3a9k2m/DIALOG-002` | इस ब्लॉक से रीडर चलाता है |
| `lsde://create/act1/forest/entrance` | खाली दृश्य और उसके फ़ोल्डर बनाता है, या मौजूद हो तो खोलता है |
| `lsde://key/common.menu.play` | key चुनता है; न हो तो खाली key बनाता है |
| `lsde://key/common/menu/play` | वही काम: एक स्लैश एक डॉट के बराबर है |
| `lsde://export` | तैयार एक्सपोर्टर चलाता है, <kbd>Ctrl</kbd> + <kbd>E</kbd> की तरह |

- स्कीम और एक्शन केस नहीं देखते।
- दृश्य ID `sc_` के बाद `0-9` और `a-z` के 8 अक्षरों से लिखा जाता है।
- ब्लॉक का नाम वैकल्पिक है, हूबहू मिलाया जाता है, और पते की तरह एन्कोड होता है: `DIALOGUE%20A`।
- नई key [नामकरण](/hi/writing/key-naming) के नियमों का पालन करती है।
- `?…` पैरामीटर और `#…` एंकर अनदेखे किए जाते हैं। एक लिंक अधिकतम 512 अक्षरों का होता है।

## ID {#ids}

दृश्य का ID कभी नहीं बदलता, नाम बदलने या उसे हिलाने पर भी नहीं।

| स्रोत | कहाँ मिलता है |
|---|---|
| Key ट्री | दृश्य पर राइट-क्लिक → <Ui i18n="keyMenu.copySceneId">Scene id</Ui> |
| गेम का कोड | हर दृश्य के लिए एक constant, जिसे [एक्सपोर्ट](/hi/scenes/graph-export) लिखता है |
| MCP एजेंट | हर दृश्य का `sceneId` फ़ील्ड |

ब्लॉक का नाम (`DIALOG-002`) नहीं बदलता और कभी दोबारा इस्तेमाल नहीं होता।

## स्थितियाँ {#states}

| स्थिति | नतीजा |
|---|---|
| लिंक रजिस्टर नहीं हैं | Windows कहता है कि कोई ऐप यह लिंक नहीं खोलता |
| LSDE बंद है | Windows LSDE शुरू करता है; लिंक किसी प्रोजेक्ट के खुलने का इंतज़ार करता है |
| कोई प्रोजेक्ट खुला नहीं | लिंक अगले खुलने वाले प्रोजेक्ट पर लागू होता है |
| दृश्य मौजूद नहीं | चेतावनी; कुछ नहीं बदलता |
| ब्लॉक मौजूद नहीं | दृश्य चेतावनी के साथ खुलता है; कोई रीडिंग शुरू नहीं होती |
| गलत रूप वाला लिंक | चेतावनी; लिंक अनदेखा होता है |
| कई लिंक इंतज़ार में | केवल आखिरी लागू होता है |

हर लिंक इवेंट लॉग में एक लाइन छोड़ता है। लिंक कभी कोई प्रोजेक्ट नहीं खोलता, बंद करता या दोबारा लोड करता।

## लिंक भेजना {#send}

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

```html [वेब पेज]
<a href="lsde://scene/sc_7f3a9k2m/DIALOG-002">View in LSDE</a>
```

:::

गेम की किसी जगह के लिए दृश्य बनाने को इंजन `create` भेजता है, फिर नए दृश्य का constant पाने के लिए `export`।

## सुरक्षा {#security}

- `scene` और `play` दिखाते हैं। `create` और `key` खाली दृश्य या key जोड़ते हैं, कभी टेक्स्ट नहीं। `export` वही लिखता है जो <kbd>Ctrl</kbd> + <kbd>E</kbd> लिखता।
- लिंक में कभी फ़ाइल पाथ नहीं होता, और कोई पोर्ट नहीं सुनता।
- खुले प्रोजेक्ट के बिना कुछ नहीं होता।
- बदलना या हटाना [MCP](/hi/ai/mcp) से होता है, जो एक टोकन से सुरक्षित है।

अगर लिंक जवाब देना बंद कर दें, या LSDE को कहीं और ले जाया गया हो, तो उन्हें फिर से रजिस्टर करें। कई कॉपी होने पर आखिरी रजिस्टर की गई कॉपी को लिंक मिलते हैं।

## संबंधित पेज {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader scenes/graph-export integration/unity ai/mcp" />
