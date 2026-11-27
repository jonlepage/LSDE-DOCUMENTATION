---
title: "Генерация сцен"
description: "Запрос сцены, которую пишет LLM или агент MCP; результат проверяется в режиме различий перед принятием."
outline: [2, 3]
verified: "2.9.1"
---

# Генерация сцен

LLM или агент MCP предлагает блоки, и сцена переходит в режим различий. Ничего не сохраняется без щелчка по <Ui i18n="common.accept" en="Accept">Принять</Ui>.

<Ui i18n="panel.blueprints.actionAi" en="Generate with AI">Сгенерировать с помощью ИИ</Ui> в столбце действий холста открывает запрос. Используется LLM по умолчанию для текстов; без LLM запрос ждёт агента MCP. Во время сеанса сцена заблокирована.

## Запрос {#window}

<DocShot id="sequence-generation/window" alt="Окно генерации последовательности: охват, указания, развязки, ограничители и настройки" />

<ShotLegend for="sequence-generation/window">

1. Охват: <Ui i18n="sequence.window.scopeExtendTitle" en="Extend">Продолжить</Ui>, <Ui i18n="sequence.window.scopeRewriteTitle" en="Rewrite the texts">Переписать тексты</Ui>, <Ui i18n="sequence.window.scopeReplaceTitle" en="Replace everything">Заменить всё</Ui>, который предлагает удалить все блоки.
2. <Ui i18n="sequence.window.directive" en="Directive">Директива</Ui>: о чём должна рассказать последовательность. <kbd>↑</kbd> возвращает предыдущие директивы.
3. <Ui i18n="sequence.window.issues" en="Outcomes">Развязки</Ui> и <Ui i18n="sequence.window.guardrails" en="Guardrails">Ограничители</Ui>: к чему должна прийти сцена и что текст никогда не должен раскрывать.
4. <Ui i18n="sequence.window.sectionPath" en="Path">Маршрут</Ui>: <Ui i18n="sequence.window.anchor" en="Starting block">Начальный блок</Ui>, <Ui i18n="sequence.window.blocksRange" en="Blocks">Блоки</Ui>, <Ui i18n="sequence.window.wordsRange" en="Words per line">Слов в реплике</Ui>. Граница `0` означает отсутствие ограничения.
5. Тона. Щелчок добавляет тон и повышает его интенсивность, на три ступени; правый щелчок убирает его.
6. <Ui i18n="sequence.window.kinds" en="Allowed blocks">Разрешённые блоки</Ui> в предложении.
7. <Ui i18n="sequence.window.shuffle" en="Random">Наугад</Ui> подбирает настройки, <Ui i18n="common.clear" en="Clear">Очистить</Ui> сбрасывает их, <Ui i18n="sequence.window.generate" en="Generate">Сгенерировать</Ui> открывает сеанс.

</ShotLegend>

Раздел <Ui i18n="sequence.window.sectionContext" en="Context">Контекст</Ui> задаёт <Ui i18n="sequence.window.cast" en="Cast">Состав</Ui>, персонажей <Ui i18n="sequence.window.cited" en="Mentioned only">Только упомянуты</Ui> и <Ui i18n="sequence.window.variables" en="Game data">Данные игры</Ui>.

## Режим различий {#diff}

<DocShot id="sequence-generation/diff" alt="Сцена в режиме различий: добавленный блок обведён зелёным, остальные приглушены, HUD генерации" />

<ShotLegend for="sequence-generation/diff">

1. HUD: прошедшее время, число проходов и количество добавленных, изменённых и удалённых блоков.
2. <Ui i18n="sequence.hud.retry" en="Retry">Повторить</Ui>: комментарий, и предложение строится заново от текущей сцены.
3. <Ui i18n="common.refuse" en="Refuse">Отклонить</Ui>: сцена возвращается точно в прежнее состояние.
4. <Ui i18n="common.accept" en="Accept">Принять</Ui>: предложение становится сценой одним шагом отмены.

</ShotLegend>

| Рамка | Состояние |
|---|---|
| Зелёная | Блок добавлен |
| Жёлтая | Блок изменён: текст, состав, свойства, варианты или случаи |
| Красная, призрачная | Блок удалён |
| Приглушённая | Блок не тронут |

Предложенный блок можно перемещать, но нельзя редактировать. Перед повтором двойной щелчок отмечает блоки, которые нужно переделать.

## Сбой {#failed}

HUD показывает причину и предлагает <Ui i18n="sequence.hud.resume" en="Resume">Продолжить</Ui>, <Ui i18n="sequence.hud.acceptPartial" en="Accept what is there">Принять как есть</Ui>, <Ui i18n="common.refuse" en="Refuse">Отклонить</Ui>. <Ui i18n="sequence.hud.transcript" en="See what was sent to the model">Посмотреть, что было отправлено модели</Ui> показывает точный запрос.

## Агент MCP {#agent}

Агент MCP может выполнять роль LLM: он читает запрос и отправляет блоки проходами. Пока он работает, HUD показывает <Ui i18n="sequence.hud.waitingForAgent" en="Waiting for your agent">Ожидание вашего агента</Ui>. Агент может и сам открыть сеанс ([MCP](/ru/ai/mcp)).

## Связанные страницы {#related}

<PageCards pages="scenes/blueprints scenes/blueprint-reader ai/llm-providers ai/mcp writing/variables" />
