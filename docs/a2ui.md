# A2UI

LLM 이 화면 구성을 JSON 으로 보내면 프론트가 디자인 시스템 컴포넌트로 그리는 [A2UI](https://a2ui.org) v1.0 렌더러입니다.

> **PoC 단계**: 카탈로그 구성과 사용 방법이 바뀔 수 있습니다. 설계와 평가 결과는 저장소의 `A2UI_POC_DESIGN.md` 에 있습니다.

<Demo name="A2ui" />

## 언제 쓰나요

| 쓰는 경우 | 쓰지 않는 경우 |
| --- | --- |
| 채팅형 에이전트가 답 안에 폼, 표, 버튼을 넣을 때 | 화면을 미리 설계할 수 있을 때 ([LLM으로 화면 만들기](llm.md)) |
| LLM 이 요청마다 결과 화면 구성을 정할 때 | LLM 답을 글로만 보여 줄 때 |

쓰지 않는 과제는 설치할 것도, 번들에 들어가는 것도 없습니다.

## 동작 흐름

1. 서버가 시스템 프롬프트에 `system-prompt.md` 를 넣고 LLM 을 부릅니다.
2. LLM 이 화면 메시지(JSON)로 답합니다.
3. 프론트의 렌더러가 디자인 시스템 컴포넌트로 그립니다.
4. 버튼을 누르면 입력값이 담긴 action 메시지가 서버로 가고, 서버가 처리합니다.

## 내 PC 에서 해 보기

<div class="steps">

### 코드 받기

```bash
git clone https://github.com/mobigen/rnd-design-system
cd rnd-design-system
npm install
```

### 확인 화면 띄우기

```bash
npm run dev
```

`http://localhost:5173/` 을 엽니다. Node 18 이상이 필요합니다.

### 예시 요청 고르기

왼쪽 위 **예시 요청** 에서 하나를 고르고 **화면 만들기** 를 누릅니다. LLM 이 만들어 둔 결과라 API 키가 필요 없습니다. 값을 넣고 버튼을 누르면 오른쪽에 서버로 갈 메시지가 나옵니다.

</div>

<details class="code-fold">
<summary>API 로 여러 화면 만들고 채점하기</summary>

화면 요청 10개(`eval/a2ui/scenarios.mjs`)를 Claude API 로 만들고 자동 채점합니다. 프롬프트나 카탈로그를 고친 뒤 결과를 비교할 때 씁니다. API 사용료가 나옵니다.

```bash
npm i --no-save @anthropic-ai/sdk
ant auth login   # 또는 ANTHROPIC_API_KEY 설정, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
npm run eval:a2ui:generate -- my-test 01-room-booking
npm run eval:a2ui -- eval/a2ui/outputs/my-test
```

시나리오 이름을 빼면 10개를 모두 만듭니다. 채점 결과는 `eval/a2ui/outputs/my-test/report.md` 에 있습니다. API 키는 파일에 적지 않고 환경 변수로만 줍니다.

</details>

## 플레이그라운드에서 내 LLM 답 그려 보기

위 확인 화면(`npm run dev`)에 내가 쓰는 LLM 의 답을 붙여 넣어 바로 그려 봅니다. API 키 없이 대화형 LLM 만 있으면 됩니다.

1. 저장소의 `a2ui/catalog/system-prompt.md` 를 열어 내용을 모두 복사합니다.
2. Claude 같은 대화형 LLM 의 새 대화에 붙여 넣고, 이어서 만들 화면을 적습니다. 예: "회의실 예약 폼을 만들어 줘. 날짜, 시간, 인원, 목적을 받고 예약 버튼이 있어야 해."
3. LLM 이 한 줄에 메시지 하나인 JSON(JSONL)으로 답합니다. 답 전체를 복사합니다. 코드 블록으로 감싸 왔으면 안쪽만 복사합니다.
4. 확인 화면 왼쪽 아래 **JSONL 직접 입력** 에 붙여 넣고 **적용** 을 누릅니다. 가운데 **렌더링 결과** 에 화면이 그려집니다.
5. 형식이 틀렸으면 입력칸 아래에 오류가 나옵니다. 오류 문구를 LLM 에 그대로 보내 고쳐 달라고 한 뒤 다시 붙여 넣습니다.
6. 그려진 화면에서 값을 넣고 버튼을 눌러 봅니다. 오른쪽 **송신 메시지** 에 서버로 갈 action 이, **데이터 모델** 에 지금 입력값이 보입니다(**새로 읽기** 로 갱신). 스키마 위반 건수가 0 이어야 합니다.

같은 방법으로 시스템 프롬프트나 카탈로그를 고친 뒤 결과가 어떻게 바뀌는지 바로 비교할 수 있습니다. 왼쪽 **예시 메시지** 버튼은 컴포넌트별로 미리 만든 메시지를 넣어 볼 때 씁니다.

## 과제에 넣기

<div class="steps">

### 설치

```bash
npm install @a2ui/web_core@~0.18.0 zod@^3.25.76
```

A2UI 가 들어 있는 버전 태그는 **확인 필요**입니다. 현재 `v0.2.0` 에는 없습니다.

### 프론트

```vue
<!-- AgentPanel.vue: 100KB 이상이라 defineAsyncComponent 로 따로 불러온다 -->
<script setup>
import { A2uiSurface, useA2uiHost } from '@mobigen/rnd-design-system/a2ui'

const host = useA2uiHost({ send: (message) => api.sendToAgent(message) })
api.onAgentMessage((message) => host.apply(message))
</script>

<template>
  <A2uiSurface v-for="s in host.surfaces.value" :key="s.id" :surface="s" />
</template>
```

### 서버

시스템 프롬프트에 `node_modules/@mobigen/rnd-design-system/a2ui/catalog/system-prompt.md` 를 넣고, 답의 ` ```jsonl ` 블록을 프론트로 보냅니다. 옵션, 검사, Node 와 Python 예시는 패키지의 `a2ui/README.md` 에 있습니다.

</div>

## 카탈로그

LLM 은 아래 컴포넌트로만 화면을 만듭니다. 그래프, 이미지는 만들 수 없습니다.

| A2UI | 그리는 컴포넌트 |
| --- | --- |
| Column, Row, Divider | 세로, 가로 배치, 구분선 |
| Text | 제목, 본문, 보조 글 |
| Card | [Card](components/ACard.md) |
| Button | [Button](components/AButton.md), `confirm` 이 있으면 [Alert Dialog](components/AAlertDialog.md) 로 확인 |
| TextField | [Input](components/AInput.md), 여러 줄이면 [Textarea](components/ATextarea.md) |
| DateTimeInput | [Date Picker](components/ADatePicker.md), 시간이 있으면 브라우저 기본 입력 |
| Slider, CheckBox, Switch | [Slider](components/ASlider.md), [Checkbox](components/ACheckbox.md), [Switch](components/ASwitch.md) |
| ChoicePicker | 5개 이하면 [Radio Group](components/ARadioGroup.md), 그 밖에는 [Select](components/ASelect.md) |
| Tabs | [Line Tabs](components/ALineTabs.md) |
| Alert, Badge | [Alert](components/AAlert.md), [Badge](components/ABadge.md) |
| DataTable | [Data Table](components/ADataTable.md) |
| Modal | 여는 버튼과 [Dialog](components/ADialog.md) |

<details class="code-fold">
<summary>알아 둘 점</summary>

- 화면 모양과 색은 디자인 시스템이 정하고, LLM 은 배치만 정합니다.
- action 이름과 값은 서버에서 다시 검사합니다.
- 빈 입력값은 `null` 대신 `''`, `[]`, `false` 로 둡니다.
- 링크 열기(`openUrl`)는 `http`, `https`, `mailto`, `tel` 절대 주소만, 사용자가 눌렀을 때만 엽니다.
- `sendDataModel` 을 켠 화면은 입력값 전체가 나가므로 개인정보가 든 화면에는 쓰지 않습니다.
- `npm run check:a2ui` 는 메시지 처리와 검사 로직만 확인합니다. 화면 자동 검사는 없습니다.

</details>
