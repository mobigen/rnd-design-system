# Date Picker

Date Picker는 입력칸을 누르면 달력이 열리고, 거기서 고른 날짜가 입력칸에 들어가는 날짜 입력 요소입니다.

## State

<ClientOnly><Playground name="ADatePicker" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ADatePicker } from '@mobigen/rnd-design-system'

const date = ref(null)
const start = ref(null)
const end = ref(null)
</script>

<template>
  <ADatePicker v-model="date" label="등록일" clearable />
  <ADatePicker v-model:start="start" v-model:end="end" range label="수집 기간" />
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
| `label` | String |
| `ariaLabel` | String |
| `id` | String |
| `placeholder` | String |
| `hint` | String |
| `error` | String |
| `required` | true, false |
| `disabled` | true, false |
| `clearable` | true, false |
| `clearLabel` | String |
| `format` | Function |
| `locale` | String |
| `size` | sm, md, lg, xl |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | Date, null |
| `update:start` | Date, null |
| `update:end` | Date, null |

## Methods

| 메서드 | 설명 |
| --- | --- |
| `focus()` | 입력칸에 포커스를 줍니다 |
| `open()` | 달력을 엽니다 |
| `close()` | 달력을 닫습니다 |

## Notes

- 기간을 고를 때는 종료일까지 고른 뒤에 `start`와 `end`가 함께 바뀝니다. 시작일만 고르고 닫으면 값은 그대로입니다.
- 기본 표시 형식은 `2026-11-27`입니다. 다른 형식이 필요하면 `format`에 날짜를 글자로 바꾸는 함수를 넘깁니다.
- 달력의 월·요일 이름은 `locale`, `<html lang>`, `'ko'` 순으로 처음 값이 있는 언어를 따릅니다.
- 달력이 열리면 선택된 날짜(없으면 오늘)로 포커스가 옮겨 갑니다. Escape를 누르면 닫히고 포커스가 입력칸으로 돌아옵니다.
