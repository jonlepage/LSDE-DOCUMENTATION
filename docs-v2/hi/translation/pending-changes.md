---
title: "लंबित बदलाव"
description: "LLM, रिप्लेसमेंट और MCP एजेंट के प्रस्ताव स्वीकार या अस्वीकार करना, एक-एक करके या एक साथ।"
outline: [2, 3]
verified: "2.9.1"
---

# लंबित बदलाव

LLM का जवाब, रिप्लेसमेंट या MCP एजेंट का लिखा टेक्स्ट सीधे नहीं लिखा जाता। वह अपनी पंक्ति पर एक प्रस्ताव बनता है, जो फ़ैसले तक लॉक रहता है।

## पंक्ति पर {#row}

<DocShot id="pending-changes/row" alt="जापानी पंक्ति पर प्रस्ताव: शुरुआती टेक्स्ट, प्रस्तावित टेक्स्ट, Refuse और Accept बटन" />

<ShotLegend for="pending-changes/row">

1. <Ui i18n="common.refuse">Refuse</Ui>: पंक्ति अपना टेक्स्ट रखती है।
2. <Ui i18n="common.accept">Accept</Ui>: प्रस्तावित टेक्स्ट प्रोजेक्ट में लिखा जाता है।

</ShotLegend>

बाईं ओर शुरुआती टेक्स्ट है; खाली पंक्ति पर, स्रोत भाषा का टेक्स्ट। दाईं ओर प्रस्ताव है, शब्द-दर-शब्द। बाकी स्वीकार करने से पहले, किसी बदलाव पर क्लिक करके उसे छोड़ा जा सकता है।

## विंडो का फ़ुटर {#footer}

<SideBySide media="right" width="200px">
<template #media>
<DocShot id="pending-changes/footer" alt="विंडो के फ़ुटर में लंबित बदलावों का काउंटर" />
</template>

<ShotLegend for="pending-changes/footer">

1. सभी लंबित बदलाव जैसे हैं वैसे स्वीकार करता है।
2. पुष्टि के बाद सभी लंबित बदलाव अस्वीकार करता है।
3. कुल में से तैयार बदलावों की संख्या।

</ShotLegend>

</SideBySide>

- एक साथ स्वीकार करने पर हर प्रस्ताव पूरा लिखा जाता है, हाथ से छोड़े गए बदलाव भी।
- ✕ पहले अधूरे टास्क रद्द करता है: <Ui i18n="status.tasksCancelUnfinished">Cancel the 3 running or failed task(s)</Ui>।
- ✕ पर दूसरा क्लिक वापस आए प्रस्तावों को अस्वीकार करता है।
- जिस प्रस्ताव का शुरुआती टेक्स्ट इस बीच बदल गया हो, उसे एक साथ स्वीकार करने पर नहीं लिखा जाता।
- [दृश्य जनरेशन](/hi/scenes/sequence-generation) की अपनी अलग प्रक्रिया है, कैनवास में।

## संबंधित पेज {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/translate-with-llm ai/llm-tasks ai/mcp" />
