# A2UI 렌더러

에이전트가 보낸 [A2UI](https://a2ui.org) v1.0 메시지를 이 디자인 시스템 컴포넌트로 그린다. PoC 단계이며, 설계와 확인한 한계는 저장소의 `A2UI_POC_DESIGN.md`에 있다.

## 진입점

| 경로                                           | 내용                                                              |
| ---------------------------------------------- | ----------------------------------------------------------------- |
| `@mobigen/rnd-design-system/a2ui`              | Vue 렌더러(`A2uiSurface`, `useA2uiHost`)와 아래 core 전부         |
| `@mobigen/rnd-design-system/a2ui/core`         | 프레임워크와 무관한 카탈로그, 호스트(`createA2uiHost`), 송신 검사 |
| `@mobigen/rnd-design-system/a2ui/catalog.json` | 에이전트에 줄 카탈로그 문서(작성 규칙 `instructions` 포함)        |
| `@mobigen/rnd-design-system/a2ui/fixtures`     | 확인용 메시지 시나리오 6종                                        |

## 설치

`@a2ui/web_core`, `zod`는 선택 peer 의존성이다. A2UI를 쓰는 과제만 설치한다.

```bash
npm i @a2ui/web_core@~0.18.0 zod@^3.25.76
```

- `zod`는 `@a2ui/web_core`가 쓰는 것과 같은 사본이어야 한다(스키마 객체를 서로 넘긴다). `npm ls zod`에서 하나로 합쳐졌는지 확인한다.
- 스타일은 기존과 같이 `styles/index.css`를 불러오면 된다. 렌더러가 쓰는 클래스도 그 안의 `@source`로 잡힌다.

## 사용

`@a2ui/web_core`가 크므로(gzip 약 100KB 이상) A2UI 화면만 동적 import 로 나눈다.

```js
// 라우트나 화면 단위로 나눈다
const AgentPanel = defineAsyncComponent(() => import('./AgentPanel.vue'))
```

```vue
<!-- AgentPanel.vue -->
<script setup>
import { A2uiSurface, useA2uiHost } from '@mobigen/rnd-design-system/a2ui'

const host = useA2uiHost({
  // 렌더러 → 에이전트 메시지(action, error). 전송 방식은 과제가 정한다
  send: (message) => agentConnection.send(message),
  validateOutbound: import.meta.env.DEV
})

// 에이전트 → 렌더러 메시지. 객체, 배열, JSONL 문자열을 받는다
agentConnection.onMessage((message) => host.apply(message))
</script>

<template>
  <A2uiSurface v-for="s in host.surfaces.value" :key="s.id" :surface="s" />
</template>
```

`agentConnection`은 예시 이름이다. 실제 연결(SSE, WebSocket, A2A 등)과 인증은 과제 쪽에서 구현한다.

## 옵션 (`createA2uiHost`, `useA2uiHost`)

| 옵션                      | 기본값       | 내용                                                                                                          |
| ------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------- |
| `send`                    | (필수)       | 렌더러 → 에이전트 메시지를 받는 함수                                                                          |
| `catalogs`                | rnd 카탈로그 | 지원 카탈로그 목록                                                                                            |
| `validateOutbound`        | `false`      | 보내기 전에 v1.0 스키마로 검사한다. 어긋나도 보내고 `onInvalidOutbound`로 알린다                              |
| `rejectUnknownComponents` | `false`      | 카탈로그에 없는 컴포넌트가 든 메시지를 처리 단계에서 거절한다. 끄면 나머지는 그리고 그 자리만 오류로 표시한다 |

## 에이전트 쪽

- 에이전트 시스템 프롬프트나 도구 설명에 `a2ui/catalog.json`을 넣는다. `instructions`에 이 카탈로그의 작성 규칙이 있다.
- 렌더러는 `host.capabilities()`로 지원 카탈로그 ID 를 알린다. 전달 위치(A2A metadata 등)는 전송 방식에 따라 다르다.

## 알려진 한계

- 카탈로그는 14종이다. 목록과 속성은 `catalog.json`에서 확인한다.
- web_core 0.18.0의 `required`는 `null`에 `EXPRESSION_ERROR`를 낸다. 빈 값은 `''`, `[]`, `false`로 둔다.
- Vue 화면 자동 검사는 없다. 저장소의 `npm run check:a2ui`는 코어(메시지 처리, 바인딩, 검사, 송신 형식)만 확인한다.
