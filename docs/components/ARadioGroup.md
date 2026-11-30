# Radio Group

Radio Group은 여러 선택지 중 하나만 고르게 하는 선택 요소입니다. 주로 선택지가 두세 개에서 대여섯 개 정도이고 모든 선택지를 한눈에 보여 줘야 할 때 사용됩니다. 드롭다운과 달리 선택지가 모두 펼쳐져 있어 사용자가 비교한 뒤 바로 고를 수 있습니다.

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
