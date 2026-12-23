# Progress

Progress는 작업이 얼마나 진행되었는지 막대로 보여 주는 요소입니다.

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
