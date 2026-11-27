---
title: "장면 내보내기"
description: "익스포터: 폴더, 내용(언어, 오디오, 장면, 타입 키), 실행 시점, 장면의 JSON 형식."
outline: [2, 3]
verified: "2.9.1"
---

# 장면 내보내기

익스포터는 게임 파일을 폴더 하나에 씁니다. 텍스트, 오디오, 장면, 타입 키가 대상입니다. 프로젝트에는 익스포터가 여러 개 있을 수 있으며, 시스템마다 자기 하위 폴더에 씁니다: `localization/`, `voices/`, `blueprints/`.

<Ui i18n="panel.projectSettings.title" en="Project settings">프로젝트 설정</Ui> → <Ui i18n="panel.projectSettings.sectionExporters" en="Exporters">익스포터</Ui>. <kbd>Ctrl</kbd> + <kbd>E</kbd>는 준비된 익스포터를 모두 실행합니다.

## 익스포터 {#exporter}

<DocShot id="graph-export/exporter" alt="펼쳐진 익스포터 카드: 폴더, 내보낼 내용, 내보내는 시점, 생성되는 파일" />

<ShotLegend for="graph-export/exporter">

1. 초록색 체크 표시는 익스포터가 준비되었음을 나타내며, 체크박스로 활성화합니다. 오른쪽: 위로, 아래로, 복제, 삭제.
2. 게임 저장소 안의 대상 <Ui i18n="common.folder" en="Folder">폴더</Ui>.
3. <Ui i18n="panel.projectSettings.exporterApprovedOnly" en="Approved translations only">승인된 번역만</Ui>: 승인된 번역만 내보냅니다.
4. <Ui i18n="panel.projectSettings.exporterBlueprintGraphFiles" en="Scenes">장면</Ui>: 장면의 그래프입니다. 블록을 펼치면 설정이 나옵니다.
5. <Ui i18n="panel.projectSettings.exporterTypedKeys" en="Typed keys">타입 키</Ui>: 게임 코드용 상수 파일로, 키마다 상수 하나입니다.
6. <Ui i18n="common.onEverySave" en="On every save">저장할 때마다</Ui>: 프로젝트를 저장할 때마다 내보냅니다.
7. <Ui i18n="panel.projectSettings.exporterRunsWithHeaderButton" en="With the Export button">내보내기 버튼과 함께</Ui>: 헤더의 버튼이 이 익스포터를 실행합니다.
8. <Ui i18n="panel.projectSettings.exporterPreview" en="Files produced">생성되는 파일</Ui>: 실행하기 전에 내보내기가 쓸 내용을 보여 줍니다.
9. <Ui i18n="common.export" en="Export">내보내기</Ui>는 프로젝트를 저장하지 않고 체크한 항목을 씁니다. <Ui i18n="common.exportAs" en="Export as…">다른 이름으로 내보내기…</Ui>는 시험해 보도록 다른 폴더에 씁니다.

</ShotLegend>

다른 내용도 같은 방식으로 체크합니다: <Ui i18n="panel.projectSettings.exporterLocalizationFiles" en="Language files">언어 파일</Ui>([현지화](/ko/translation/localization)), <Ui i18n="panel.projectSettings.exporterVoiceAudioFiles" en="Audio files">오디오 파일</Ui>([더빙](/ko/voice/voices)).

## 장면 설정 {#scenes}

<DocShot id="graph-export/scenes-block" alt="펼쳐진 장면 블록: 분할, 형식, 명명 규칙, 내용, 타입 인터페이스" width="380px" />

| 설정 | 값 |
|---|---|
| <Ui i18n="panel.projectSettings.exporterFileMode" en="File split">파일 분할</Ui> | <Ui i18n="panel.projectSettings.exporterFileModeSingle" en="A single file">파일 하나</Ui>, <Ui i18n="panel.projectSettings.exporterFileModePerScene" en="One file per scene">장면마다 파일 하나</Ui> |
| <Ui i18n="panel.projectSettings.exporterConvention" en="Naming convention">명명 규칙</Ui> | <Ui i18n="panel.projectSettings.exporterConventionAsIs" en="As is">그대로</Ui>는 트리의 경로를 유지합니다. 나머지는 대소문자 표기를 강제합니다 |
| <Ui i18n="panel.projectSettings.exporterBpContent" en="Content">내용</Ui> | 대사 텍스트, 이름, 블록 속성, 팀 메모, JSON Schema |
| 파일 | <Ui i18n="panel.projectSettings.exporterBpTextFiles" en="Write texts separately">텍스트 별도 쓰기</Ui>, <Ui i18n="panel.projectSettings.exporterBpMinified" en="Minified">축소됨</Ui> |
| <Ui i18n="panel.projectSettings.exporterBpInterface" en="Typed interface">타입 인터페이스</Ui> | TypeScript, C#, GDScript, C++ 또는 Luau: 게임의 컴파일러가 인용된 장면을 검사합니다 |

## 형식 {#format}

장면 파일은 `lsde-blueprints` 형식의 JSON입니다.

```json
{
  "format": "lsde-blueprints",
  "version": 1,
  "locales": ["en", "fr"],
  "referenceLocale": "en",
  "cards": [{ "id": "var1", "name": "a1", "role": "characters" }],
  "scenes": [{
    "scene": "intro",
    "id": "sc_x1y2z3",
    "start": "DIALOG-001",
    "blocks": [{
      "id": "DIALOG-001",
      "key": "__blueprints__.intro.DIALOG-001",
      "type": "dialog",
      "actors": ["var1"],
      "text": { "en": "Hello.", "fr": "Bonjour." },
      "next": [{ "port": "out", "to": "CHOICE-001", "toPort": "in" }]
    }]
  }]
}
```

| 필드 | 내용 |
|---|---|
| `cards` | 인용된 카드와 각 카드의 내보내기 이름, 역할 |
| `scenes[].id` | 장면의 식별자로, 이름을 바꿔도 변하지 않습니다. 코드는 이 식별자를 기억합니다 |
| `blocks[]` | 블록마다 키, 유형, 캐스팅, 언어별 텍스트, `next` 출구 |

장면의 텍스트는 `__blueprints__` 네임스페이스 아래 언어 파일에도 들어갑니다.

## 관련 페이지 {#related}

<PageCards pages="scenes/blueprints translation/localization voice/voices settings/project-settings integration/runtime" />
