# Skeleton

Skeleton은 내용을 불러오는 동안 그 내용이 들어갈 자리에 그려 두는 회색 블록입니다.

## State

<ClientOnly><Playground name="ASkeleton" /></ClientOnly>

## Code

```vue
<script setup>
import { ASkeleton } from '@mobigen/rnd-design-system'
</script>

<template>
  <div aria-busy="true" class="flex items-center gap-3">
    <ASkeleton variant="circle" width="40px" />
    <ASkeleton :lines="2" width="200px" />
  </div>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `variant` | text, rect, circle |
| `width` | String |
| `height` | String |
| `lines` | Number |
| `animated` | true, false |

## Notes

- Skeleton은 보조기기에 읽히지 않습니다. 불러오는 중임은 감싸는 영역에 `aria-busy="true"`를 붙여 알립니다.
- 짧게 끝나는 작업이나 화면 구성을 미리 알 수 없는 곳에는 Spinner를 씁니다.
