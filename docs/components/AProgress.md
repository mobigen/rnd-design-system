# Progress

Progress는 작업이 얼마나 진행되었는지 막대로 보여 주는 요소입니다. 주로 파일 업로드, 데이터 처리, 내보내기처럼 시간이 걸리는 작업에 사용됩니다. 끝나는 시점을 알 수 없는 작업에서는 막대가 계속 움직이게 하여 작업이 멈추지 않았음을 알려 줍니다.

## State

<ClientOnly><Playground name="AProgress" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { AProgress } from '@mobigen/rnd-design-system'

const uploaded = ref(60)
</script>

<template>
  <AProgress :value="uploaded" aria-label="업로드 진행률" />
  <AProgress indeterminate aria-label="처리 중" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `value` | Number |
| `max` | Number |
| `ariaLabel` | String |
| `indeterminate` | true, false |
| `tone` | primary, success, warning, danger, info |
