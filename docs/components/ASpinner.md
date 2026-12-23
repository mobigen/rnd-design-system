# Spinner

Spinner는 작업이 진행 중임을 알리는 회전하는 원입니다.

## State

<ClientOnly><Playground name="ASpinner" /></ClientOnly>

## Code

```vue
<script setup>
import { ASpinner } from '@mobigen/rnd-design-system'
</script>

<template>
  <ASpinner show-label label="데이터를 불러오는 중" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `size` | sm, md, lg |
| `label` | String |
| `showLabel` | true, false |

## Notes

- `showLabel`이 꺼져 있어도 `label`은 보조기기에 읽힙니다.
- 진행률을 알 수 있는 작업에는 Progress를 씁니다.
