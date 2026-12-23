# Choice Card

Choice Card는 제목과 설명이 붙은 카드 가운데 하나나 여러 개를 고르는 선택 요소입니다.

## State

<ClientOnly><Playground name="AChoiceCard" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { AChoiceCard } from '@mobigen/rnd-design-system'

const value = ref('kubernetes')
const targets = ref(['kubernetes'])
const options = [
  { value: 'kubernetes', title: 'Kubernetes', description: 'Run GPU workloads on a K8s cluster.' },
  { value: 'vm', title: 'Virtual Machine', description: 'Access a cluster to run GPU workloads.' },
  { value: 'bare-metal', title: 'Bare Metal', description: '현재 리전에서 이용할 수 없습니다.', disabled: true }
]
</script>

<template>
  <AChoiceCard v-model="value" :options="options" />
  <AChoiceCard v-model="value" :options="options" orientation="horizontal" />
  <AChoiceCard v-model="targets" :options="options" multiple aria-label="배포 대상" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | String, Number, `multiple` 이면 Array |
| `options` | `Array` (`{ value, title, description, disabled }[]`) (필수) |
| `ariaLabel` | String |
| `name` | String |
| `orientation` | vertical, horizontal |
| `disabled` | true, false |
| `multiple` | true, false |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | 옵션의 `value`, `multiple` 이면 `value` 배열 |

## Notes

- `multiple` 이면 숨긴 checkbox 와 `role="group"` 을 쓰고, 표시는 원 안의 체크입니다. 하나만 고를 때의 라디오 점과 모양으로 구분됩니다.
- `multiple` 의 `v-model` 배열은 고른 순서가 아니라 `options` 순서입니다.
