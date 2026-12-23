# Skeleton

Skeleton은 내용을 불러오는 동안 그 내용이 들어갈 자리를 회색 블록으로 표시하는 요소입니다.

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

- Skeleton은 보조기기에 읽히지 않는다. 불러오는 중이라는 사실은 감싸는 영역에 `aria-busy="true"`를 붙여 알린다.
- 짧게 끝나는 작업이나 화면 구성을 미리 알 수 없는 곳에는 Spinner를 쓴다.
