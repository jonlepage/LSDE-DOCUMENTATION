---
title: "प्रोजेक्ट फ़ाइल"
description: ".lsde फ़ाइल में क्या होता है, सेव करना, सुरक्षा बैकअप और Git के लिए कॉपी।"
outline: [2, 3]
verified: "2.9.1"
---

# प्रोजेक्ट फ़ाइल

एक प्रोजेक्ट एक `.lsde` फ़ाइल में रहता है: keys, सभी भाषाओं के टेक्स्ट, प्रॉपर्टीज़, दृश्य, प्रोजेक्ट सेटिंग्स, इमेज और आवाज़ के टेक।

मशीन पर ही रहते हैं: प्रेफ़रेंस (थीम, फ़ॉन्ट, लेआउट, भाषा), API keys, मौजूदा key और खुले टैब।

## File मेन्यू {#file-menu}

<SideBySide media="left" width="260px">
<template #media>
<DocShot id="project-file/file-menu" alt="File मेन्यू" />
</template>

<ShotLegend for="project-file/file-menu">

1. <Ui i18n="menuItem.newProject">New project</Ui> <kbd>Ctrl</kbd> + <kbd>N</kbd>
2. <Ui i18n="menuItem.openProject">Open project…</Ui> <kbd>Ctrl</kbd> + <kbd>O</kbd>
3. <Ui i18n="common.save">Save</Ui> <kbd>Ctrl</kbd> + <kbd>S</kbd>
4. <Ui i18n="menuItem.saveAs">Save as…</Ui> <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>
5. <Ui i18n="menuItem.revealProject">Open the project folder</Ui>
6. <Ui i18n="menuItem.closeProject">Close project</Ui>

</ShotLegend>
</SideBySide>

सेव atomic होता है: लिखते समय बिजली कटने पर भी पुरानी फ़ाइल जस की तस रहती है।

## बिना सेव किए बदलाव {#unsaved}

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="project-file/unsaved-changes" alt="बदलाव खोने से पहले पूछा जाने वाला सवाल" />
</template>

<ShotLegend for="project-file/unsaved-changes">

1. <Ui i18n="common.cancel">Cancel</Ui>: कुछ नहीं बदलता। <kbd>Esc</kbd> और क्रॉस बटन भी यही करते हैं।
2. <Ui i18n="modal.confirm.discard">Don't save</Ui>: बदलाव खो जाते हैं।
3. <Ui i18n="common.save">Save</Ui>, फिर कार्रवाई जारी रहती है। सेव विफल हो तो कुछ भी बंद नहीं होता।

</ShotLegend>
</SideBySide>

## सुरक्षा बैकअप {#backups}

<Ui i18n="panel.appSettings.title">App settings</Ui> → <Ui i18n="panel.appSettings.sectionBackup">Backup</Ui>:

| सेटिंग | असर |
|---|---|
| <Ui i18n="appSettings.backupAutomatic">At a regular interval</Ui> | काम के दौरान प्रोजेक्ट की कॉपी बनाता है, केवल तब जब वह बदला हो। |
| <Ui i18n="appSettings.backupRoot">Location</Ui> | कॉपियों का फ़ोल्डर। लोकेशन के बिना कोई कॉपी नहीं बनती। |
| <Ui i18n="appSettings.backupInterval">Interval</Ui> | दो कॉपियों के बीच का समय। |
| <Ui i18n="appSettings.backupKept">Copies kept</Ui> | इस संख्या से ज़्यादा होने पर सबसे पुरानी कॉपी डिलीट हो जाती है। |
| <Ui i18n="appSettings.backupCaptureNow">Back up now</Ui> | तुरंत एक कॉपी बनाता है। |

::: warning
सुरक्षा कॉपी प्रोजेक्ट को सेव नहीं करती: <kbd>Ctrl</kbd> + <kbd>S</kbd> फिर भी ज़रूरी है।
:::

## Git {#git}

<Ui i18n="panel.appSettings.sectionGit">Git</Ui> → <Ui i18n="appSettings.projectFolderMirror">Unpacked copy</Ui>: हर सेव पर प्रोजेक्ट ऐसी फ़ाइलों के फ़ोल्डर में भी लिखा जाता है जिन्हें Git पढ़ सके। हर प्रोजेक्ट का अपना सब-फ़ोल्डर होता है।

::: warning LSDE द्वारा प्रबंधित फ़ोल्डर
इसमें प्रोजेक्ट से बाहर की हर चीज़ डिलीट कर दी जाती है, सिवाय उन फ़ाइलों और फ़ोल्डरों के जिनका नाम डॉट से शुरू होता है।
:::

## डबल-क्लिक {#double-click}

`.lsde` फ़ाइल को डबल-क्लिक से खोलने के लिए: <Ui i18n="common.help">Help</Ui> → <Ui i18n="menuItem.windowsIntegration">Windows integration</Ui> → <Ui i18n="menuItem.registerProjectFileAssociation">Associate project files</Ui>।

## संबंधित पेज {#related}

<PageCards pages="getting-started/welcome-screen getting-started/v1-projects settings/app-settings translation/localization" />
