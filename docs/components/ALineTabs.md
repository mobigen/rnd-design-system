# Line Tabs

Line Tabs는 같은 화면 안에서 보기를 전환하는 탭입니다. 주로 개요, 분석, 보고서처럼 한 대상에 대한 여러 정보를 나누어 보여 줄 때 사용됩니다. 선택한 탭 아래로 밑줄이 따라 움직여 지금 어떤 보기를 보고 있는지 알려 줍니다.

## State

<ClientOnly><Playground name="ALineTabs" /></ClientOnly>

## Examples

<Demo name="ALineTabs" />

## Code

```vue
<script setup>
import { ref } from 'vue'
import { ALineTabs } from '@mobigen/rnd-design-system'

const tab = ref('overview')
const tabs = [
  { label: '개요', value: 'overview' },
  { label: '분석', value: 'analytics' },
  { label: '보고서', value: 'reports' },
  { label: '보관함', value: 'archived', disabled: true }
]
</script>

<template>
  <ALineTabs v-model="tab" :tabs="tabs" aria-label="데이터셋 정보">
    <template #default="{ value }">
      <OverviewPanel v-if="value === 'overview'" />
      <AnalyticsPanel v-else-if="value === 'analytics'" />
      <ReportsPanel v-else />
    </template>
  </ALineTabs>
</template>
```

## Props

| 속성 | 값 |
| --- | --- |
| `tabs` | `Array` (`{ label, value, disabled }[]`) (필수) |
| `modelValue` | String |
| `ariaLabel` | String |

## Events

| 이벤트 | 전달 값 |
| --- | --- |
| `update:modelValue` | 탭의 `value`(없으면 `label`) |

## Slots

| 슬롯 | 전달 값 |
| --- | --- |
| `default` | `{ value }` (선택된 탭의 값) |

## Notes

- 탭이 컨테이너 폭을 넘치면 가로로 스크롤된다. 선택된 탭은 보이는 위치로 자동으로 옮겨진다.
- 기본 슬롯을 주면 탭 목록 아래에 `role="tabpanel"` 패널을 그리고 그 안에 슬롯을 렌더링한다. 패널은 선택된 탭 이름으로 읽히고, 각 탭은 `aria-controls` 로 패널을 가리킨다.
- 기본 슬롯을 주지 않으면 탭 목록만 그린다. 이때 내용 전환과 패널의 ARIA 속성은 호출부가 처리한다.
- `class` 같은 속성은 슬롯 유무와 관계없이 탭 목록에 붙는다. 슬롯을 주면 탭 목록과 패널이 나란히 놓인 두 요소가 되므로, 둘을 함께 배치하려면 바깥 요소로 감싼다.
- `v-model` 초기값이 없으면 첫 활성 탭을 선택하고 마운트할 때 그 값을 `update:modelValue` 로 한 번 보낸다.
- 탭의 `key`로 값(`value`, 없으면 `label`)을 쓴다. 값이 중복되면 안 된다.
