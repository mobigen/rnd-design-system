# Tooltip

Tooltip은 요소에 마우스를 올리거나 포커스하면 뜨는 짧은 설명 상자입니다.

## State

<ClientOnly><Playground name="ATooltip" /></ClientOnly>

## Code

```vue
<script setup>
import { ATooltip, AButton } from '@mobigen/rnd-design-system'
</script>

<template>
  <ATooltip text="Add to library">
    <AButton variant="secondary">Hover me</AButton>
  </ATooltip>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `text` | String (필수) |
| `placement` | top, bottom, top-start, top-end, bottom-start, bottom-end |
| `delay` | Number |
| `maxWidth` | String |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |

## Notes

- `aria-describedby` 는 자동으로 연결되지 않습니다. 호출부가 `tooltipId`를 대상 요소에 직접 넣어야 합니다.
