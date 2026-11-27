---
title: "텍스트 기록"
description: "언어별로 보관되는 텍스트의 이전 버전: 비교하고, 전체 또는 일부를 복원합니다."
outline: [2, 3]
verified: "2.9.1"
---

# 텍스트 기록

텍스트마다 이전 버전을 언어별로 보관합니다. 이 버전들은 프로젝트에 저장됩니다.

## 비교와 복원 {#compare}

<DocShot id="text-history/compare" alt="현재 텍스트와 이전 버전의 비교, 닫기와 복원 버튼" />

<ShotLegend for="text-history/compare">

1. 배지: 캐럿이 있는 텍스트의 언어와 그 버전 수입니다. 클릭할 때마다 한 버전씩 뒤로 갑니다.
2. <Ui i18n="common.close" en="Close">닫기</Ui>는 아무것도 쓰지 않고 비교를 끝냅니다.
3. <Ui i18n="common.restore" en="Restore">복원</Ui>은 비교 중인 버전을 되돌려 놓습니다.

</ShotLegend>

초록색은 복원하면 추가될 부분, 빨간색은 제거될 부분입니다. 변경을 클릭하면 그 변경은 제외됩니다. 이때 버전의 일부만 복원됩니다.

| 배지 | 상태 |
|---|---|
| 꺼짐 | <Ui i18n="panel.dialogEditor.historyNone" en="No earlier version for this text">이 텍스트에는 이전 버전이 없습니다</Ui> |
| `en 3` | 영어 텍스트에 이전 버전이 세 개 있습니다 |
| `en 2/3` | 두 번째 버전과 비교하고 있습니다 |

## 버전 저장 시점 {#when}

- 수정한 텍스트를 벗어날 때: 입력한 내용 전체가 한 버전이 됩니다.
- 키보드 밖의 쓰기(수락한 제안, 장면): 1분 동안 변경이 없으면 저장합니다.
- 이미 보관한 버전과 같은 텍스트는 두 번 저장하지 않습니다.
- 복원도 버전을 하나 만들며, 다른 버전처럼 되돌릴 수 있습니다.

## 설정 {#settings}

<Ui i18n="panel.projectSettings.title" en="Project settings">프로젝트 설정</Ui> → <Ui i18n="panel.projectSettings.sectionHistory" en="History">기록</Ui>.

<DocShot id="text-history/settings" alt="프로젝트 설정의 기록 섹션" />

<ShotLegend for="text-history/settings">

1. <Ui i18n="historySettings.keep" en="Keep text history">텍스트 기록 보관</Ui>: 끄면 더 이상 아무것도 보관하지 않습니다. 기존 기록은 남습니다.
2. <Ui i18n="historySettings.maxPerText" en="Versions per text">텍스트당 버전 수</Ui>: 기본값은 키별, 언어별 20개입니다. 이 수를 줄이면 가장 오래된 버전이 즉시 삭제됩니다.
3. <Ui i18n="historySettings.weightTitle" en="Weight">차지하는 용량</Ui>과 <Ui i18n="historySettings.clearAll" en="Forget everything">모두 지우기</Ui>. 모두 지우기는 확인 없이 프로젝트의 기록을 비웁니다.

</ShotLegend>

## 관련 페이지 {#related}

<PageCards pages="writing/dialog-editor writing/search-replace translation/pending-changes settings/project-settings" />
