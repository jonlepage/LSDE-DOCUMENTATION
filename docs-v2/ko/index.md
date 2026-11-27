---
layout: home

title: "LSDE — LS-Dialog Editor 공식 문서"
# 제목에 이미 제품 이름이 들어 있습니다. 사이트 접미사를 붙이면 탭과 검색 결과에서
# 중복됩니다.
titleTemplate: false
description: "게임의 모든 텍스트를 하나의 소프트웨어에서 쓰고, 번역하고, 음성을 입힙니다. LSDE 2의 단계별 가이드와 각 화면의 레퍼런스입니다."

hero:
  name: "LSDE"
  text: "의미를 잃지 않고 쓰고 번역하는 대화 편집기"
  tagline: "여러분의 시장은 모국어에서 끝나지 않습니다. LSDE는 장면을 구성하고 번역하며, 음성을 생성하고 불일치를 찾아냅니다. 프로젝트의 주도권은 여러분에게 있습니다."
  image:
    src: /brand/lsde-hero.webp
    alt: "LS-Dialog Editor"
  actions:
    - theme: brand
      text: "시작하기"
      link: /ko/getting-started/introduction
    - theme: alt
      text: "LSDE 다운로드"
      link: https://lepasoft.com/ko/software/ls-dialog-editor#download

features:
  - icon:
      src: /icons/rendering.svg
    title: "작성"
    details: "게임의 키를 트리로 정리하고, 각 대사를 모든 언어로 나란히 씁니다."
    link: /ko/writing/keys-tree
  - icon:
      src: /icons/blueprint.svg
    title: "장면"
    details: "대화, 선택, 조건, 액션 블록을 캔버스에서 연결하고, 게임에서처럼 재생합니다."
    link: /ko/scenes/blueprints
  - icon:
      src: /icons/translation.svg
    title: "번역"
    details: "LLM의 제안은 프로젝트에 들어가기 전에 모두 검토합니다. 승인된 번역은 실수로 바뀌지 않습니다."
    link: /ko/translation/translate-with-llm
  - icon:
      src: /icons/importexport.svg
    title: "가져오기와 내보내기"
    details: "LSDE는 게임의 번역 파일을 읽고 다시 씁니다. i18next, Unity, Godot, CSV 등을 지원합니다."
    link: /ko/translation/localization
  - icon:
      src: /icons/diagnostic.svg
    title: "언어 간 불일치"
    details: "토큰이나 태그를 잃은 번역은 게임에 들어가기 전에 표시됩니다."
    link: /ko/translation/cross-language-checks
  - icon:
      src: /icons/codebase.svg
    title: "게임 코드"
    details: "스캐너는 각 키가 소스 코드의 어디에서 쓰이는지, 어떤 키가 빠졌고 어떤 키가 더 이상 쓰이지 않는지 찾아냅니다."
    link: /ko/translation/code-scan
  - icon:
      src: /icons/voice.svg
    title: "음성"
    details: "대사마다 테이크를 생성하거나 가져온 다음, 캐릭터의 입 모양을 목소리에 맞춥니다."
    link: /ko/voice/voices
  - icon:
      src: /icons/agents.svg
    title: "LLM 및 에이전트"
    details: "직접 가진 LLM 키를 사용하거나, Claude나 Cursor 같은 에이전트가 열린 프로젝트에서 작업하게 하세요."
    link: /ko/ai/llm-providers
  - icon:
      src: /icons/runtime.svg
    title: "통합"
    details: "LSDEDE 런타임이 게임 안에서 장면을 재생하고, lsde:// 링크가 엔진에서 LSDE의 해당 장면을 엽니다."
    link: /ko/integration/runtime
---
