# Number Input

Number Input은 숫자만 입력받고 위아래 버튼이나 화살표 키로 값을 조금씩 바꾸는 입력칸입니다.

## State

<ClientOnly><Playground name="ANumberInput" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ANumberInput } from '@mobigen/rnd-design-system'

const interval = ref(20)
</script>

<template>
  <ANumberInput v-model="interval" label="수집 주기" unit="분" :min="5" :max="60" :step="5" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | Number, null |
| `min` | Number |
| `max` | Number |
| `step` | Number |
| `precision` | Number |
| `unit` | String |
| `align` | left, right |
| `label` | String |
| `ariaLabel` | String |
| `id` | String |
| `placeholder` | String |
| `hint` | String |
| `error` | String |
| `required` | true, false |
| `disabled` | true, false |
| `incrementLabel` | String |
| `decrementLabel` | String |
| `size` | sm, md, lg, xl |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | Number, null |

## Methods

| 메서드 | 설명 |
| --- | --- |
| `focus()` | 입력칸에 포커스를 줍니다 |

## Notes

- 값은 입력칸에서 포커스가 빠지거나 Enter를 누를 때 반영됩니다. 숫자가 아닌 글자를 넣으면 이전 값으로 돌아갑니다.
- 입력칸을 비우면 `null`이 됩니다. 필수 값이면 사용하는 쪽에서 확인합니다.
- 위아래 화살표 키로 `step`만큼 바꿉니다. 증감 버튼은 마우스용이라 Tab으로 이동하지 않습니다.
