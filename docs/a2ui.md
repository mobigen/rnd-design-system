# A2UI

A2UI 는 LLM 이 화면 구성을 JSON 으로 보내면, 프론트가 그 JSON 을 디자인 시스템 컴포넌트로 그리는 방식입니다. 이 패키지에는 [A2UI](https://a2ui.org) v1.0 렌더러(Vue)와, LLM 에게 줄 컴포넌트 목록(카탈로그)과 시스템 프롬프트가 들어 있습니다. LLM 이 만든 화면도 다른 화면과 같은 모양으로 나오고, 버튼과 입력값은 정해진 형식의 메시지로 서버에 돌아옵니다.

> **PoC 단계**: 시험 중인 기능입니다. 카탈로그 구성과 사용 방법이 바뀔 수 있습니다. 설계와 평가 결과는 저장소의 `A2UI_POC_DESIGN.md` 에 있습니다.

## 언제 쓰나요

기준은 채팅이 있는지가 아니라 **LLM 이 실행 중에 화면 구성을 정하는지**입니다.

| 서비스 | 쓸지 | 이유 |
| --- | --- | --- |
| 화면을 미리 설계함, LLM 없음 | 아니요 | 컴포넌트를 직접 쓰는 편이 단순합니다 |
| LLM 답을 글로만 보여 줌 | 아니요 | 글 표시로 충분합니다 |
| LLM 이 결과 화면을 정함(채팅 없음) | 예 | 문서를 보고 입력 폼 생성, 분석 결과를 상황에 맞게 카드나 표로 구성 |
| 채팅형 에이전트 | 예 | 답변 안에 폼, 표, 버튼을 넣고 사용자 입력을 다시 받습니다 |

A2UI 를 쓰지 않는 과제는 아무것도 바꿀 필요가 없습니다. 추가 의존성을 설치하지 않아도 되고, 번들에도 들어가지 않습니다.

## 동작 흐름

1. **서버**가 LLM 을 부를 때 시스템 프롬프트에 `system-prompt.md` 를 넣습니다.
2. **LLM** 이 글 대신 화면 메시지(JSON)를 답합니다. 예: 제목, 이름 입력칸, 신청 버튼.
3. **프론트**가 메시지를 렌더러에 넣으면 디자인 시스템 컴포넌트로 화면이 그려집니다.
4. 사용자가 버튼을 누르면 입력값이 담긴 action 메시지가 서버로 갑니다.
5. 서버가 실제 처리(저장, 조회)를 하고, 화면을 바꿀 때는 결과를 LLM 에 넘겨 수정 메시지를 받습니다.

## 예시

아래 화면은 에이전트 서버 없이 확인용 메시지를 넣어 그린 것입니다. 입력하고 버튼을 누르면 서버로 가는 메시지가 오른쪽에 나옵니다.
"삭제 확인"에서는 파일을 고르고 삭제를 누르면 확인 창이 뜹니다. 확인해야 메시지가 나가고, 취소하면 아무것도 나가지 않습니다.

<Demo name="A2ui" />

## 1. 설치

디자인 시스템을 [설치](getting-started.md)한 뒤, A2UI 를 쓰는 과제만 의존성 두 개를 더 설치합니다.

```bash
npm install @a2ui/web_core@~0.18.0 zod@^3.25.76
```

- `zod` 는 `@a2ui/web_core` 가 쓰는 것과 같은 사본이어야 합니다. `npm ls zod` 로 하나로 합쳐졌는지 확인합니다.
- 스타일은 기존 `styles/index.css` 그대로 씁니다. 추가 설정은 없습니다.
- A2UI 가 들어 있는 버전 태그는 **확인 필요**입니다. 현재 `v0.2.0` 에는 없습니다.

## 2. 프론트

에이전트 화면이 들어갈 컴포넌트 하나를 만듭니다.

```vue
<!-- AgentPanel.vue -->
<script setup>
import { A2uiSurface, useA2uiHost } from '@mobigen/rnd-design-system/a2ui'

const host = useA2uiHost({
  // 렌더러 → 서버 메시지(버튼 action, 렌더러 오류). 전송 방식은 과제가 정합니다
  send: (message) => api.sendToAgent(message)
})

// 서버 → 렌더러 메시지. 객체, 배열, JSONL 문자열을 받습니다
api.onAgentMessage((message) => host.apply(message))
</script>

<template>
  <A2uiSurface v-for="s in host.surfaces.value" :key="s.id" :surface="s" />
</template>
```

`api` 는 예시 이름입니다. 서버와 주고받는 방법(SSE, WebSocket 등)과 인증은 과제에서 구현합니다.

A2UI 코드는 gzip 기준 100KB 이상이므로 이 화면만 따로 불러옵니다.

```js
const AgentPanel = defineAsyncComponent(() => import('./AgentPanel.vue'))
```

| 옵션 | 기본값 | 내용 |
| --- | --- | --- |
| `send` | (필수) | 렌더러 → 서버 메시지를 받는 함수 |
| `validateOutbound` | `false` | 보내기 전에 v1.0 스키마로 검사합니다. 개발 중에만 켜는 것을 권합니다 |
| `rejectUnknownComponents` | `false` | 카탈로그에 없는 컴포넌트가 든 메시지를 거절합니다. 끄면 그 자리만 오류로 표시합니다 |

## 3. 서버

LLM 시스템 프롬프트에 패키지 안의 `system-prompt.md` 를 그대로 넣습니다. 메시지 형식 요약과 카탈로그 전체가 들어 있습니다. `catalog.json` 만 넣으면 바인딩, 검사 같은 표현 방법이 빠집니다.

| 서버 언어 | 파일 위치 |
| --- | --- |
| Node | `require.resolve('@mobigen/rnd-design-system/a2ui/system-prompt.md')` |
| Python 등 | `node_modules/@mobigen/rnd-design-system/a2ui/catalog/system-prompt.md`. 서버에 `node_modules` 가 없으면 배포할 때 복사합니다 |

서버에서 할 일은 네 가지입니다.

1. 시스템 프롬프트에 `system-prompt.md` 를 넣습니다. 작성 예시를 포함해 약 5만 5천 자이고 요청마다 같으므로 프롬프트 캐시를 켜는 것이 좋습니다.
2. LLM 답의 ` ```jsonl ` 코드 블록에서 메시지를 꺼내 프론트로 보냅니다.
3. 프론트에서 온 action 메시지를 처리합니다. `action.name` 으로 할 일을 고르고, 입력값은 `action.context` 에 있습니다. LLM 이 카탈로그에 없는 함수를 쓰면 `callAgentFunction` 이 오므로, `UNKNOWN_FUNCTION` 오류를 담은 `agentFunctionResponse` 로 꼭 답합니다.
4. LLM 답을 보내기 전에 검사하고, 틀리면 사유를 돌려주어 한 번 다시 쓰게 합니다. 프론트와 같은 검사 코드(`a2ui/core`)를 Node 서버에서 그대로 쓸 수 있습니다.

Node 와 Python 예시 코드는 패키지 안의 `a2ui/README.md` 에 있습니다.

## 카탈로그

LLM 은 아래 17종으로만 화면을 만듭니다. 목록에 없는 것(그래프, 이미지 등)은 만들 수 없습니다.

| A2UI 컴포넌트 | 그리는 컴포넌트 |
| --- | --- |
| Column, Row | 세로, 가로 배치 |
| Text | 제목, 본문, 보조 글 |
| Card | [ACard](components/ACard.md) |
| Button | [AButton](components/AButton.md). `confirm`이 있으면 누를 때 [AAlertDialog](components/AAlertDialog.md)로 확인을 받습니다 |
| TextField | [AInput](components/AInput.md), 여러 줄이면 [ATextarea](components/ATextarea.md) |
| DateTimeInput | 날짜만이면 [ADatePicker](components/ADatePicker.md), 시간이 들어가면 브라우저 기본 시간 입력 |
| Slider | [ASlider](components/ASlider.md) |
| CheckBox | [ACheckbox](components/ACheckbox.md) |
| ChoicePicker | 선택지 5개 이하면 [ARadioGroup](components/ARadioGroup.md), 더 많거나 여러 개 선택이면 [ASelect](components/ASelect.md) |
| Switch | [ASwitch](components/ASwitch.md) |
| Tabs | [ALineTabs](components/ALineTabs.md) |
| Alert | [AAlert](components/AAlert.md) |
| Badge | [ABadge](components/ABadge.md) |
| DataTable | [ADataTable](components/ADataTable.md) |
| Modal | 화면에는 여는 버튼만 두고, 누르면 [ADialog](components/ADialog.md)로 내용을 띄웁니다. 여는 버튼의 action 은 보내지 않습니다 |
| Divider | 구분선 |

입력 검사 함수 14종(`required`, `email`, `length` 등)도 쓸 수 있습니다. 속성과 작성 규칙은 패키지의 `a2ui/catalog.json` 에 있습니다.

## 알아 둘 점

- 화면 모양과 색은 디자인 시스템이 정합니다. LLM 은 어떤 컴포넌트를 어떤 순서로 둘지만 정합니다.
- 버튼을 눌렀을 때의 처리는 서버 코드가 합니다. LLM 이 만든 action 이름과 값은 서버에서 다시 검사합니다.
- 빈 입력값은 `null` 대신 `''`, `[]`, `false` 로 둡니다. `null` 은 검사 함수에서 오류가 납니다.
- 링크 열기(`openUrl`)는 `http`, `https`, `mailto`, `tel` 의 절대 주소만, 사용자가 버튼을 눌렀을 때만 엽니다. 열 곳이 정해져 있으면 `createRndCatalog({ allowedUrlOrigins })` 로 허용 목록을 줍니다.
- 컴포넌트의 `@accessibility`(label, description, live, hidden)는 실제 조작 요소의 ARIA 속성으로 붙습니다.
- 에이전트에 지원 카탈로그와 데이터 모델을 알리려면 요청 metadata 에 `host.metadata()` 를 넣습니다. `sendDataModel` 을 켠 화면은 입력값 전체가 나가므로 개인정보가 든 화면에는 쓰지 않습니다.
- 렌더러 화면을 자동으로 검사하는 시험은 없습니다. `npm run check:a2ui` 는 메시지 처리와 검사 로직만 확인합니다.
