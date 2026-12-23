# Badge

Badge는 항목의 상태나 분류를 짧은 글자로 표시하는 작은 라벨입니다.

## State

<ClientOnly><Playground name="ABadge" /></ClientOnly>

## Code

```vue
<script setup>
import { ABadge } from '@mobigen/rnd-design-system'
</script>

<template>
  <ABadge>Badge</ABadge>
  <ABadge tone="success">완료</ABadge>
  <ABadge tone="danger">실패</ABadge>
  <ABadge tone="warning">주의</ABadge>
  <ABadge tone="info" size="sm">안내</ABadge>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `tone` | 아래 16가지 중 하나 |
| `size` | sm, md |

## Tones

| 구분 | 값 | 쓰임 |
| --- | --- | --- |
| 기본 | `default` | 옅은 주 색 면에 진한 주 색 글자. `primary` 와 같은 색입니다. |
| 상태 | `success`, `danger`, `warning`, `info` | 의미가 정해진 색. 성공·실패·주의·안내에만 씁니다. |
| 분류 | `neutral`, `primary`, `blue`, `indigo`, `purple`, `pink`, `orange`, `yellow`, `lime`, `teal`, `brown` | 의미 없이 항목을 구분하는 색(유형, 태그, 카테고리). |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |

## Notes

- 색만으로 유형을 구분하면 색각 이상 사용자가 구별하기 어렵습니다. 배지 글자로도 유형이 드러나게 씁니다.
