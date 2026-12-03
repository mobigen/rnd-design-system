# Calendar

Calendar는 월 단위 달력에서 날짜를 고르는 요소입니다. 주로 조회 기간, 예약일, 마감일처럼 날짜를 입력받아야 하는 곳에 사용됩니다. 하루만 고를 수도 있고, 범위 모드에서는 시작일과 종료일을 차례로 눌러 기간을 고를 수 있습니다.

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

- 시작이 없거나 범위가 이미 완성된 상태에서 날짜를 누르면 `update:start`(누른 날짜)와 `update:end`(`null`)가 함께 발생한다.
- 시작만 있는 상태에서 시작보다 이전 날짜를 누르면 `update:start`만 발생한다.
- 그 외에는 `update:end`가 발생한다.
- 월·요일 이름은 `locale`, `<html lang>`, `'ko'` 순으로 처음 값이 있는 언어를 따른다.
