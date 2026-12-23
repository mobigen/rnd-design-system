# Calendar

Calendar는 월 단위 달력에서 날짜를 고르는 요소입니다.

## State

<ClientOnly><Playground name="ACalendar" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ACalendar } from '@mobigen/rnd-design-system'

const date = ref(new Date(2024, 0, 22))
const start = ref(new Date(2024, 0, 15))
const end = ref(new Date(2024, 0, 18))
</script>

<template>
  <!-- 단일 선택 -->
  <ACalendar v-model="date" />

  <!-- 범위 선택 -->
  <ACalendar range v-model:start="start" v-model:end="end" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | Date |
| `range` | true, false |
| `start` | Date |
| `end` | Date |
| `min` | Date |
| `max` | Date |
| `width` | String |
| `prevLabel` | String |
| `nextLabel` | String |
| `locale` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | Date |
| `update:start` | Date |
| `update:end` | Date, null |

## Notes

- 오늘은 주 색 테두리 원과 `aria-current="date"` 로 표시합니다. 오늘을 선택하면 다른 선택 날짜처럼 채운 원으로 보이고 `aria-current` 는 그대로 남습니다.
- 시작이 없거나 범위가 이미 완성된 상태에서 날짜를 누르면 `update:start`(누른 날짜)와 `update:end`(`null`)가 함께 발생합니다.
- 시작만 있는 상태에서 시작보다 이전 날짜를 누르면 `update:start`만 발생합니다.
- 그 외에는 `update:end`가 발생합니다.
- 월·요일 이름은 `locale`, `<html lang>`, `'ko'` 순으로 처음 값이 있는 언어를 따릅니다.
