# Checkbox

Checkbox는 항목을 선택하거나 해제하는 요소입니다. 주로 약관 동의, 알림 설정, 목록에서 여러 항목 고르기처럼 각각 독립적으로 켜고 끄는 값에 사용됩니다. 일부만 선택된 상태를 표시할 수 있어 전체 선택과 하위 항목을 함께 다룰 때도 상태를 정확하게 보여 줍니다.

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

`name`, `value` 같은 속성은 체크박스 입력 요소에 그대로 전달된다.

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | Boolean |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | 없음 |

## Notes

- `indeterminate`는 호출부가 계산해서 넘긴다. 하위 체크박스 묶음과 자동으로 연동되지 않는다.
- `modelValue`가 `Boolean`만 지원한다. `value` 속성을 줘도 폼 제출용으로 `<input>`에 전달될 뿐, 여러 체크박스를 배열 `v-model` 하나에 묶을 수는 없다.
