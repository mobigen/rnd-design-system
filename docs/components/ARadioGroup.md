# Radio Group

Radio Group은 여러 선택지 중 하나만 고르는 라디오 버튼 묶음입니다.

## State

<ClientOnly><Playground name="ARadioGroup" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ARadioGroup } from '@mobigen/rnd-design-system'

const value = ref('comfortable')
const options = [
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'compact', label: 'Compact' },
  { value: 'disabled', label: 'Disabled', disabled: true }
]
</script>

<template>
  <ARadioGroup v-model="value" :options="options" />
  <ARadioGroup v-model="value" :options="options" orientation="horizontal" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | String, Number |
| `options` | `Array` (`{ value, label, disabled }[]`) (필수) |
| `ariaLabel` | String |
| `name` | String |
| `orientation` | vertical, horizontal |
| `disabled` | true, false |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | 옵션의 `value` |
