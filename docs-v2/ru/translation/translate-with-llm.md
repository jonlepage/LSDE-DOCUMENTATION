---
title: "Перевод с LLM"
description: "Перевод ключа, папки или фрагмента текста через LLM и проверка каждого предложения."
outline: [2, 3]
verified: "2.9.1"
---

# Перевод с LLM

<Ui i18n="task.translate" en="Translate">Перевести</Ui> пишет каждый язык на основе основного языка. В проект ничего не попадает до щелчка по <Ui i18n="common.accept" en="Accept">Принять</Ui>.

## Для ключа {#key}

<SideBySide media="right" width="340px">
<template #media>
<DocShot id="translate-with-llm/menu" alt="Меню задач, открытое из заголовка блока редактора" />
</template>

<ShotLegend for="translate-with-llm/menu">

1. Искра в заголовке блока, видна при наведении.
2. <Ui i18n="task.translate" en="Translate">Перевести</Ui>. Остальные задачи описаны в разделе [Задачи LLM](/ru/ai/llm-tasks).

</ShotLegend>

Меню действует на весь ключ, на всех его языках.

</SideBySide>

## Подтверждение {#confirm}

<DocShot id="translate-with-llm/confirm" alt="Окно подтверждения задачи: четыре строки, по одной на язык, отмечена только одна" />

<ShotLegend for="translate-with-llm/confirm">

1. Исключённые строки: основной язык (стрелка) и уже написанные переводы (галочка).
2. Отмеченная строка уходит одним запросом. Исключённую строку можно отметить вручную.
3. <Ui i18n="modal.confirmTask.note" en="Instruction for this run (optional)">Указание для этой серии (необязательно)</Ui>: добавляется к указанию задачи.
4. <Ui i18n="modal.confirmTask.grouped" en="Grouped sending">Групповая отправка</Ui>: до 20 ключей в одном запросе, у каждого своё предложение.
5. <Ui i18n="modal.confirmTask.run" en="Run 1 task(s)">Запустить задачи (1)</Ui>: кнопка показывает число задач, которые уйдут.

</ShotLegend>

## Для папки или сцены {#folder}

Правый щелчок по папке → <Ui i18n="keyMenu.batchTasks" en="Batch tasks">Пакетные задачи</Ui>. Сцена переводится так же, через свою папку в `__blueprints__`.

<DocShot id="translate-with-llm/batch" alt="Подтверждение пакетного перевода, правила фильтрации раскрыты" />

<ShotLegend for="translate-with-llm/batch">

1. Правила, исключающие строки; отмечены заранее в зависимости от задачи.
2. <Ui i18n="modal.confirmTask.maxDepth" en="Maximum nesting level">Максимальный уровень вложенности</Ui>: `0` охватывает всё поддерево.
3. <Ui i18n="modal.confirmTask.ignorePattern" en="Exclusion pattern">Шаблон исключения</Ui>: исключает подходящие пути. `|` разделяет шаблоны; `*` читает их как регулярные выражения.
4. Число отмеченных строк из общего числа.

</ShotLegend>

| Параметр | Действие |
|---|---|
| <Ui i18n="modal.confirmTask.rule.skipKeysHiddenByTreeFilter" en="Skip keys hidden by the tree">Пропускать ключи, скрытые деревом</Ui> | Уходят только ключи, показанные деревом. С фильтром <Ui i18n="panel.keysTree.filterOutdated" en="Outdated translations">Устаревшие переводы</Ui> заново переводятся только они. |
| <Ui i18n="modal.confirmTask.applyToAllTasks" en="Apply these rules to every task">Применять эти правила ко всем задачам</Ui> | Текущие правила применяются ко всем задачам. |
| <Ui i18n="modal.confirmTask.restoreDefaults" en="Factory settings">Заводские настройки</Ui> | Возвращает правила задачи по умолчанию. |

## Для фрагмента текста {#range}

Выделите фрагмент в строке, затем правый щелчок → <Ui i18n="common.aiTasks" en="AI tasks">Задачи ИИ</Ui>. Уходит только этот фрагмент на этом языке, и ответ возвращается на его место (<Ui i18n="modal.confirmTask.range" en="Range 9 to 34">Диапазон с 9 по 34</Ui>).

## Очередь {#queue}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="translate-with-llm/running" alt="Дерево ключей: переводимый ключ и его папки выделены жёлтым" />
</template>

<ShotLegend for="translate-with-llm/running">

1. Ключ в работе, заблокированный до решения.
2. Его папки несут ту же отметку, даже свёрнутые.

</ShotLegend>

</SideBySide>

Задачи уходят по одной, по порядку. См. [Ожидающие изменения](/ru/translation/pending-changes).

## Предложение {#compare}

<DocShot id="translate-with-llm/compare" alt="Японская строка: английский оригинал слева, предлагаемый перевод справа" />

<ShotLegend for="translate-with-llm/compare">

1. Оригинал. Его стрелки ведут к предыдущим предложениям.
2. Предложение с добавленными и удалёнными словами.
3. Указание, затем <Ui i18n="panel.dialogEditor.taskRetry" en="Retry">Запустить снова</Ui>: та же задача уходит с этим уточнением.
4. Длительность и токены запроса: вход, выход, кеш, итог.
5. <Ui i18n="common.refuse" en="Refuse">Отклонить</Ui>, <Ui i18n="common.accept" en="Accept">Принять</Ui>.

</ShotLegend>

Щелчок по изменению исключает его перед принятием остального.

## Подробности {#good-to-know}

- Провайдер выбирается в разделе [Провайдеры LLM](/ru/ai/llm-providers). Без API-ключа отвечает LLM по умолчанию в веб-окне.
- Вернувшееся предложение сохраняется после закрытия проекта.
- Утверждённые переводы исключаются правилом <Ui i18n="modal.confirmTask.rule.skipApprovedOutput" en="Skip approved translations">Пропускать утверждённые переводы</Ui>.
- <Ui i18n="appSettings.aiFeaturesHidden" en="Hide AI">Скрыть ИИ</Ui> в настройках приложения убирает эти меню.

## Связанные страницы {#related}

<PageCards pages="translation/pending-changes ai/llm-tasks ai/llm-providers translation/translation-status writing/keys-tree" />
