# Spinner

Spinner는 작업이 진행 중이라는 것을 회전하는 원으로 알리는 표시입니다.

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

- `showLabel`이 꺼져 있어도 `label`은 보조기기에 읽힌다.
- 진행률을 알 수 있는 작업에는 Progress를 쓴다.
