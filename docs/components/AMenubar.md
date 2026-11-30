# Menubar

Menubar는 가로로 늘어선 항목 중 현재 선택된 하나를 강조해 보여 주는 메뉴 막대입니다. 주로 화면 안에서 영역이나 모드를 전환하는 상단 메뉴에 사용됩니다. 선택된 항목이 항상 표시되어 사용자가 현재 위치를 쉽게 알 수 있습니다.

## State

<ClientOnly><Playground name="AMenubar" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { AMenubar } from '@mobigen/rnd-design-system'

const menu = ref('File')
const items = [{ label: 'File' }, { label: 'Edit' }, { label: 'View' }, { label: 'Help', disabled: true }]
</script>

<template>
  <AMenubar v-model="menu" :items="items" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `items` | `Array` (`{ label, value, disabled }[]`) (필수) |
| `modelValue` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | 항목의 `value`(없으면 `label`) |

## Notes

- 항목의 `key`로 값(`value`, 없으면 `label`)을 쓴다. 값이 중복되면 안 된다.
