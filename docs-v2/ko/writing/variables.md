---
title: "카드"
description: "게임의 캐릭터, 아이템, 장소: 카드, 텍스트에서 인용하는 태그, 카테고리와 역할."
outline: [2, 3]
verified: "2.10.0"
---

# 카드

카드는 캐릭터, 아이템 또는 장소를 설명하며, 텍스트에서는 태그로 인용합니다. 카드는 <Ui i18n="panel.projectSettings.title" en="Project settings">프로젝트 설정</Ui> → <Ui i18n="panel.projectSettings.sectionVariables" en="Variables">변수</Ui>에서 관리합니다.

## 목록 {#list}

<SideBySide media="right" width="300px">
<template #media>
<DocShot id="variables/list" alt="카테고리와 카드 목록" />
</template>

<ShotLegend for="variables/list">

1. <Ui i18n="common.category" en="Category">카테고리</Ui>는 카테고리를 만듭니다.
2. <Ui i18n="panel.projectSettings.addCard" en="Card">카드</Ui>는 선택한 카테고리에 카드를 만듭니다.
3. 역할 픽토그램과 카드 수가 표시된 카테고리.
4. 카드. 두 번 클릭하면 이름을 바꾸고, <kbd>Del</kbd>은 확인 없이 삭제합니다.

</ShotLegend>
</SideBySide>

| 마우스 오른쪽 클릭 대상 | 메뉴 |
|---|---|
| 카드 | <Ui i18n="panel.references.findAll" en="Find all references">모든 참조 찾기</Ui>, <Ui i18n="common.rename" en="Rename">이름 바꾸기</Ui>, <Ui i18n="panel.projectSettings.deleteCard" en="Delete card">카드 삭제</Ui> |
| 카테고리 | <Ui i18n="panel.projectSettings.addCardHere" en="New card here">여기에 새 카드</Ui>, <Ui i18n="common.rename" en="Rename">이름 바꾸기</Ui>, <Ui i18n="panel.projectSettings.deleteCategory" en="Delete category">카테고리 삭제</Ui> |

카테고리를 삭제해도 카드는 남습니다. 카드는 <Ui i18n="panel.projectSettings.unclassified" en="Unfiled">미분류</Ui>로 옮겨집니다.

## 카드 {#card}

<DocShot id="variables/card" alt="카드 상세: 태그, 이름 키, 모양, 내보내기 이름" />

<ShotLegend for="variables/card">

1. <Ui i18n="common.enabled" en="Active">활성</Ui>. 체크를 해제하면 카드를 더 이상 인식하지 않습니다. 토큰이 원본 그대로 표시되고, 카드가 장면과 입력 제안에서 빠집니다.
2. <Ui i18n="panel.projectSettings.tagsLabel" en="Tags">태그</Ui>: 텍스트가 인용하는 값입니다. 태그는 대소문자까지 고유합니다. 이름보다 식별자(`a1`)를 권장합니다.
3. <Ui i18n="panel.projectSettings.nameKeyLabel" en="Name key">이름 키</Ui>: 언어마다 카드의 이름을 담는 키입니다.
4. <Ui i18n="panel.projectSettings.inlineIcon" en="Icon in text">텍스트 속 아이콘</Ui>: 편집기에서 토큰을 대신하는 이모지나 이미지입니다. 이미지가 이모지보다 우선합니다.
5. <Ui i18n="panel.projectSettings.portraitIcon" en="Card portrait">카드 초상</Ui>: 마우스를 올렸을 때 열리는 카드의 이미지입니다. 비워 두면 카드는 텍스트 속 아이콘을 사용합니다.
6. 토큰의 <Ui i18n="common.textColor" en="Text colour">텍스트 색상</Ui>과 <Ui i18n="common.background" en="Background">배경</Ui>.
7. <Ui i18n="panel.projectSettings.extraLabel" en="Extra">추가 정보</Ui>: 자유 텍스트로, 카드의 오른쪽 위 모서리에 표시됩니다.
8. <Ui i18n="panel.projectSettings.exportNameLabel" en="Export name">내보내기 이름</Ui>: 게임이 받는 이름입니다. 비워 두면 첫 번째 태그를 씁니다.

</ShotLegend>

<DocShot id="variables/card-texts" alt="카드의 속성, 메모, LLM 지시문" />

<ShotLegend for="variables/card-texts">

1. <Ui i18n="common.properties" en="Properties">속성</Ui>: 카테고리가 정의한 필드입니다.
2. <Ui i18n="common.configure" en="Configure">구성</Ui>은 카테고리를 열어 속성을 설정합니다.
3. <Ui i18n="common.note" en="Note">메모</Ui>: 팀을 위한 텍스트로, 카드 아래쪽과 [입력 제안](/ko/writing/suggestions)의 상세 정보에 표시됩니다.
4. <Ui i18n="panel.projectSettings.llmDirectiveLabel" en="LLM directive">LLM 지시문</Ui>: 캐릭터의 말투처럼 LLM에 주는 지시입니다. 카드에는 표시되지 않습니다.

