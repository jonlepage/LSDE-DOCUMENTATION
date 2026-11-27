---
title: "MCP"
description: "Claude Code, Cursor या किसी दूसरे MCP एजेंट को खुले प्रोजेक्ट से जोड़ना: इंस्टॉलेशन, लिखना और सुरक्षा।"
outline: [2, 3]
verified: "2.9.1"
---

# MCP

MCP एजेंट, जैसे Claude Code या Cursor, खुले प्रोजेक्ट में काम करता है: वह पढ़ता है, बनाता है, सेटिंग्स बदलता है और अनुवाद करता है।

## इंस्टॉलेशन {#setup}

गेम प्रोजेक्ट के रूट पर मौजूद `.mcp.json` फ़ाइल में सर्वर जोड़ें:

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

LSDE खुला रखकर एजेंट को रीस्टार्ट करें। `@2` LSDE 2 के लिए है; `@1` LSDE 1 के लिए ही रहता है।

| टूल | भूमिका |
|---|---|
| `lsde_describe_capabilities` | टूल की सूची देता है; सूची खुले LSDE से आती है, पैकेज से नहीं |
| `lsde_connection_status` | बताता है कि कोई टूल क्यों नहीं दिख रहा: LSDE बंद है, ब्रिज बंद है, या लाइसेंस |

## लिखना {#writes}

| एजेंट की कार्रवाई | असर |
|---|---|
| पढ़ना | कुछ नहीं बदलता |
| स्ट्रक्चर: keys, कार्ड, दृश्य, सेटिंग्स | खुले प्रोजेक्ट में लिखता है; डिस्क सेव करने पर बदलती है |
| गेम का टेक्स्ट | स्वीकार करने के लिए एक प्रस्ताव बनता है। [लंबित बदलाव](/hi/translation/pending-changes) देखें |
| एक्सपोर्ट करना, आवाज़ जनरेट करना | डिस्क पर लिखता है, या शुल्क वाली एक कॉल खर्च करता है |

हर कॉल नीचे दाईं ओर एक संदेश से सूचित होती है: <Ui i18n="toast.mcpReads">Assistant — read</Ui>, <Ui i18n="toast.mcpWritesProject">Assistant — project changed</Ui>, <Ui i18n="toast.mcpProposes">Assistant — changes to review</Ui>, <Ui i18n="toast.mcpSpends">Assistant — paid generation</Ui>।

प्रोजेक्ट को सेव किए बिना बंद करने पर, पिछले सेव के बाद एजेंट ने जो कुछ लिखा, वह सब हट जाता है।

पूरे दृश्य के लिए [दृश्य जनरेशन](/hi/scenes/sequence-generation) देखें।

## ब्रिज की सेटिंग्स {#settings}

<Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="panel.appSettings.sectionGeneral">General</Ui>:

| सेटिंग | डिफ़ॉल्ट | असर |
|---|---|---|
| <Ui i18n="appSettings.mcpBridgeOpen">Open the bridge port</Ui> | चेक | अनचेक होने पर कोई एजेंट प्रोजेक्ट तक नहीं पहुँचता |
| <Ui i18n="appSettings.mcpBridgePort">Port</Ui> | 9225 | एजेंट इसे अपने आप ढूँढ लेता है |
| <Ui i18n="appSettings.mcpBridgeFollow">Follow the agent</Ui> | | हर बदलाव उस स्क्रीन को खोलता है जिसे वह छूता है, टाइपिंग के दौरान छोड़कर |

## सुरक्षा {#security}

- ब्रिज केवल उसी मशीन से आने वाले कनेक्शन सुनता है।
- हर स्टार्टअप पर बनाया गया 32-बाइट का एक टोकन `~/.lsde/mcp-bridge.json` में लिखा जाता है।
- ब्राउज़र से आई रिक्वेस्ट अस्वीकार की जाती है।
- ब्रिज Professional, Enterprise और Education प्लान में, और ट्रायल में शामिल है। [लाइसेंस](/hi/getting-started/license) देखें।

## संबंधित पेज {#related}

<PageCards pages="translation/pending-changes scenes/sequence-generation integration/deep-links ai/llm-providers getting-started/license" />
