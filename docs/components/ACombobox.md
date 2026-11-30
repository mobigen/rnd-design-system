# Combobox

Combobox는 버튼을 누르면 옵션 목록이 펼쳐지고 그중 하나를 고르는 드롭다운입니다. 주로 정렬 기준이나 표시 개수처럼 라벨 없이 간단하게 값을 바꾸는 곳에 사용됩니다. 라벨이나 오류 표시가 필요한 폼 입력에는 Select를 사용합니다.

## State

<ClientOnly><Playground name="ACombobox" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ACombobox } from '@mobigen/rnd-design-system'

const value = ref('')
</script>

<template>
  <ACombobox v-model="value" placeholder="Select a framework.." :options="['Apple', 'Banana']" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | String, Number |
| `options` | `Array` (`string[]` 또는 `{ value, label, disabled }[]`) (필수) |
| `placeholder` | String |
| `disabled` | true, false |
| `width` | String |
| `ariaLabel` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | 옵션의 값 |

## Notes

- 옵션의 `key`로 값을 쓴다. 값이 중복되면 안 된다.
