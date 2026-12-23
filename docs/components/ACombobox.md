# Combobox

Combobox는 버튼을 누르면 옵션 목록이 펼쳐지고 그중 하나를 고르는 드롭다운입니다.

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
  <ACombobox v-model="value" placeholder="과일을 선택하세요" :options="['Apple', 'Banana']" />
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
| `size` | sm, md, lg, xl (기본 xl) |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | 옵션의 값 |

## Notes

- 옵션의 `key`로 값을 씁니다. 값이 중복되면 안 됩니다.
- `size` 는 트리거 높이를 같은 값의 AInput, AButton `size` 와 맞춥니다. 목록 위 도구 줄에서는 검색 입력과 같은 값(보통 `md`)을 줍니다. 글자는 모든 크기에서 `text-sm` 입니다.
