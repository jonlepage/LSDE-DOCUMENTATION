---
title: "Несоответствия"
description: "Потерянные или лишние токены в переводе по сравнению с основным языком: настройка, отметки, фильтр."
outline: [2, 3]
verified: "2.9.1"
---

# Несоответствия

LSDE сравнивает каждый перевод с основным языком и отмечает потерянные или лишние токены. Сравниваются только токены декораторов, которые указывают на ключ или карточку.

## Настройка {#setting}

<Ui i18n="panel.appSettings.title" en="App settings">Настройки приложения</Ui> → <Ui i18n="panel.appSettings.sectionGeneral" en="General">Общее</Ui> → <Ui i18n="appSettings.divergenceWatch" en="Cross-language inconsistencies">Несоответствия между языками</Ui>. По умолчанию проверка выключена.

<DocShot id="cross-language-checks/setting" alt="Группа несоответствий между языками в настройках приложения" />

<ShotLegend for="cross-language-checks/setting">

1. <Ui i18n="appSettings.divergenceWatchTokens" en="Flag tokens lost in translation">Отмечать токены, потерянные при переводе</Ui> включает проверку.
2. <Ui i18n="appSettings.divergenceLetterCase" en="Distinguish letter case">Различать регистр букв</Ui>: `(lia)` и `(Lia)` становятся разными токенами.

</ShotLegend>

## Редактор {#editor}

<DocShot id="cross-language-checks/editor" alt="Блок с красной заливкой: французский перевод потерял токен, который есть в английском" />

<ShotLegend for="cross-language-checks/editor">

1. Заголовок блока становится красным.
2. Ошибочная строка. Её всплывающая подсказка называет расхождение: <Ui i18n="panel.divergence.missing" en="fr — amount is missing">fr — не хватает amount</Ui>.
3. Токен, о котором идёт речь, подсвечен в основном языке.

</ShotLegend>

## Дерево ключей {#tree}

<SideBySide media="right" width="260px">
<template #media>
<DocShot id="cross-language-checks/tree" alt="Дерево ключей: треугольник на ошибочном ключе" />
</template>

<ShotLegend for="cross-language-checks/tree">

1. Треугольник на ошибочном ключе. Его всплывающая подсказка перечисляет расхождения.

</ShotLegend>

Фильтр <Ui i18n="panel.keysTree.filterDivergent" en="Language mismatch">Расхождение языков</Ui> показывает только такие ключи.

</SideBySide>

## Подробности {#good-to-know}

- Пустой перевод никогда не отмечается: это отсутствующий перевод.
- Отключённый декоратор выпадает из проверки.
- Если отмечены все языки, токен потерян в основном языке.

## Связанные страницы {#related}

<PageCards pages="writing/dialog-editor writing/keys-tree translation/translation-status settings/app-settings settings/project-settings" />