</ShotLegend>

## 카테고리 {#category}

<DocShot id="variables/category" alt="카테고리 상세: 역할, 카드 속성, 내보내기 이름" />

<ShotLegend for="variables/category">

1. <Ui i18n="panel.projectSettings.categoryRole" en="Role in the software">소프트웨어에서의 역할</Ui>: 카드가 쓰이는 곳을 정합니다(아래 표).
2. 체크박스는 카드에 속성을 표시합니다. 체크를 해제해도 값은 남습니다.
3. 속성의 유형: <Ui i18n="common.text" en="Text">텍스트</Ui>, <Ui i18n="common.longText" en="Long text">긴 텍스트</Ui>, <Ui i18n="common.number" en="Number">숫자</Ui>, <Ui i18n="panel.projectSettings.fieldTypeBoolean" en="Boolean">불리언</Ui>, <Ui i18n="common.color" en="Colour">색상</Ui>.
4. 이 속성을 채운 카드의 수.
5. 위로, 아래로, 삭제. 같은 이름으로 다시 만든 속성은 값을 되찾습니다.
6. <Ui i18n="panel.projectSettings.addFieldButton" en="Property">속성</Ui>은 카테고리의 모든 카드에 속성을 추가합니다.
7. 카드의 <Ui i18n="panel.projectSettings.exportNamesLabel" en="Export names">내보내기 이름</Ui>. 카테고리에 역할이 있을 때 사용합니다.

</ShotLegend>

| 역할 | 용도 |
|---|---|
| <Ui i18n="common.none" en="None">없음</Ui> | 정리용으로만 씁니다 |
| <Ui i18n="panel.projectSettings.roleCharacters" en="Characters">캐릭터</Ui> | 장면 블록과 음성의 캐스팅 |
| <Ui i18n="panel.projectSettings.roleEmotions" en="Emotions">감정</Ui> | 장면 블록의 어휘 |
| <Ui i18n="panel.projectSettings.rolePlaces" en="Places">장소</Ui> | [장면 생성](/ko/scenes/sequence-generation)에 제시되는 배경 |

역할 아래의 <Ui i18n="panel.projectSettings.categoryUnspoken" en="Not spoken">발음하지 않음</Ui>은 `{{eye10:800}}`처럼 엔진용 표식에 씁니다. 이 토큰은 더 이상 대사를 끊지 않고, 음성에 보내는 텍스트에서 빠집니다. 게임의 텍스트에는 남습니다.

체크하면 이 토큰을 포함하던 테이크가 오래된 것이 됩니다. [더빙](/ko/voice/voices#takes)을 참고하세요.

## 텍스트에서 {#in-text}

<DocShot id="variables/hover" alt="편집기에서 토큰에 마우스를 올려 연 카드" />

<ShotLegend for="variables/hover">

1. 카드의 아이콘과 함께 표시된 토큰.
2. 카드의 태그.
3. 채워진 속성.
4. 카드의 메모.
5. <Ui i18n="variableCard.usageCount" en="references in the project">프로젝트 내 참조</Ui>: 클릭하면 참조 패널이 열립니다.

</ShotLegend>

토큰에 마우스를 올리면 카드가 열렸다가 닫힙니다. 캐럿이 토큰 안에 있으면 카드가 열린 채로 남아 클릭할 수 있습니다.

새 프로젝트는 데코레이터 세 개로 카드를 인용합니다: `{{@a1}}`, `{{a1}}`, `{:a1}`. <Ui i18n="panel.projectSettings.sectionDecorators" en="Decorators">데코레이터</Ui>를 참고하세요.

## 참조 {#references}

<Ui i18n="panel.references.title" en="References">참조</Ui> 패널은 카드가 인용된 곳을 인용마다 한 줄로 나열합니다. 각 줄에는 키, 언어, 텍스트 구절이 있습니다. 줄을 클릭하면 편집기에 그 키가 표시됩니다.

카드를 마우스 오른쪽 버튼으로 클릭 → <Ui i18n="panel.references.findAll" en="Find all references">모든 참조 찾기</Ui>를 선택하거나, 카드 아래쪽의 참조 수를 클릭하면 열립니다. 목록은 글을 쓰는 동안 계속 갱신되며, 카드에 표시된 인용 수만큼 줄이 있습니다.

키의 텍스트만 읽습니다. 메모, 속성, 장면 블록의 필드는 포함되지 않습니다.

## 관련 페이지 {#related}

<PageCards pages="writing/dialog-editor writing/suggestions scenes/blueprints scenes/sequence-generation voice/voices settings/project-settings" />
