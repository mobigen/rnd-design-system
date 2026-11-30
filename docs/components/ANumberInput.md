# Number Input

Number Input은 숫자만 입력받고 위아래 버튼이나 화살표 키로 값을 조금씩 바꿀 수 있는 입력칸입니다. 주로 수집 주기, 임계값, 개수처럼 범위가 정해진 수치를 설정하는 화면에 사용됩니다. 최솟값과 최댓값을 넘는 값은 입력을 마칠 때 범위 안으로 맞춰집니다.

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
| `focus()` | 입력칸에 포커스를 준다 |

## Notes

- 값은 입력칸에서 포커스가 빠지거나 Enter를 누를 때 반영된다. 숫자가 아닌 글자를 넣으면 이전 값으로 돌아간다.
- 입력칸을 비우면 `null`이 된다. 필수 값이면 사용하는 쪽에서 확인한다.
- 위아래 화살표 키로 `step`만큼 바꿀 수 있다. 증감 버튼은 마우스용이라 Tab으로 이동하지 않는다.
