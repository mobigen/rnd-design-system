# Line Tabs

Line Tabs는 같은 화면 안에서 보기를 전환하는 탭입니다. 주로 개요, 분석, 보고서처럼 한 대상에 대한 여러 정보를 나누어 보여 줄 때 사용됩니다. 선택한 탭 아래로 밑줄이 따라 움직여 지금 어떤 보기를 보고 있는지 알려 줍니다.

## State

<ClientOnly><Playground name="ALineTabs" /></ClientOnly>

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ALineTabs } from '@mobigen/rnd-design-system'

const tab = ref('Overview')
const tabs = [{ label: 'Overview' }, { label: 'Analytics' }, { label: 'Reports' }, { label: 'Archived', disabled: true }]
</script>

<template>
  <ALineTabs v-model="tab" :tabs="tabs" />
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `tabs` | `Array` (`{ label, value, disabled }[]`) (필수) |
| `modelValue` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | 탭의 `value`(없으면 `label`) |

## Notes

- 탭 패널은 포함하지 않는다. 선택 값에 따른 내용 전환은 호출부에서 처리한다.
- 탭의 `key`로 값(`value`, 없으면 `label`)을 쓴다. 값이 중복되면 안 된다.
