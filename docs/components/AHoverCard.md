# Hover Card

Hover Card는 이름이나 링크에 마우스를 올리거나 포커스하면 간단한 정보를 카드로 보여 주는 요소입니다. 주로 사용자 프로필이나 항목 요약처럼 페이지를 옮기지 않고 미리 확인할 정보에 사용됩니다. 상세 화면으로 이동하기 전에 필요한 내용을 먼저 보여 주어 불필요한 이동을 줄입니다.

## State

<ClientOnly><Playground name="AHoverCard" /></ClientOnly>

## Code

```vue
<script setup>
import { AHoverCard, AButton } from '@mobigen/rnd-design-system'
</script>

<template>
  <AHoverCard
    title="@nextjs"
    description="The React Framework – created and maintained by @vercel."
    meta="Joined December 2021"
  >
    <template #trigger>
      <AButton variant="secondary">@nextjs</AButton>
    </template>
  </AHoverCard>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `title` | String |
| `description` | String |
| `meta` | String |
| `width` | String |
| `placement` | top, bottom, top-start, top-end, bottom-start, bottom-end |
| `openDelay` | Number |
| `closeDelay` | Number |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `trigger` | `{ open }` |
| `avatar` | 없음 |
| `default` | 없음 |
