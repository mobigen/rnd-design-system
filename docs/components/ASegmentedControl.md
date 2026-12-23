# Segmented Control

Segmented Control은 두세 개의 선택지를 붙은 버튼 형태로 보여 주고 그중 하나를 고르게 하는 요소입니다.

## State

<ClientOnly><Playground name="ASegmentedControl" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ASegmentedControl } from '@mobigen/rnd-design-system'

const density = ref('comfortable')
const options = [
  { value: 'compact', label: '좁게' },
  { value: 'comfortable', label: '보통' },
  { value: 'spacious', label: '넓게' }
]
</script>

<template>
  <ASegmentedControl v-model="density" :options="options" aria-label="데모 밀도" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | String, Number (필수) |
| `options` | `Array` (`{ value, label, disabled }[]`) (필수) |
| `ariaLabel` | String |
| `disabled` | true, false |
| `size` | sm, md |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | 옵션의 `value` |
