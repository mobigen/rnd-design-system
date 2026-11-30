# Code Block

Code Block은 코드, 설정값, API 요청 예시처럼 글자 그대로 보여 줘야 하는 내용을 고정폭 글꼴로 표시하는 상자입니다. 주로 API 안내, 연동 설정, 쿼리 예시처럼 사용자가 그대로 복사해 쓰는 내용에 사용됩니다. 오른쪽 위 복사 버튼을 누르면 전체 내용이 클립보드에 복사됩니다.

## State

<ClientOnly><Playground name="ACodeBlock" /></ClientOnly>

## Code

```vue
<script setup>
import { ACodeBlock } from '@mobigen/rnd-design-system'

const code = `{
  "dataset": "air-quality",
  "format": "csv"
}`
</script>

<template>
  <ACodeBlock :code="code" language="json" title="요청 본문" line-numbers />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `code` | String |
| `language` | String |
| `title` | String |
| `lineNumbers` | true, false |
| `copyable` | true, false |
| `maxHeight` | String |
| `copyLabel` | String |
| `copiedLabel` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `copy` | String |

## Notes

- 문법 강조(구문별 색)는 넣지 않는다. `language`는 머리줄에 표시만 한다.
- 긴 줄은 접지 않고 가로로 스크롤한다.
- 비밀번호, 인증키 같은 민감한 값은 예시 코드에 넣지 않는다.
