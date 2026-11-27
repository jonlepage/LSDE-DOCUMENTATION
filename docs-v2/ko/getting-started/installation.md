---
title: "설치"
description: "LSDE를 내려받아 설치하고 업데이트합니다."
outline: [2, 3]
verified: "2.9.1"
---

# 설치

LSDE는 Windows에서 작동합니다.

## 설치하기 {#install}

<Steps>

1. [lepasoft.com](https://lepasoft.com/ko/software/ls-dialog-editor#download)에서 설치 프로그램을 내려받으세요.
2. 설치 프로그램을 실행하고 설치 폴더를 고르세요.

</Steps>

`.lsde` 파일을 두 번 클릭해 열고 `lsde://` 링크를 받으려면 <Ui i18n="common.help" en="Help">도움말</Ui> → <Ui i18n="menuItem.windowsIntegration" en="Windows integration">Windows 통합</Ui>을 사용하세요.

처음 실행하면 라이선스 또는 체험을 요구합니다. [라이선스](/ko/getting-started/license)를 참고하세요.

## 업데이트 {#update}

새 버전이 있으면 상태 표시줄에 배지가 나타납니다. <Ui i18n="common.help" en="Help">도움말</Ui> → <Ui i18n="menuItem.checkUpdates" en="Check for updates">업데이트 확인</Ui>도 같은 화면을 엽니다.

<SideBySide media="right" width="380px">
<template #media>
<DocShot id="installation/update-screen" alt="소프트웨어 업데이트 화면" />
</template>

<ShotLegend for="installation/update-screen">

1. <Ui i18n="update.installedVersion" en="Installed version">설치된 버전</Ui>과 <Ui i18n="update.newVersion" en="New version">새 버전</Ui>.
2. 게시된 버전과 각 버전의 릴리스 노트, 날짜, 크기.
3. <Ui i18n="update.option.checkAtStartup" en="Check on startup">시작할 때 확인</Ui>과 <Ui i18n="update.option.offerPrereleases" en="Offer prereleases">프리릴리스 제안</Ui>.

</ShotLegend>

</SideBySide>

| 버튼 | 동작 |
|---|---|
| <Ui i18n="update.installNow" en="Update now">업데이트</Ui> | 버전을 내려받고, 터미널에서 파일을 교체한 뒤 LSDE를 다시 시작합니다. |
| <Ui i18n="update.ignoreThisVersion" en="Skip this version">이 버전 건너뛰기</Ui> | 이 버전을 더 이상 제안하지 않습니다. |
| <Ui i18n="common.later" en="Later">나중에</Ui> | 다음 시작 시 이 버전을 다시 제안합니다. |

::: warning 라이선스
라이선스의 업데이트 기간 중에 게시된 버전만 설치됩니다. 기간이 지나면 버튼이 <Ui i18n="update.renewToUpdate" en="Renew to update">갱신하고 업데이트</Ui>로 바뀝니다.
:::

## 관련 페이지 {#related}

<PageCards pages="getting-started/license getting-started/first-project getting-started/project-file integration/deep-links" />
