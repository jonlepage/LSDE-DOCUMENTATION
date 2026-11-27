---
title: "परिचय"
description: "LSDE: गेम की अनुवाद keys, डायलॉग, दृश्यों और डबिंग के लिए एक डेस्कटॉप एडिटर।"
outline: [2, 3]
verified: "2.9.1"
---

# परिचय

LSDE गेम के टेक्स्ट के लिए एक डेस्कटॉप एडिटर है: अनुवाद keys, डायलॉग, ब्रांचिंग दृश्य और डबिंग। यह उन फ़ाइलों को पढ़ता और लिखता है जिन्हें गेम का इंजन इस्तेमाल करता है।

- एक प्रोजेक्ट एक ही `.lsde` फ़ाइल में रहता है, जिसे वर्ज़न कंट्रोल में रखा जा सकता है।
- LLM आपकी अपनी API keys से चलते हैं।
- LSDE Windows पर चलता है।

<DocShot id="blueprints/scene" alt="कैनवास पर एक दृश्य: एक लाइन, दो विकल्पों वाला एक चॉइस, दो जवाब और एक नोट" />

## सुविधाएँ {#scope}

| सुविधा | पेज |
|---|---|
| Keys और लाइनें | [Key ट्री](/hi/writing/keys-tree), [डायलॉग एडिटर](/hi/writing/dialog-editor) |
| किरदार, आइटम, स्थान | [कार्ड](/hi/writing/variables) |
| बहुवचन, लिंग, वेरिएंट | [कॉन्टेक्स्ट](/hi/writing/contexts) |
| ब्रांचिंग दृश्य | [ब्लूप्रिंट](/hi/scenes/blueprints), [दृश्य रीडर](/hi/scenes/blueprint-reader) |
| गेम की फ़ाइलें | [लोकलाइज़ेशन](/hi/translation/localization), [दृश्य एक्सपोर्ट](/hi/scenes/graph-export) |
| अनुवाद और अप्रूवल | [LLM अनुवाद](/hi/translation/translate-with-llm), [अप्रूवल](/hi/translation/translation-status) |
| डबिंग | [डबिंग](/hi/voice/voices), [लिप सिंक](/hi/voice/lipsync) |
| एजेंट से नियंत्रण | [MCP](/hi/ai/mcp) |

## शुरुआत {#next}

<PageCards pages="getting-started/installation getting-started/first-project getting-started/workspace writing/keys-tree" />
