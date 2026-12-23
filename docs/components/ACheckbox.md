# Checkbox

Checkbox는 항목을 선택하거나 해제하는 요소입니다.

## State

<ClientOnly><Playground name="ACheckbox" /></ClientOnly>

## Examples

<Demo name="ACheckbox" />

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ACheckbox } from '@mobigen/rnd-design-system'

const checked = ref(true)
</script>

<template>
  <ACheckbox v-model="checked">Checkbox</ACheckbox>
  <ACheckbox :model-value="false" disabled>Disabled</ACheckbox>
  <ACheckbox :model-value="false" indeterminate>Some selected</ACheckbox>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `modelValue` | true, false |
| `disabled` | true, false |
| `indeterminate` | true, false |

`name`, `value` 같은 속성은 체크박스 입력 요소에 그대로 전달됩니다.

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | Boolean |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |

## Notes

- `indeterminate`는 호출부가 계산해서 넘깁니다. 하위 체크박스 묶음과 자동으로 연동되지 않습니다.
- `modelValue`는 `Boolean`만 받습니다. `value` 속성은 폼 제출용으로 `<input>`에 전달될 뿐이라, 여러 체크박스를 배열 `v-model` 하나에 묶지 못합니다.
